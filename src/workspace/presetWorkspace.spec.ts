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

  it('starts a New Preset with empty name and all knobs at 12:00', () => {
    const workspace = createPresetWorkspace()
    const jamerson = workspace.listPresets().find((p) => p.name === 'Jamerson Motown Classic')!
    workspace.loadPreset(jamerson.id)

    workspace.newPreset()

    expect(workspace.getWorkingSet()).toEqual({
      name: '',
      settings: {
        dry: '12:00',
        out: '12:00',
        inKnob: '12:00',
        ratio: '12:00',
        attRel: '12:00',
        hpf: '12:00',
      },
    })
  })

  it('updates a Working Set knob Clock Position', () => {
    const workspace = createPresetWorkspace()

    workspace.setKnob('dry', '3:00')

    expect(workspace.getWorkingSet().settings.dry).toBe('3:00')
  })

  it('updates the Working Set name', () => {
    const workspace = createPresetWorkspace()

    workspace.setName('My Slap Tone')

    expect(workspace.getWorkingSet().name).toBe('My Slap Tone')
  })

  it('marks the Working Set unsaved after New or when it differs from the last loaded Preset', () => {
    const workspace = createPresetWorkspace()
    expect(workspace.isUnsaved()).toBe(true)

    const jamerson = workspace.listPresets().find((p) => p.name === 'Jamerson Motown Classic')!
    workspace.loadPreset(jamerson.id)
    expect(workspace.isUnsaved()).toBe(false)

    workspace.setKnob('dry', '3:00')
    expect(workspace.isUnsaved()).toBe(true)

    workspace.loadPreset(jamerson.id)
    workspace.setName('Renamed')
    expect(workspace.isUnsaved()).toBe(true)

    workspace.loadPreset(jamerson.id)
    workspace.setKnob('dry', '2:00')
    expect(workspace.isUnsaved()).toBe(false)

    workspace.newPreset()
    expect(workspace.isUnsaved()).toBe(true)
  })
})
