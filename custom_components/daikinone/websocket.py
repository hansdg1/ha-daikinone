"""WebSocket commands and services for the Daikin One schedule editor card."""

import logging
from typing import Any

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, ServiceCall
from homeassistant.helpers import entity_registry as er

from custom_components.daikinone.const import DOMAIN
from custom_components.daikinone.schedule import parse_schedule, serialize_schedule

log = logging.getLogger(__name__)


# ── WebSocket: get_schedule ───────────────────────────────────────────────────


@websocket_api.websocket_command(
    {
        vol.Required("type"): "daikinone/get_schedule",
        vol.Required("entity_id"): str,
    }
)
@websocket_api.async_response
async def ws_get_schedule(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    from custom_components.daikinone import DaikinOneData

    data: DaikinOneData = hass.data[DOMAIN]
    entity_id: str = msg["entity_id"]

    thermostat_id = _thermostat_id_for_entity(hass, entity_id)
    if thermostat_id is None:
        connection.send_error(msg["id"], "invalid_entity", f"Not a daikinone climate entity: {entity_id}")
        return

    try:
        raw = await data.daikin.get_raw_device_data(thermostat_id)
        schedule, enabled = parse_schedule(raw)
        connection.send_result(msg["id"], {"schedule": schedule, "enabled": enabled})
    except Exception as e:
        log.exception("Failed to fetch schedule for %s", thermostat_id)
        connection.send_error(msg["id"], "fetch_failed", str(e))


# ── Service: set_schedule ─────────────────────────────────────────────────────


SERVICE_SET_SCHEDULE = "set_schedule"

SERVICE_SET_SCHEDULE_SCHEMA = vol.Schema(
    {
        vol.Required("entity_id"): str,
        vol.Required("schedule"): dict,
        vol.Required("enabled"): bool,
    }
)


async def handle_set_schedule(hass: HomeAssistant, call: ServiceCall) -> None:
    from custom_components.daikinone import DaikinOneData

    data: DaikinOneData = hass.data[DOMAIN]
    entity_id: str = call.data["entity_id"]

    thermostat_id = _thermostat_id_for_entity(hass, entity_id)
    if thermostat_id is None:
        raise ValueError(f"Not a daikinone climate entity: {entity_id}")

    payload = serialize_schedule(call.data["schedule"], call.data["enabled"])
    log.debug("Writing schedule for %s: %s slots enabled", thermostat_id, call.data["enabled"])
    await data.daikin.set_schedule(thermostat_id, payload)


# ── Helpers ───────────────────────────────────────────────────────────────────


def _thermostat_id_for_entity(hass: HomeAssistant, entity_id: str) -> str | None:
    registry = er.async_get(hass)
    entry = registry.async_get(entity_id)
    if entry is None or not entry.unique_id.endswith("-climate"):
        return None
    return entry.unique_id.removesuffix("-climate")


# ── Registration ──────────────────────────────────────────────────────────────


def async_setup(hass: HomeAssistant) -> None:
    websocket_api.async_register_command(hass, ws_get_schedule)

    hass.services.async_register(
        DOMAIN,
        SERVICE_SET_SCHEDULE,
        lambda call: handle_set_schedule(hass, call),
        schema=SERVICE_SET_SCHEDULE_SCHEMA,
    )
