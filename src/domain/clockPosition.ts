/** Canonical Clock Position range on the Cali76 faceplate. */
export const CLOCK_MIN = '7:00'
export const CLOCK_MAX = '5:00'

/** Degrees of physical travel from min (7:00) CW through 12:00 to max (5:00). */
export const CLOCK_TRAVEL_DEGREES = 300

/** Convert a Clock Position like "10:30" to CSS degrees (0 = 12:00, CW positive). */
export function clockPositionToDegrees(clock: string): number {
  const match = /^(\d{1,2}):(\d{2})$/.exec(clock)
  if (!match) return 0
  const hours = Number(match[1]) % 12
  const minutes = Number(match[2])
  return hours * 30 + minutes * 0.5
}

export const CLOCK_MIN_DEGREES = clockPositionToDegrees(CLOCK_MIN)
export const CLOCK_MAX_DEGREES = clockPositionToDegrees(CLOCK_MAX)

/**
 * Knob rotation in continuous CSS degrees along the pedal arc (7:00 → 5:00 via 12:00).
 * Use this for animated transforms so the indicator never sweeps the dead zone.
 */
export function clockPositionToKnobDegrees(clock: string): number {
  const degrees = clockPositionToDegrees(clock)
  const travel = (degrees - CLOCK_MIN_DEGREES + 360) % 360
  const clamped = Math.min(travel, CLOCK_TRAVEL_DEGREES)
  return CLOCK_MIN_DEGREES + clamped
}
