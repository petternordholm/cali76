import { describe, expect, it } from 'vitest'
import {
  CLOCK_MAX,
  CLOCK_MAX_DEGREES,
  CLOCK_MIN,
  CLOCK_MIN_DEGREES,
  clockPositionToDegrees,
  clockPositionToKnobDegrees,
  degreesToClockPosition,
  nudgeClockPosition,
} from './clockPosition'

describe('clockPositionToDegrees', () => {
  it('maps 12:00 to straight up', () => {
    expect(clockPositionToDegrees('12:00')).toBe(0)
  })

  it('maps min (7:00) and max (5:00) to the physical travel stops', () => {
    expect(CLOCK_MIN).toBe('7:00')
    expect(CLOCK_MAX).toBe('5:00')
    expect(CLOCK_MIN_DEGREES).toBe(210)
    expect(CLOCK_MAX_DEGREES).toBe(150)
    expect(clockPositionToDegrees(CLOCK_MIN)).toBe(210)
    expect(clockPositionToDegrees(CLOCK_MAX)).toBe(150)
  })
})

describe('clockPositionToKnobDegrees', () => {
  it('keeps rotation continuous across 12:00 for animation', () => {
    expect(clockPositionToKnobDegrees('7:00')).toBe(210)
    expect(clockPositionToKnobDegrees('12:00')).toBe(360)
    expect(clockPositionToKnobDegrees('1:00')).toBe(390)
    expect(clockPositionToKnobDegrees('5:00')).toBe(510)
  })
})

describe('degreesToClockPosition', () => {
  it('maps angles on the pedal arc to half-hour Clock Positions', () => {
    expect(degreesToClockPosition(0)).toBe('12:00')
    expect(degreesToClockPosition(210)).toBe('7:00')
    expect(degreesToClockPosition(150)).toBe('5:00')
    expect(degreesToClockPosition(315)).toBe('10:30')
    expect(degreesToClockPosition(45)).toBe('1:30')
  })

  it('clamps the dead zone to the nearest travel stop', () => {
    expect(degreesToClockPosition(165)).toBe('5:00')
    expect(degreesToClockPosition(195)).toBe('7:00')
  })
})

describe('nudgeClockPosition', () => {
  it('steps Clock Positions along the arc and stops at the ends', () => {
    expect(nudgeClockPosition('12:00', 1)).toBe('12:30')
    expect(nudgeClockPosition('12:00', -1)).toBe('11:30')
    expect(nudgeClockPosition('7:00', -1)).toBe('7:00')
    expect(nudgeClockPosition('5:00', 1)).toBe('5:00')
    expect(nudgeClockPosition('4:30', 2)).toBe('5:00')
  })
})
