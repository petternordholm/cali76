import { describe, expect, it } from 'vitest'
import { createPresetWorkspace } from './presetWorkspace'

const FACTORY_NAMES = [
  'Jamerson Motown Classic',
  'Thunder Thumbs Slap',
  'Jaco Bridge-Pickup Growl',
  'Modern High-Gain Rock Pick',
  'Reggae / Dub Deep Sub',
  'Studio Clean Leveling',
] as const

describe('Preset Workspace', () => {
  it('seeds the six Factory Presets as read-only library entries', () => {
    const workspace = createPresetWorkspace()
    const presets = workspace.listPresets()

    expect(presets).toHaveLength(6)
    expect(presets.every((p) => p.origin === 'factory')).toBe(true)
    expect(presets.map((p) => p.name)).toEqual([...FACTORY_NAMES])
  })

  it('loads a Factory Preset name and Clock Positions into the Working Set', () => {
    const workspace = createPresetWorkspace()
    const jamerson = workspace.listPresets().find((p) => p.name === 'Jamerson Motown Classic')
    expect(jamerson).toBeDefined()

    workspace.loadPreset(jamerson!.id)

    expect(workspace.getWorkingSet()).toEqual({
      name: 'Jamerson Motown Classic',
      settings: {
        dry: '2:00',
        out: '12:00',
        inKnob: '1:00',
        ratio: '10:00',
        attRel: '9:00',
        hpf: '10:00',
      },
    })
  })
})
