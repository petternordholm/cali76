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

  it('keeps DRY why copy aligned with dry-blend clock positions', () => {
    expect(knobWhysForPreset('factory-jamerson-motown-classic')?.dry).toBe(
      'Near-unity parallel dry — Motown warmth from the FET with natural note dynamics still in the mix.',
    )
    expect(knobWhysForPreset('factory-jaco-bridge-pickup-growl')?.dry).toBe(
      'A solid parallel-dry blend so bridge growl stays articulate, not mushy.',
    )
    expect(knobWhysForPreset('factory-reggae-dub-deep-sub')?.dry).toBe(
      'Dry-leaning past noon — sustain from the compressor, enough dry so the sub note stays present.',
    )
  })

  it('returns null when no Factory Preset is selected', () => {
    expect(knobWhysForPreset(null)).toBeNull()
  })

  it('returns null for an unknown preset id', () => {
    expect(knobWhysForPreset('user-made-up')).toBeNull()
  })
})
