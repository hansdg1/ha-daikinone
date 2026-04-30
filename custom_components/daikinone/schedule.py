"""Parse and serialize the Daikin weekly schedule to/from the card's wire format."""

from typing import Any

_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
_MAX_PARTS = 6


def parse_schedule(raw: dict[str, Any]) -> tuple[dict[int, list[dict]], bool]:
    """
    Convert raw Daikin device-data into the {day_index: [slot, ...]} shape the card expects.
    `raw` is the flat dict returned by GET /deviceData/{id} (fields at top level, not nested).
    Returns (schedule, enabled).
    """
    schedule: dict[int, list[dict]] = {}
    for day_idx, day in enumerate(_DAYS):
        slots = []
        for part in range(1, _MAX_PARTS + 1):
            prefix = f"sched{day}Part{part}"
            if raw.get(f"{prefix}Enabled", False):
                slots.append(
                    {
                        "label": raw.get(f"{prefix}Label", ""),
                        "time": raw.get(f"{prefix}Time", 0),
                        "hsp": raw.get(f"{prefix}hsp", 20.0),
                        "csp": raw.get(f"{prefix}csp", 22.0),
                        "enabled": True,
                    }
                )
        schedule[day_idx] = slots

    enabled = bool(raw.get("schedEnabled", False))
    return schedule, enabled


def serialize_schedule(schedule: dict, enabled: bool) -> dict[str, Any]:
    """
    Convert the card's schedule back into Daikin API key-value pairs for a PUT.
    Enabled slots are packed into Part1..PartN; unused positions are disabled.
    """
    payload: dict[str, Any] = {"schedEnabled": enabled}

    for day_idx, day in enumerate(_DAYS):
        raw_slots = schedule.get(day_idx) or schedule.get(str(day_idx)) or []
        active = sorted(
            [s for s in raw_slots if s.get("enabled", True)],
            key=lambda s: s["time"],
        )
        for part in range(1, _MAX_PARTS + 1):
            prefix = f"sched{day}Part{part}"
            if part <= len(active):
                slot = active[part - 1]
                payload[f"{prefix}Enabled"] = True
                payload[f"{prefix}Label"] = slot.get("label", "")
                payload[f"{prefix}Time"] = int(slot["time"])
                payload[f"{prefix}hsp"] = float(slot["hsp"])
                payload[f"{prefix}csp"] = float(slot["csp"])
                payload[f"{prefix}Action"] = 0
            else:
                payload[f"{prefix}Enabled"] = False

    return payload
