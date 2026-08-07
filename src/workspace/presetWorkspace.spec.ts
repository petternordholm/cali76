import { describe, expect, it } from 'vitest'
import { createPresetWorkspace } from './presetWorkspace'
import { inMemoryPort } from './persistencePort'

const FACTORY_NAMES = [
  'Dynamic Control',
  'Percussive & Lively',
  'Jamerson Motown Classic',
  'Thunder Thumbs Slap',
  'Jaco Bridge-Pickup Growl',
  'Modern High-Gain Rock Pick',
  'Reggae / Dub Deep Sub',
  'Studio Clean Leveling',
] as const

describe('Preset Workspace', () => {
  it('seeds the eight Factory Presets as read-only library entries', () => {
    const workspace = createPresetWorkspace()
    const presets = workspace.listPresets()

    expect(presets).toHaveLength(8)
    expect(presets.every((p) => p.origin === 'factory')).toBe(true)
    expect(presets.map((p) => p.name)).toEqual([...FACTORY_NAMES])
  })

  it('loads Origin Dynamic Control Clock Positions into the Working Set', () => {
    const workspace = createPresetWorkspace()
    const preset = workspace.listPresets().find((p) => p.name === 'Dynamic Control')
    expect(preset).toBeDefined()

    workspace.loadPreset(preset!.id)

    expect(workspace.getWorkingSet()).toEqual({
      name: 'Dynamic Control',
      settings: {
        dry: '7:00',
        out: '2:00',
        inKnob: '10:30',
        ratio: '3:00',
        attRel: '10:30',
        hpf: '10:30',
      },
    })
  })

  it('loads Origin Percussive & Lively Clock Positions into the Working Set', () => {
    const workspace = createPresetWorkspace()
    const preset = workspace.listPresets().find((p) => p.name === 'Percussive & Lively')
    expect(preset).toBeDefined()

    workspace.loadPreset(preset!.id)

    expect(workspace.getWorkingSet()).toEqual({
      name: 'Percussive & Lively',
      settings: {
        dry: '7:00',
        out: '12:00',
        inKnob: '1:00',
        ratio: '7:00',
        attRel: '5:00',
        hpf: '5:00',
      },
    })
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

describe('Preset Workspace — catalog metadata', () => {
  it('saves optional metadata with a new User Preset', () => {
    const port = inMemoryPort()
    const workspace = createPresetWorkspace(port)
    workspace.setName('Meta Tone')
    workspace.setCatalogMetadata({
      category: 'Slap/Funk',
      bassType: 'Jazz Bass',
      description: 'Punchy slap',
      eqTips: 'Cut 200Hz',
    })

    const id = workspace.saveWorkingSet()

    const saved = workspace.listPresets().find((p) => p.id === id)!
    expect(saved.category).toBe('Slap/Funk')
    expect(saved.bassType).toBe('Jazz Bass')
    expect(saved.description).toBe('Punchy slap')
    expect(saved.eqTips).toBe('Cut 200Hz')
    expect(port.load().find((p) => p.id === id)?.description).toBe('Punchy slap')
  })

  it('loads catalog metadata into the draft when loading a Preset', () => {
    const workspace = createPresetWorkspace()
    const jamerson = workspace.listPresets().find((p) => p.name === 'Jamerson Motown Classic')!

    workspace.loadPreset(jamerson.id)

    expect(workspace.getCatalogMetadata()).toEqual({
      category: jamerson.category,
      bassType: jamerson.bassType,
      description: jamerson.description,
      eqTips: jamerson.eqTips,
    })
  })

  it('preserves factory metadata when saving a Factory-loaded Working Set as a User Preset', () => {
    const workspace = createPresetWorkspace()
    const jamerson = workspace.listPresets().find((p) => p.name === 'Jamerson Motown Classic')!
    workspace.loadPreset(jamerson.id)

    const id = workspace.saveWorkingSet()
    const saved = workspace.listPresets().find((p) => p.id === id)!

    expect(saved.origin).toBe('user')
    expect(saved.category).toBe(jamerson.category)
    expect(saved.bassType).toBe(jamerson.bassType)
    expect(saved.description).toBe(jamerson.description)
  })

  it('clears catalog metadata on New', () => {
    const workspace = createPresetWorkspace()
    const jamerson = workspace.listPresets().find((p) => p.name === 'Jamerson Motown Classic')!
    workspace.loadPreset(jamerson.id)

    workspace.newPreset()

    expect(workspace.getCatalogMetadata()).toEqual({})
  })

  it('marks unsaved when catalog metadata changes', () => {
    const workspace = createPresetWorkspace()
    workspace.setName('Meta Tone')
    workspace.saveWorkingSet()
    expect(workspace.isUnsaved()).toBe(false)

    workspace.setCatalogMetadata({ description: 'Changed' })

    expect(workspace.isUnsaved()).toBe(true)
  })
})

describe('Preset Workspace — canSave', () => {
  it('is false when the Working Set name is empty', () => {
    const workspace = createPresetWorkspace()
    workspace.newPreset()

    expect(workspace.canSave()).toBe(false)
  })

  it('is false when the Working Set name is only whitespace', () => {
    const workspace = createPresetWorkspace()
    workspace.setName('   ')

    expect(workspace.canSave()).toBe(false)
  })

  it('is true when the Working Set has a non-empty name', () => {
    const workspace = createPresetWorkspace()
    workspace.setName('My Tone')

    expect(workspace.canSave()).toBe(true)
  })
})

describe('Preset Workspace — saveWorkingSet', () => {
  it('creates a new User Preset and adds it to the library', () => {
    const workspace = createPresetWorkspace()
    workspace.setName('My Slap Tone')
    workspace.setKnob('dry', '3:00')

    const savedId = workspace.saveWorkingSet()

    const presets = workspace.listPresets()
    const saved = presets.find((p) => p.id === savedId)
    expect(saved).toBeDefined()
    expect(saved!.name).toBe('My Slap Tone')
    expect(saved!.origin).toBe('user')
    expect(saved!.settings.dry).toBe('3:00')
  })

  it('after saving, the Working Set is no longer unsaved', () => {
    const workspace = createPresetWorkspace()
    workspace.setName('My Tone')

    workspace.saveWorkingSet()

    expect(workspace.isUnsaved()).toBe(false)
  })

  it('updates the existing User Preset when saving over a loaded User Preset', () => {
    const workspace = createPresetWorkspace()
    workspace.setName('My Tone')
    workspace.saveWorkingSet()

    const saved = workspace.listPresets().find((p) => p.name === 'My Tone')!
    workspace.loadPreset(saved.id)
    workspace.setKnob('dry', '3:00')
    const updatedId = workspace.saveWorkingSet()

    const presets = workspace.listPresets()
    const updated = presets.filter((p) => p.name === 'My Tone')
    expect(updatedId).toBe(saved.id)
    expect(updated).toHaveLength(1)
    expect(updated[0].settings.dry).toBe('3:00')
  })

  it('throws when the Working Set name is empty', () => {
    const workspace = createPresetWorkspace()
    workspace.newPreset()

    expect(() => workspace.saveWorkingSet()).toThrow()
  })

  it('creates a new User Preset after the loaded User Preset was deleted', () => {
    const workspace = createPresetWorkspace()
    workspace.setName('Orphan Me')
    const originalId = workspace.saveWorkingSet()

    workspace.deletePreset(originalId)
    workspace.setKnob('dry', '3:00')
    const newId = workspace.saveWorkingSet()

    expect(newId).not.toBe(originalId)
    expect(workspace.listPresets().find((p) => p.id === newId)?.settings.dry).toBe('3:00')
  })
})

describe('Preset Workspace — persistence port', () => {
  it('persists User Presets via the port on save', () => {
    const port = inMemoryPort()
    const workspace = createPresetWorkspace(port)
    workspace.setName('Persisted Tone')
    workspace.saveWorkingSet()

    const loaded = port.load()
    expect(loaded.find((p) => p.name === 'Persisted Tone')).toBeDefined()
  })

  it('restores User Presets from the port on creation', () => {
    const port = inMemoryPort()
    const ws1 = createPresetWorkspace(port)
    ws1.setName('Persisted Tone')
    ws1.saveWorkingSet()

    const ws2 = createPresetWorkspace(port)
    const presets = ws2.listPresets()
    expect(presets.find((p) => p.name === 'Persisted Tone')).toBeDefined()
  })
})

describe('Preset Workspace — duplicatePreset', () => {
  it('creates a User Preset copy from a Factory Preset', () => {
    const workspace = createPresetWorkspace()
    const jamerson = workspace.listPresets().find((p) => p.name === 'Jamerson Motown Classic')!

    const copyId = workspace.duplicatePreset(jamerson.id)

    const copy = workspace.listPresets().find((p) => p.id === copyId)
    expect(copy).toBeDefined()
    expect(copy!.name).toBe('Jamerson Motown Classic Copy')
    expect(copy!.origin).toBe('user')
    expect(copy!.id).not.toBe(jamerson.id)
    expect(copy!.settings).toEqual(jamerson.settings)
  })

  it('creates a User Preset copy from a User Preset', () => {
    const workspace = createPresetWorkspace()
    workspace.setName('My Tone')
    workspace.saveWorkingSet()
    const userPreset = workspace.listPresets().find((p) => p.name === 'My Tone')!

    const copyId = workspace.duplicatePreset(userPreset.id)

    const copy = workspace.listPresets().find((p) => p.id === copyId)
    expect(copy).toBeDefined()
    expect(copy!.name).toBe('My Tone Copy')
    expect(copy!.origin).toBe('user')
  })

  it('loads the duplicate into the Working Set', () => {
    const workspace = createPresetWorkspace()
    const jamerson = workspace.listPresets().find((p) => p.name === 'Jamerson Motown Classic')!

    workspace.duplicatePreset(jamerson.id)

    expect(workspace.getWorkingSet().name).toBe('Jamerson Motown Classic Copy')
    expect(workspace.isUnsaved()).toBe(false)
  })

  it('throws when the source preset is not found', () => {
    const workspace = createPresetWorkspace()

    expect(() => workspace.duplicatePreset('nonexistent-id')).toThrow()
  })
})

describe('Preset Workspace — deletePreset', () => {
  it('removes a User Preset from the library', () => {
    const workspace = createPresetWorkspace()
    workspace.setName('To Delete')
    workspace.saveWorkingSet()
    const toDelete = workspace.listPresets().find((p) => p.name === 'To Delete')!

    workspace.deletePreset(toDelete.id)

    expect(workspace.listPresets().find((p) => p.id === toDelete.id)).toBeUndefined()
  })

  it('persists the removal via the port', () => {
    const port = inMemoryPort()
    const workspace = createPresetWorkspace(port)
    workspace.setName('Gone')
    const id = workspace.saveWorkingSet()

    workspace.deletePreset(id)

    expect(port.load().find((p) => p.id === id)).toBeUndefined()
  })

  it('detaches the Working Set when the loaded User Preset is deleted', () => {
    const workspace = createPresetWorkspace()
    workspace.setName('Loaded')
    const id = workspace.saveWorkingSet()

    workspace.deletePreset(id)

    expect(workspace.isUnsaved()).toBe(true)
    expect(workspace.getWorkingSet().name).toBe('Loaded')
  })

  it('throws when trying to delete a Factory Preset', () => {
    const workspace = createPresetWorkspace()
    const factory = workspace.listPresets().find((p) => p.origin === 'factory')!

    expect(() => workspace.deletePreset(factory.id)).toThrow()
  })

  it('throws when the preset id is not found', () => {
    const workspace = createPresetWorkspace()

    expect(() => workspace.deletePreset('nonexistent-id')).toThrow()
  })
})
