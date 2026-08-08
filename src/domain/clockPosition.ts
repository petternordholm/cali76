import type { ClockPosition } from './types'

/** Canonical Clock Position range on the Cali76 faceplate. */
export const CLOCK_MIN = '7:00'
export const CLOCK_MAX = '5:00'

/** Degrees of physical travel from min (7:00) CW through 12:00 to max (5:00). */
export const CLOCK_TRAVEL_DEGREES = 300

/** Half-hour step on the clock face (30 minutes = 15°). */
const CLOCK_STEP_DEGREES = 15

/** Convert a Clock Position like "10:30" to CSS degrees (0 = 12:00, CW positive). */
export function clockPositionToDegrees(clock: ClockPosition): number {
  const match = /^(\d{1,2}):(\d{2})$/.exec(clock)
  if (!match) return 0
  const hours = Number(match[1]) % 12
  const minutes = Number(match[2])
  return hours * 30 + minutes * 0.5
}

export const CLOCK_MIN_DEGREES = clockPositionToDegrees(CLOCK_MIN)
export const CLOCK_MAX_DEGREES = clockPositionToDegrees(CLOCK_MAX)

/** True when `clock` is a half-hour stop on the pedal arc (`7:00` … `5:00`). */
export function isValidClockPosition(clock: string): boolean {
  if (!/^(1[0-2]|[1-9]):(00|30)$/.test(clock)) return false
  const travel = (clockPositionToDegrees(clock) - CLOCK_MIN_DEGREES + 360) % 360
  return travel <= CLOCK_TRAVEL_DEGREES
}

/**
 * Knob rotation in continuous CSS degrees along the pedal arc (7:00 → 5:00 via 12:00).
 * Use this for animated transforms so the indicator never sweeps the dead zone.
 */
export function clockPositionToKnobDegrees(clock: ClockPosition): number {
  const degrees = clockPositionToDegrees(clock)
  const travel = (degrees - CLOCK_MIN_DEGREES + 360) % 360
  const clamped = Math.min(travel, CLOCK_TRAVEL_DEGREES)
  return CLOCK_MIN_DEGREES + clamped
}

function normalizeDegrees(degrees: number): number {
  return ((degrees % 360) + 360) % 360
}

function clampTravel(travel: number): number {
  if (travel <= CLOCK_TRAVEL_DEGREES) return travel
  const deadZoneMid = CLOCK_TRAVEL_DEGREES + (360 - CLOCK_TRAVEL_DEGREES) / 2
  return travel < deadZoneMid ? CLOCK_TRAVEL_DEGREES : 0
}

function formatClockPosition(degrees: number): ClockPosition {
  const normalized = normalizeDegrees(degrees)
  const totalHalfHours = Math.round(normalized / CLOCK_STEP_DEGREES) % 24
  const hours24 = Math.floor(totalHalfHours / 2)
  const hours = hours24 === 0 ? 12 : hours24
  const minutes = totalHalfHours % 2 === 0 ? '00' : '30'
  return `${hours}:${minutes}`
}

/**
 * Map a CSS angle (0 = 12:00, CW positive) onto the pedal arc as a snapped Clock Position.
 * Angles in the unused bottom dead zone clamp to the nearer travel stop.
 */
export function degreesToClockPosition(degrees: number): ClockPosition {
  const normalized = normalizeDegrees(degrees)
  const travel = clampTravel((normalized - CLOCK_MIN_DEGREES + 360) % 360)
  const snappedTravel = Math.round(travel / CLOCK_STEP_DEGREES) * CLOCK_STEP_DEGREES
  const clampedTravel = Math.min(Math.max(snappedTravel, 0), CLOCK_TRAVEL_DEGREES)
  return formatClockPosition(CLOCK_MIN_DEGREES + clampedTravel)
}

/** Step a Clock Position along the arc by half-hour increments. Positive = clockwise. */
export function nudgeClockPosition(clock: ClockPosition, steps: number): ClockPosition {
  const currentTravel = Math.min(
    (clockPositionToDegrees(clock) - CLOCK_MIN_DEGREES + 360) % 360,
    CLOCK_TRAVEL_DEGREES,
  )
  const snapped = Math.round(currentTravel / CLOCK_STEP_DEGREES) * CLOCK_STEP_DEGREES
  const next = Math.min(Math.max(snapped + steps * CLOCK_STEP_DEGREES, 0), CLOCK_TRAVEL_DEGREES)
  return formatClockPosition(CLOCK_MIN_DEGREES + next)
}
