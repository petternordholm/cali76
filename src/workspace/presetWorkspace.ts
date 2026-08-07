import type { Cali76Preset, ClockPosition, KnobSettings, WorkingSet } from '@/domain/types'
import type { PersistencePort } from './persistencePort'
import { FACTORY_PRESETS } from './factoryPresets'

const DEFAULT_WORKING_SET: WorkingSet = {
  name: '',
  settings: {
    dry: '12:00',
    out: '12:00',
    inKnob: '12:00',
    ratio: '12:00',
    attRel: '12:00',
    hpf: '12:00',
  },
}

function cloneSettings(settings: KnobSettings): KnobSettings {
  return { ...settings }
}

function clonePreset(preset: Cali76Preset): Cali76Preset {
  return {
    ...preset,
    settings: cloneSettings(preset.settings),
  }
}

function cloneWorkingSet(workingSet: WorkingSet): WorkingSet {
  return {
    name: workingSet.name,
    settings: cloneSettings(workingSet.settings),
  }
}

function workingSetsEqual(a: WorkingSet, b: WorkingSet): boolean {
  if (a.name !== b.name) return false
  const keys = Object.keys(a.settings) as (keyof KnobSettings)[]
  return keys.every((key) => a.settings[key] === b.settings[key])
}

function generateId(): string {
  return `user-${crypto.randomUUID()}`
}

const NO_OP_PORT: PersistencePort = {
  load: () => [],
  save: () => {},
}

export interface PresetWorkspace {
  listPresets(): Cali76Preset[]
  getWorkingSet(): WorkingSet
  loadPreset(id: string): void
  newPreset(): void
  setKnob(knob: keyof KnobSettings, value: ClockPosition): void
  setName(name: string): void
  isUnsaved(): boolean
  canSave(): boolean
  saveWorkingSet(): void
  duplicatePreset(id: string): void
  deletePreset(id: string): void
}

export function createPresetWorkspace(port: PersistencePort = NO_OP_PORT): PresetWorkspace {
  const factoryPresets: Cali76Preset[] = FACTORY_PRESETS.map(clonePreset)
  const userPresets: Cali76Preset[] = port.load().map(clonePreset)

  let workingSet: WorkingSet = cloneWorkingSet(DEFAULT_WORKING_SET)
  // The id of the user preset currently loaded as the editing baseline (null for factory or new).
  let loadedUserPresetId: string | null = null
  let loadedBaseline: WorkingSet | null = null

  function allPresets(): Cali76Preset[] {
    return [...factoryPresets, ...userPresets]
  }

  function persistUserPresets() {
    port.save(userPresets.map(clonePreset))
  }

  return {
    listPresets() {
      return allPresets().map(clonePreset)
    },

    getWorkingSet() {
      return cloneWorkingSet(workingSet)
    },

    loadPreset(id: string) {
      const preset = allPresets().find((entry) => entry.id === id)
      if (!preset) {
        throw new Error(`Preset not found: ${id}`)
      }
      workingSet = {
        name: preset.name,
        settings: cloneSettings(preset.settings),
      }
      loadedBaseline = cloneWorkingSet(workingSet)
      loadedUserPresetId = preset.origin === 'user' ? preset.id : null
    },

    newPreset() {
      workingSet = cloneWorkingSet(DEFAULT_WORKING_SET)
      loadedBaseline = null
      loadedUserPresetId = null
    },

    setKnob(knob, value) {
      workingSet = {
        ...workingSet,
        settings: {
          ...workingSet.settings,
          [knob]: value,
        },
      }
    },

    setName(name) {
      workingSet = {
        ...workingSet,
        name,
      }
    },

    isUnsaved() {
      if (!loadedBaseline) return true
      return !workingSetsEqual(workingSet, loadedBaseline)
    },

    canSave() {
      return workingSet.name.trim().length > 0
    },

    saveWorkingSet() {
      if (!this.canSave()) {
        throw new Error('Cannot save: Working Set name is empty')
      }

      if (loadedUserPresetId !== null) {
        // Update in place
        const idx = userPresets.findIndex((p) => p.id === loadedUserPresetId)
        if (idx !== -1) {
          userPresets[idx] = {
            ...userPresets[idx],
            name: workingSet.name,
            settings: cloneSettings(workingSet.settings),
          }
        }
      } else {
        // Create new User Preset
        const newPreset: Cali76Preset = {
          id: generateId(),
          name: workingSet.name,
          settings: cloneSettings(workingSet.settings),
          origin: 'user',
        }
        userPresets.push(newPreset)
        loadedUserPresetId = newPreset.id
      }

      // Re-read the saved preset as the new baseline
      const saved = userPresets.find((p) => p.id === loadedUserPresetId)!
      loadedBaseline = {
        name: saved.name,
        settings: cloneSettings(saved.settings),
      }

      persistUserPresets()
    },

    duplicatePreset(id: string) {
      const source = allPresets().find((p) => p.id === id)
      if (!source) {
        throw new Error(`Preset not found: ${id}`)
      }

      const copyName = `${source.name} Copy`
      const copy: Cali76Preset = {
        id: generateId(),
        name: copyName,
        settings: cloneSettings(source.settings),
        origin: 'user',
        ...(source.category ? { category: source.category } : {}),
        ...(source.bassType ? { bassType: source.bassType } : {}),
        ...(source.description ? { description: source.description } : {}),
        ...(source.eqTips ? { eqTips: source.eqTips } : {}),
      }

      userPresets.push(copy)
      persistUserPresets()

      // Load the copy as the active Working Set
      workingSet = { name: copy.name, settings: cloneSettings(copy.settings) }
      loadedBaseline = cloneWorkingSet(workingSet)
      loadedUserPresetId = copy.id
    },

    deletePreset(id: string) {
      const preset = allPresets().find((p) => p.id === id)
      if (!preset) {
        throw new Error(`Preset not found: ${id}`)
      }
      if (preset.origin === 'factory') {
        throw new Error(`Cannot delete Factory Preset: ${id}`)
      }
      const idx = userPresets.findIndex((p) => p.id === id)
      userPresets.splice(idx, 1)
      persistUserPresets()
    },
  }
}
