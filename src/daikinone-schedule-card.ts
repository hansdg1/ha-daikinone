import { LitElement, html, css, PropertyValues, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";

// ── HA types (minimal subset) ────────────────────────────────────────────────

interface HomeAssistant {
  states: Record<string, HassEntity>;
  callService(
    domain: string,
    service: string,
    serviceData?: Record<string, unknown>,
    target?: Record<string, unknown>
  ): Promise<void>;
  callWS<T>(msg: Record<string, unknown>): Promise<T>;
  config: { unit_system: { temperature: string } };
}

interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, unknown>;
}

// ── Schedule types ────────────────────────────────────────────────────────────

// All temperatures stored in Celsius, matching the Daikin API.
interface ScheduleSlot {
  label: string;
  /** 15-minute units from midnight (0 = 00:00, 96 = 24:00) */
  time: number;
  /** Heat setpoint in °C */
  hsp: number;
  /** Cool setpoint in °C */
  csp: number;
  enabled: boolean;
  isNew?: boolean;
}

type DayIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6;
type WeekSchedule = Record<DayIndex, ScheduleSlot[]>;

// Working copy of a slot during an edit session.
// hsp and csp stored in °C so unit toggles convert display without losing data.
interface EditDraft {
  label: string;
  time: number;
  hsp: number;
  csp: number;
}

// ── Card config ───────────────────────────────────────────────────────────────

interface DaikinScheduleCardConfig {
  type: string;
  /** entity_id of the Daikin One climate entity */
  entity: string;
  /** Optional title override; defaults to entity friendly_name */
  title?: string;
}

// ── Constants ─────────────────────────────────────────────────────────────────

const DAYS_SHORT = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;
const DAYS_LONG = [
  "Monday", "Tuesday", "Wednesday", "Thursday",
  "Friday", "Saturday", "Sunday",
] as const;

// ── Helpers ───────────────────────────────────────────────────────────────────

function cToF(c: number): number {
  return Math.round(c * 9 / 5 + 32);
}

function fToC(f: number): number {
  return Math.round((f - 32) * 5 / 9 * 10) / 10;
}

function toDisplay(c: number, useFahrenheit: boolean): number {
  return useFahrenheit ? cToF(c) : Math.round(c);
}

function fromDisplay(v: number, useFahrenheit: boolean): number {
  return useFahrenheit ? fToC(v) : v;
}

function formatTime(units: number): string {
  const mins = units * 15;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  const ampm = h >= 12 ? "pm" : "am";
  const h12 = h === 0 ? 12 : h > 12 ? h - 12 : h;
  return `${h12}:${String(m).padStart(2, "0")} ${ampm}`;
}

function timeToInput(units: number): string {
  const mins = units * 15;
  return `${String(Math.floor(mins / 60)).padStart(2, "0")}:${String(mins % 60).padStart(2, "0")}`;
}

function inputToUnits(val: string): number {
  const [h, m] = val.split(":").map(Number);
  return Math.round((h * 60 + m) / 15);
}

function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

function slotColorClass(label: string): string {
  const l = label.toLowerCase();
  if (l.includes("awake") || l.includes("morning") || l.includes("wake")) return "slot-awake";
  if (l.includes("away") || l.includes("out") || (l.includes("work") && !l.includes("home") && !l.includes("wfh"))) return "slot-away";
  if (l.includes("wfh") || l.includes("work from home") || l.includes("home office")) return "slot-wfh";
  if (l.includes("home") || l.includes("evening") || l.includes("back")) return "slot-home";
  if (l.includes("sleep") || l.includes("night") || l.includes("bed")) return "slot-sleep";
  return "slot-default";
}

// ── Card ──────────────────────────────────────────────────────────────────────

