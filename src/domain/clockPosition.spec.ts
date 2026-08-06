import { describe, expect, it } from 'vitest'
import {
  CLOCK_MAX,
  CLOCK_MAX_DEGREES,
  CLOCK_MIN,
  CLOCK_MIN_DEGREES,
  clockPositionToDegrees,
  clockPositionToKnobDegrees,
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
