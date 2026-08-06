import { describe, expect, it } from 'vitest'
import { FACTORY_PRESETS } from './factoryPresets'
import { KNOB_ORDER, knobWhysForPreset } from './factoryKnobWhys'

describe('knobWhysForPreset', () => {
  it('returns six non-empty why strings for every Factory Preset', () => {
    for (const preset of FACTORY_PRESETS) {
      const whys = knobWhysForPreset(preset.id)
      expect(whys).not.toBeNull()
      for (const key of KNOB_ORDER) {
        expect(whys![key].length).toBeGreaterThan(0)
      }
    }
  })

  it('returns the Jamerson DRY why copy as authored', () => {
    expect(knobWhysForPreset('factory-jamerson-motown-classic')?.dry).toBe(
      'Mostly wet for vintage warmth — just a little dry so the note still breathes.',
    )
  })

  it('returns null when no Factory Preset is selected', () => {
    expect(knobWhysForPreset(null)).toBeNull()
  })

  it('returns null for an unknown preset id', () => {
    expect(knobWhysForPreset('user-made-up')).toBeNull()
  })
})