@customElement("daikinone-schedule-card")
export class DaikinOneScheduleCard extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;

  @state() private _config?: DaikinScheduleCardConfig;
  @state() private _schedule: WeekSchedule | null = null;
  @state() private _originalSchedule: WeekSchedule | null = null;
  @state() private _scheduleEnabled = true;
  @state() private _currentDay: DayIndex = 0;
  @state() private _selectedSlot: number | null = null;
  @state() private _editDraft: EditDraft | null = null;
  @state() private _pendingDays = new Set<DayIndex>();
  @state() private _useFahrenheit = true;
  @state() private _loading = false;
  @state() private _saving = false;
  @state() private _error: string | null = null;
  @state() private _showCopyModal = false;
  @state() private _copyTargets = new Set<DayIndex>();
  @state() private _toastMessage: string | null = null;

  private _toastTimer?: ReturnType<typeof setTimeout>;

  // ── Lovelace card API ───────────────────────────────────────────────────────

  setConfig(config: DaikinScheduleCardConfig): void {
    if (!config.entity) throw new Error("daikinone-schedule-card: 'entity' is required");
    this._config = config;
  }

  getCardSize(): number { return 6; }

  static getStubConfig(): Omit<DaikinScheduleCardConfig, "type"> {
    return { entity: "climate.daikin_thermostat" };
  }

  // ── Lifecycle ───────────────────────────────────────────────────────────────

  protected updated(changed: PropertyValues): void {
    if (changed.has("hass") && this.hass) {
      const isF = this.hass.config.unit_system.temperature !== "°C";
      if (isF !== this._useFahrenheit) this._useFahrenheit = isF;
      if (!this._schedule) this._loadSchedule();
    }
  }

  // ── HA integration ──────────────────────────────────────────────────────────

  private async _loadSchedule(): Promise<void> {
    if (!this.hass || !this._config) return;
    this._loading = true;
    this._error = null;
    try {
      const result = await this.hass.callWS<{ schedule: WeekSchedule; enabled: boolean }>({
        type: "daikinone/get_schedule",
        entity_id: this._config.entity,
      });
      this._schedule = result.schedule;
      this._originalSchedule = deepClone(result.schedule);
      this._scheduleEnabled = result.enabled;
    } catch (e) {
      this._error = `Failed to load schedule: ${(e as Error).message}`;
    } finally {
      this._loading = false;
    }
  }

  private async _saveSchedule(): Promise<void> {
    if (!this.hass || !this._config || !this._schedule) return;
    this._saving = true;
    try {
      await this.hass.callService("daikinone", "set_schedule", {
        entity_id: this._config.entity,
        schedule: this._schedule,
        enabled: this._scheduleEnabled,
      });
      this._originalSchedule = deepClone(this._schedule);
      this._updatePendingDays();
      this._showToast("Schedule saved to thermostat");
    } catch (e) {
      this._error = `Failed to save: ${(e as Error).message}`;
    } finally {
      this._saving = false;
    }
  }

  // ── Pending-change tracking ─────────────────────────────────────────────────

  private _updatePendingDays(): void {
    const pending = new Set<DayIndex>();
    if (this._schedule && this._originalSchedule) {
      for (let d = 0; d < 7; d++) {
        if (this._isDayChanged(d as DayIndex)) pending.add(d as DayIndex);
      }
    }
    this._pendingDays = pending;
  }

  private _isDayChanged(day: DayIndex): boolean {
    if (!this._schedule || !this._originalSchedule) return false;
    const orig = this._originalSchedule[day].filter(s => s.enabled);
    const curr = this._schedule[day].filter(s => s.enabled);
    if (orig.length !== curr.length) return true;
    return curr.some((slot, i) => {
      const o = orig[i];
      return o.label !== slot.label || o.time !== slot.time ||
        Math.abs(o.hsp - slot.hsp) > 0.4 || Math.abs(o.csp - slot.csp) > 0.4;
    });
  }

  // Checks whether the slot at active-slot index `i` differs from its original counterpart.
  private _isSlotPending(day: DayIndex, i: number): boolean {
    if (!this._schedule || !this._originalSchedule) return false;
    const orig = this._originalSchedule[day].filter(s => s.enabled);
    const curr = this._schedule[day].filter(s => s.enabled);
    if (i >= orig.length) return true;
    const o = orig[i], c = curr[i];
    if (!o || !c) return true;
    return o.label !== c.label || o.time !== c.time ||
      Math.abs(o.hsp - c.hsp) > 0.4 || Math.abs(o.csp - c.csp) > 0.4;
  }

  // ── Toast ───────────────────────────────────────────────────────────────────

  private _showToast(msg: string): void {
    clearTimeout(this._toastTimer);
    this._toastMessage = msg;
    this._toastTimer = setTimeout(() => { this._toastMessage = null; }, 2200);
  }

  // ── Temp limits ─────────────────────────────────────────────────────────────

  private _tempLimits() {
    return this._useFahrenheit
      ? { heatMin: 50, heatMax: 85, coolMin: 60, coolMax: 95, gap: 2 }
      : { heatMin: 10, heatMax: 29, coolMin: 16, coolMax: 35, gap: 1 };
  }

  // ── Action handlers ─────────────────────────────────────────────────────────

  private _switchDay(day: DayIndex): void {
    this._selectedSlot = null;
    this._editDraft = null;
    this._currentDay = day;
  }

  private _selectSlot(i: number): void {
    if (!this._schedule) return;
    const slot = this._schedule[this._currentDay].filter(s => s.enabled)[i];
    this._selectedSlot = i;
    this._editDraft = { label: slot.label, time: slot.time, hsp: slot.hsp, csp: slot.csp };
  }

  private _cancelEdit(): void {
    this._selectedSlot = null;
    this._editDraft = null;
  }

  private _onEditLabel(e: InputEvent): void {
    if (!this._editDraft) return;
    this._editDraft = { ...this._editDraft, label: (e.target as HTMLInputElement).value };
  }

  private _onEditTime(e: InputEvent): void {
    if (!this._editDraft) return;
    this._editDraft = { ...this._editDraft, time: inputToUnits((e.target as HTMLInputElement).value) };
  }

  private _stepTemp(type: "heat" | "cool", delta: number): void {
    if (!this._editDraft) return;
    const lim = this._tempLimits();
    const isF = this._useFahrenheit;
    const draft = this._editDraft;
    if (type === "heat") {
      let dv = toDisplay(draft.hsp, isF) + delta;
      dv = Math.max(lim.heatMin, Math.min(lim.heatMax, dv));
      dv = Math.min(dv, toDisplay(draft.csp, isF) - lim.gap);
      this._editDraft = { ...draft, hsp: fromDisplay(dv, isF) };
    } else {
      let dv = toDisplay(draft.csp, isF) + delta;
      dv = Math.max(lim.coolMin, Math.min(lim.coolMax, dv));
      dv = Math.max(dv, toDisplay(draft.hsp, isF) + lim.gap);
      this._editDraft = { ...draft, csp: fromDisplay(dv, isF) };
    }
  }

  private _updateSlot(): void {
    if (this._selectedSlot === null || !this._editDraft || !this._schedule) return;
    const slot = this._schedule[this._currentDay].filter(s => s.enabled)[this._selectedSlot];
    slot.label = this._editDraft.label.trim() || slot.label;
    slot.time = this._editDraft.time;
    slot.hsp = this._editDraft.hsp;
    slot.csp = this._editDraft.csp;
    this._schedule[this._currentDay].sort((a, b) => a.time - b.time);
    this._selectedSlot = null;
    this._editDraft = null;
    this._updatePendingDays();
    this._showToast("Slot updated");
    this.requestUpdate("_schedule");
  }

  private _removeSlot(): void {
    if (this._selectedSlot === null || !this._schedule) return;
    const active = this._schedule[this._currentDay].filter(s => s.enabled);
    if (active.length <= 1) { this._showToast("Cannot remove the last slot"); return; }
    const slot = active[this._selectedSlot];
    if (slot.isNew) {
      const idx = this._schedule[this._currentDay].indexOf(slot);
      this._schedule[this._currentDay].splice(idx, 1);
    } else {
      slot.enabled = false;
    }
    this._selectedSlot = null;
    this._editDraft = null;
    this._updatePendingDays();
    this._showToast("Slot removed");
    this.requestUpdate("_schedule");
  }

  private _addSlot(): void {
    if (!this._schedule) return;
    const active = this._schedule[this._currentDay].filter(s => s.enabled);
    const last = active.at(-1);
    const newSlot: ScheduleSlot = {
      label: "New slot",
      time: last ? Math.min(last.time + 8, 95) : 64,
      hsp: last ? last.hsp : fToC(68),
      csp: last ? last.csp : fToC(74),
      enabled: true,
      isNew: true,
    };
    this._schedule[this._currentDay].push(newSlot);
    this._schedule[this._currentDay].sort((a, b) => a.time - b.time);
    this._updatePendingDays();
    const newIdx = this._schedule[this._currentDay].filter(s => s.enabled).indexOf(newSlot);
    this._selectSlot(newIdx);
    this.requestUpdate("_schedule");
  }

  private _discardAll(): void {
    if (!this._originalSchedule) return;
    this._schedule = deepClone(this._originalSchedule);
    this._selectedSlot = null;
    this._editDraft = null;
    this._updatePendingDays();
    this._showToast("All changes discarded");
  }

  private _toggleSchedule(): void {
    this._scheduleEnabled = !this._scheduleEnabled;
  }

  private _toggleUnits(): void {
    this._useFahrenheit = !this._useFahrenheit;
  }

  private _showCopy(): void {
    this._copyTargets = new Set();
    this._showCopyModal = true;
  }

  private _hideCopy(): void {
    this._showCopyModal = false;
  }

  private _toggleCopyTarget(day: DayIndex): void {
    const t = new Set(this._copyTargets);
    if (t.has(day)) t.delete(day); else t.add(day);
    this._copyTargets = t;
  }

  private _confirmCopy(): void {
    if (!this._schedule) return;
    const source = deepClone(this._schedule[this._currentDay]);
    for (const day of this._copyTargets) {
      this._schedule[day] = deepClone(source);
    }
    const n = this._copyTargets.size;
    this._hideCopy();
    this._updatePendingDays();
    this._showToast(`${DAYS_LONG[this._currentDay]} copied to ${n} day${n !== 1 ? "s" : ""}`);
    this.requestUpdate("_schedule");
  }

  // ── Render ──────────────────────────────────────────────────────────────────

  protected render() {
    if (!this._config) return nothing;

    if (this._loading) {
      return html`<ha-card><div class="status-msg">Loading schedule…</div></ha-card>`;
    }
    if (this._error) {
      return html`<ha-card><div class="status-msg error">${this._error}</div></ha-card>`;
    }
    if (!this._schedule) {
      return html`<ha-card><div class="status-msg">Connecting…</div></ha-card>`;
    }

    const entity = this.hass?.states[this._config.entity];
    const title = this._config.title ?? (entity?.attributes.friendly_name as string | undefined) ?? this._config.entity;
    const activeSlots = this._schedule[this._currentDay].filter(s => s.enabled);

    return html`
      <ha-card>
        ${this._renderHeader(title)}
        ${this._pendingDays.size > 0 ? this._renderSaveBar() : nothing}
        ${this._renderDayTabs()}
        ${this._renderDayToolbar(activeSlots)}
        ${this._renderTimeline(activeSlots)}
        ${this._selectedSlot !== null && this._editDraft ? this._renderEditPanel(activeSlots) : nothing}
        ${this._showCopyModal ? this._renderCopyModal() : nothing}
        ${this._toastMessage ? html`<div class="toast">${this._toastMessage}</div>` : nothing}
      </ha-card>
    `;
  }

  private _renderHeader(title: string) {
    const unitLabel = this._useFahrenheit ? "°F" : "°C";
    return html`
      <div class="card-header">
        <div class="card-title">${title}</div>
        <div class="header-actions">
          <button class="btn-unit" @click=${this._toggleUnits}>${unitLabel}</button>
          <div class="schedule-status" @click=${this._toggleSchedule}>
            <div class="status-dot ${this._scheduleEnabled ? "on" : "off"}"></div>
            <span>${this._scheduleEnabled ? "Schedule on" : "Schedule off"}</span>
          </div>
        </div>
      </div>
    `;
  }

  private _renderSaveBar() {
    const n = this._pendingDays.size;
    const days = [...this._pendingDays].map(d => DAYS_SHORT[d]).join(", ");
    return html`
      <div class="save-bar">
        <div class="save-bar-text">
          <div class="save-bar-dot"></div>
          <span>${n} day${n !== 1 ? "s" : ""} with unsaved changes (${days})</span>
        </div>
        <div class="save-bar-actions">
          <button class="btn-bar" @click=${this._discardAll}>Discard all</button>
          <button class="btn-bar btn-bar-primary" ?disabled=${this._saving} @click=${this._saveSchedule}>
            ${this._saving ? "Saving…" : `Save ${n} day${n !== 1 ? "s" : ""} to thermostat`}
          </button>
        </div>
      </div>
    `;
  }

  private _renderDayTabs() {
    return html`
      <div class="days-tabs">
        ${DAYS_SHORT.map((day, i) => html`
          <div
            class="day-tab ${i === this._currentDay ? "active" : ""} ${this._pendingDays.has(i as DayIndex) ? "has-pending" : ""}"
            @click=${() => this._switchDay(i as DayIndex)}
          >${day}<div class="pending-dot"></div></div>
        `)}
      </div>
    `;
  }

  private _renderDayToolbar(activeSlots: ScheduleSlot[]) {
    return html`
      <div class="day-toolbar">
        <span class="day-info">
          ${DAYS_LONG[this._currentDay]} — ${activeSlots.length} slot${activeSlots.length !== 1 ? "s" : ""}
        </span>
        <button class="btn-copy" @click=${this._showCopy}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="9" y="9" width="13" height="13" rx="2"/>
            <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>
          </svg>
          Copy to…
        </button>
      </div>
    `;
  }

  private _renderTimeline(activeSlots: ScheduleSlot[]) {
    return html`
      <div class="timeline">
        ${activeSlots.map((slot, i) => {
          const isPending = this._isSlotPending(this._currentDay, i);
          const isSelected = this._selectedSlot === i;
          return html`
            <div class="slot-row">
              <div class="time-label">${formatTime(slot.time)}</div>
              <div
                class="slot-block ${slotColorClass(slot.label)} ${isSelected ? "selected" : ""} ${isPending ? "pending-edit" : ""}"
                @click=${() => this._selectSlot(i)}
              >
                <div class="slot-name">
                  ${slot.label}
                  ${isPending ? html`<span class="edited-badge">edited</span>` : nothing}
                </div>
                <div class="slot-temps">
                  <span class="slot-temp heat">Heat ${toDisplay(slot.hsp, this._useFahrenheit)}°</span>
                  <span class="slot-temp cool">Cool ${toDisplay(slot.csp, this._useFahrenheit)}°</span>
                </div>
              </div>
            </div>
          `;
        })}
        ${activeSlots.length < 6 ? html`
          <div class="slot-row">
            <div class="time-label"></div>
            <div class="slot-add" @click=${this._addSlot}>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
                <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
              </svg>
              Add slot
            </div>
          </div>
        ` : nothing}
      </div>
    `;
  }

  private _renderEditPanel(activeSlots: ScheduleSlot[]) {
    const draft = this._editDraft!;
    const orig = this._originalSchedule?.[this._currentDay].filter(s => s.enabled)[this._selectedSlot!];
    const lim = this._tempLimits();
    const isF = this._useFahrenheit;
    const unitLabel = isF ? "°F" : "°C";

    const draftHeat = toDisplay(draft.hsp, isF);
    const draftCool = toDisplay(draft.csp, isF);
    const origHeat = orig ? toDisplay(orig.hsp, isF) : draftHeat;
    const origCool = orig ? toDisplay(orig.csp, isF) : draftCool;
    const origTime = orig ? timeToInput(orig.time) : timeToInput(draft.time);
    const origLabel = orig?.label ?? draft.label;

    const labelChanged = draft.label !== origLabel;
    const timeChanged = draft.time !== (orig?.time ?? draft.time);
    const heatChanged = draftHeat !== origHeat;
    const coolChanged = draftCool !== origCool;

    return html`
      <div class="edit-panel">
        <div class="edit-header">
          <div class="edit-title">Editing — ${activeSlots[this._selectedSlot!]?.label ?? "slot"}</div>
        </div>
        <div class="edit-grid">
          <div class="edit-field">
            <span class="edit-label">Label</span>
            <input class="edit-input ${labelChanged ? "changed" : ""}"
              type="text" .value=${draft.label} @input=${this._onEditLabel}>
            ${labelChanged ? html`<span class="was-value">was ${origLabel}</span>` : nothing}
          </div>
          <div class="edit-field">
            <span class="edit-label">Start time</span>
            <input class="edit-input ${timeChanged ? "changed" : ""}"
              type="time" step="900" .value=${timeToInput(draft.time)} @input=${this._onEditTime}>
            ${timeChanged ? html`<span class="was-value">was ${formatTime(orig!.time)}</span>` : nothing}
          </div>
          <div class="edit-field">
            <span class="edit-label">Heat (${unitLabel})</span>
            <div class="stepper ${heatChanged ? "changed" : ""}">
              <button class="stepper-btn" @click=${() => this._stepTemp("heat", -1)}
                ?disabled=${draftHeat <= lim.heatMin} aria-label="decrease heat">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
                  <line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
              </button>
              <span class="stepper-value">${draftHeat}</span>
              <button class="stepper-btn" @click=${() => this._stepTemp("heat", 1)}
                ?disabled=${draftHeat >= draftCool - lim.gap} aria-label="increase heat">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
                  <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
              </button>
            </div>
            ${heatChanged ? html`<span class="was-value">was ${origHeat}${unitLabel}</span>` : nothing}
          </div>
          <div class="edit-field">
            <span class="edit-label">Cool (${unitLabel})</span>
            <div class="stepper ${coolChanged ? "changed" : ""}">
              <button class="stepper-btn" @click=${() => this._stepTemp("cool", -1)}
                ?disabled=${draftCool <= draftHeat + lim.gap} aria-label="decrease cool">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
                  <line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
              </button>
              <span class="stepper-value">${draftCool}</span>
              <button class="stepper-btn" @click=${() => this._stepTemp("cool", 1)}
                ?disabled=${draftCool >= lim.coolMax} aria-label="increase cool">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
                  <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
              </button>
            </div>
            ${coolChanged ? html`<span class="was-value">was ${origCool}${unitLabel}</span>` : nothing}
          </div>
        </div>
        <div class="edit-actions">
          <button class="btn btn-danger" @click=${this._removeSlot}
            ?disabled=${activeSlots.length <= 1}>Remove slot</button>
          <div style="display:flex;gap:8px">
            <button class="btn" @click=${this._cancelEdit}>Cancel</button>
            <button class="btn btn-primary" @click=${this._updateSlot}>Update slot</button>
          </div>
        </div>
      </div>
    `;
  }

  private _renderCopyModal() {
    const n = this._copyTargets.size;
    return html`
      <div class="modal-backdrop" @click=${(e: Event) => { if (e.target === e.currentTarget) this._hideCopy(); }}>
        <div class="modal">
          <div class="modal-title">Copy ${DAYS_LONG[this._currentDay]} to…</div>
          <div class="modal-sub">Selected days will be completely replaced</div>
          <div class="day-checkboxes">
            ${DAYS_LONG.map((day, i) => html`
              <div
                class="day-check ${i === this._currentDay ? "disabled" : ""} ${this._copyTargets.has(i as DayIndex) ? "checked" : ""}"
                @click=${() => i !== this._currentDay && this._toggleCopyTarget(i as DayIndex)}
              >
                <div class="check-box"><div class="check-mark"></div></div>
                ${day}
              </div>
            `)}
          </div>
          <div class="warn-note">Changes are staged until you save to thermostat.</div>
          <div class="modal-actions">
            <button class="btn" @click=${this._hideCopy}>Cancel</button>
            <button class="btn btn-primary" ?disabled=${n === 0} @click=${this._confirmCopy}>
              ${n === 0 ? "Copy" : n === 1 ? "Copy to 1 day" : `Copy to ${n} days`}
            </button>
          </div>
        </div>
      </div>
    `;
  }

  // ── Styles ────────────────────────────────────────────────────────────────

  static styles = css`
    :host {
      --dko-border: rgba(0,0,0,0.1);
      --dko-border-hover: rgba(0,0,0,0.2);
      --dko-text-primary: #1a1a18;
      --dko-text-secondary: #6b6b66;
      --dko-text-tertiary: #9b9b94;
      --dko-blue: #185FA5;
      --dko-blue-light: #E6F1FB;
      --dko-blue-mid: #378ADD;
      --dko-blue-dark: #0C447C;
      --dko-amber: #BA7517;
      --dko-amber-light: #FAEEDA;
      --dko-amber-dark: #633806;
      --dko-red: #A32D2D;
      --dko-red-light: #FCEBEB;
      --dko-green: #1D9E75;
      --dko-bg: #f5f4f0;
      --dko-surface: #ffffff;
      --dko-r-sm: 6px;
      --dko-r-md: 8px;
      --dko-r-lg: 12px;
      display: block;
      font-size: 14px;
      font-family: system-ui, sans-serif;
      color: var(--dko-text-primary);
    }

    ha-card { overflow: hidden; }

    .status-msg {
      padding: 24px;
      text-align: center;
      color: var(--dko-text-secondary);
    }
    .status-msg.error { color: var(--dko-red); }

    /* Header */
    .card-header {
      padding: 14px 16px;
      border-bottom: 0.5px solid var(--dko-border);
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .card-title { font-size: 15px; font-weight: 500; }
    .header-actions { display: flex; align-items: center; gap: 8px; }

    .btn-unit {
      font-size: 12px;
      padding: 4px 10px;
      border-radius: var(--dko-r-sm);
      cursor: pointer;
      border: 0.5px solid rgba(0,0,0,0.2);
      background: transparent;
      color: var(--dko-text-secondary);
      font-family: inherit;
    }
    .btn-unit:hover { background: var(--dko-bg); }

    .schedule-status {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      color: var(--dko-text-secondary);
      cursor: pointer;
      padding: 4px 8px;
      border-radius: var(--dko-r-sm);
      border: 0.5px solid var(--dko-border);
      user-select: none;
    }
    .schedule-status:hover { background: var(--dko-bg); }
    .status-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
    .status-dot.on { background: var(--dko-green); }
    .status-dot.off { background: var(--dko-text-tertiary); }

    /* Save bar */
    .save-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 8px 16px;
      background: var(--dko-amber-light);
      border-bottom: 0.5px solid #EF9F27;
      gap: 12px;
      flex-wrap: wrap;
    }
    .save-bar-text {
      font-size: 12px;
      color: var(--dko-amber-dark);
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .save-bar-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--dko-amber); flex-shrink: 0; }
    .save-bar-actions { display: flex; gap: 6px; flex-shrink: 0; }

    .btn-bar {
      font-size: 12px;
      padding: 4px 12px;
      border-radius: var(--dko-r-sm);
      cursor: pointer;
      border: 0.5px solid var(--dko-amber);
      background: transparent;
      color: var(--dko-amber-dark);
      font-family: inherit;
    }
    .btn-bar:hover { background: rgba(186,117,23,0.1); }
    .btn-bar-primary { background: var(--dko-blue); color: var(--dko-blue-light); border-color: var(--dko-blue); }
    .btn-bar-primary:hover { background: var(--dko-blue-dark); }
    .btn-bar:disabled { opacity: 0.6; cursor: default; }

    /* Day tabs */
    .days-tabs {
      display: flex;
      border-bottom: 0.5px solid var(--dko-border);
      overflow-x: auto;
      scrollbar-width: none;
    }
    .days-tabs::-webkit-scrollbar { display: none; }

    .day-tab {
      padding: 9px 4px;
      font-size: 12px;
      color: var(--dko-text-secondary);
      cursor: pointer;
      border-bottom: 2px solid transparent;
      margin-bottom: -0.5px;
      flex: 1;
      text-align: center;
      position: relative;
      user-select: none;
      white-space: nowrap;
      min-width: 44px;
      font-family: inherit;
    }
    .day-tab:hover:not(.active) { background: var(--dko-bg); }
    .day-tab.active { color: var(--dko-text-primary); font-weight: 500; border-bottom-color: var(--dko-blue-mid); }

    .pending-dot {
      width: 5px;
      height: 5px;
      border-radius: 50%;
      background: var(--dko-amber);
      position: absolute;
      top: 7px;
      right: 6px;
      display: none;
    }
    .day-tab.has-pending .pending-dot { display: block; }

    /* Day toolbar */
    .day-toolbar {
      padding: 9px 16px;
      border-bottom: 0.5px solid var(--dko-border);
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .day-info { font-size: 12px; color: var(--dko-text-secondary); }

    .btn-copy {
      font-size: 12px;
      padding: 5px 10px;
      border-radius: var(--dko-r-sm);
      cursor: pointer;
      border: 0.5px solid var(--dko-border-hover);
      background: var(--dko-surface);
      color: var(--dko-text-primary);
      display: flex;
      align-items: center;
      gap: 5px;
      font-family: inherit;
    }
    .btn-copy:hover { background: var(--dko-bg); }

    /* Timeline */
    .timeline { padding: 14px 16px; display: flex; flex-direction: column; gap: 7px; }

    .slot-row {
      display: grid;
      grid-template-columns: 54px 1fr;
      gap: 8px;
      align-items: start;
    }
    .time-label {
      font-size: 11px;
      color: var(--dko-text-tertiary);
      padding-top: 10px;
      text-align: right;
      padding-right: 8px;
      font-family: monospace;
      white-space: nowrap;
    }
    .slot-block {
      border-radius: var(--dko-r-md);
      padding: 9px 12px;
      cursor: pointer;
      border: 1.5px solid transparent;
      transition: border-color 0.1s;
    }
    .slot-block:hover { border-color: rgba(0,0,0,0.15); }
    .slot-block.selected { border-color: var(--dko-blue-mid) !important; }
    .slot-block.pending-edit { border-color: var(--dko-amber) !important; }
    .slot-block.selected.pending-edit { border-color: var(--dko-blue-mid) !important; box-shadow: 0 0 0 1px var(--dko-amber); }

    .slot-name {
      font-size: 12px;
      font-weight: 500;
      margin-bottom: 3px;
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }
    .slot-temps { display: flex; gap: 12px; flex-wrap: wrap; }
    .slot-temp { font-size: 11px; font-family: monospace; }
    .heat { color: #993C1D; }
    .cool { color: var(--dko-blue); }

    .edited-badge {
      font-size: 10px;
      background: var(--dko-amber-light);
      color: #854F0B;
      padding: 1px 5px;
      border-radius: 3px;
      font-weight: 400;
      font-family: inherit;
    }

    /* Slot color coding */
    .slot-awake   { background: #FAECE7; }
    .slot-away    { background: #F1EFE8; }
    .slot-wfh     { background: #EAF3DE; }
    .slot-home    { background: #E6F1FB; }
    .slot-sleep   { background: #EEEDFE; }
    .slot-default { background: #F1EFE8; }

    .slot-add {
      border: 1px dashed var(--dko-border-hover);
      border-radius: var(--dko-r-md);
      padding: 7px 12px;
      display: flex;
      align-items: center;
      gap: 6px;
      cursor: pointer;
      color: var(--dko-text-secondary);
      font-size: 12px;
    }
    .slot-add:hover { background: var(--dko-bg); }

    /* Edit panel */
    .edit-panel {
      border-top: 0.5px solid var(--dko-border);
      padding: 13px 16px;
      background: var(--dko-bg);
    }
    .edit-header { margin-bottom: 12px; }
    .edit-title {
      font-size: 11px;
      font-weight: 500;
      color: var(--dko-text-secondary);
      text-transform: uppercase;
      letter-spacing: 0.06em;
    }
    .edit-grid {
      display: grid;
      grid-template-columns: 1.4fr 1fr 1fr 1fr;
      gap: 10px;
    }
    @media (max-width: 480px) {
      .edit-grid { grid-template-columns: 1fr 1fr; }
    }
    .edit-field { display: flex; flex-direction: column; gap: 4px; }
    .edit-label { font-size: 11px; color: var(--dko-text-secondary); }

    .edit-input {
      font-size: 13px;
      padding: 6px 8px;
      border: 0.5px solid var(--dko-border-hover);
      border-radius: var(--dko-r-sm);
      background: var(--dko-surface);
      color: var(--dko-text-primary);
      width: 100%;
      font-family: inherit;
      box-sizing: border-box;
    }
    .edit-input:focus { outline: none; border-color: var(--dko-blue-mid); box-shadow: 0 0 0 2px rgba(55,138,221,0.15); }
    .edit-input.changed { border-color: var(--dko-amber); background: #FFFDF7; }
    .edit-input.changed:focus { box-shadow: 0 0 0 2px rgba(186,117,23,0.15); }

    .stepper {
      display: flex;
      align-items: center;
      border: 0.5px solid var(--dko-border-hover);
      border-radius: var(--dko-r-sm);
      background: var(--dko-surface);
      overflow: hidden;
      height: 34px;
    }
    .stepper.changed { border-color: var(--dko-amber); background: #FFFDF7; }
    .stepper-btn {
      width: 34px;
      height: 34px;
      flex-shrink: 0;
      border: none;
      background: transparent;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--dko-text-secondary);
      padding: 0;
    }
    .stepper-btn:hover:not(:disabled) { background: var(--dko-bg); color: var(--dko-text-primary); }
    .stepper-btn:disabled { opacity: 0.3; cursor: default; }
    .stepper-value {
      flex: 1;
      text-align: center;
      font-size: 15px;
      font-weight: 500;
      font-family: monospace;
      user-select: none;
    }
    .was-value { font-size: 10px; color: var(--dko-text-tertiary); font-family: monospace; min-height: 14px; }

    .edit-actions {
      display: flex;
      gap: 8px;
      margin-top: 12px;
      justify-content: space-between;
      align-items: center;
    }

    .btn {
      font-size: 12px;
      padding: 6px 14px;
      border-radius: var(--dko-r-sm);
      cursor: pointer;
      border: 0.5px solid var(--dko-border-hover);
      background: var(--dko-surface);
      color: var(--dko-text-primary);
      font-family: inherit;
    }
    .btn:hover { background: var(--dko-bg); }
    .btn:disabled { opacity: 0.4; cursor: default; }
    .btn-primary { background: var(--dko-blue); color: var(--dko-blue-light); border-color: var(--dko-blue); }
    .btn-primary:hover { background: var(--dko-blue-dark); }
    .btn-danger { color: var(--dko-red); border-color: transparent; background: transparent; }
    .btn-danger:hover:not(:disabled) { background: var(--dko-red-light); }

    /* Copy modal */
    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.4);
      z-index: 100;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
    }
    .modal {
      background: var(--dko-surface);
      border-radius: var(--dko-r-lg);
      border: 0.5px solid var(--dko-border);
      padding: 20px;
      width: 100%;
      max-width: 340px;
      animation: modal-in 0.15s ease;
    }
    @keyframes modal-in {
      from { transform: scale(0.96); opacity: 0; }
      to   { transform: scale(1);    opacity: 1; }
    }
    .modal-title { font-size: 14px; font-weight: 500; margin-bottom: 3px; }
    .modal-sub { font-size: 12px; color: var(--dko-text-secondary); margin-bottom: 14px; }

    .day-checkboxes {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 7px;
      margin-bottom: 12px;
    }
    .day-check {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 7px 10px;
      border-radius: var(--dko-r-sm);
      border: 0.5px solid var(--dko-border);
      cursor: pointer;
      font-size: 13px;
      user-select: none;
    }
    .day-check:hover:not(.disabled) { background: var(--dko-bg); }
    .day-check.checked { border-color: var(--dko-blue-mid); background: var(--dko-blue-light); color: var(--dko-blue-dark); }
    .day-check.disabled { opacity: 0.35; pointer-events: none; }

    .check-box {
      width: 14px;
      height: 14px;
      border-radius: 3px;
      border: 1.5px solid var(--dko-border-hover);
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .day-check.checked .check-box { background: var(--dko-blue); border-color: var(--dko-blue); }
    .check-mark {
      width: 8px;
      height: 4px;
      border-left: 1.5px solid white;
      border-bottom: 1.5px solid white;
      transform: rotate(-45deg) translate(0, -1px);
      display: none;
    }
    .day-check.checked .check-mark { display: block; }

    .warn-note {
      font-size: 11px;
      color: var(--dko-amber-dark);
      margin-bottom: 14px;
      padding: 7px 10px;
      background: var(--dko-amber-light);
      border-radius: var(--dko-r-sm);
    }
    .modal-actions { display: flex; gap: 8px; justify-content: flex-end; }

    /* Toast */
    .toast {
      position: fixed;
      bottom: 24px;
      left: 50%;
      transform: translateX(-50%);
      background: #1a1a18;
      color: white;
      font-size: 13px;
      padding: 10px 18px;
      border-radius: 99px;
      z-index: 300;
      white-space: nowrap;
      animation: toast-in 0.25s ease;
    }
    @keyframes toast-in {
      from { transform: translateX(-50%) translateY(40px); opacity: 0; }
      to   { transform: translateX(-50%) translateY(0);    opacity: 1; }
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "daikinone-schedule-card": DaikinOneScheduleCard;
  }
}
