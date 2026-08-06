import type { Cali76Preset, KnobSettings, WorkingSet } from '@/domain/types'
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

export interface PresetWorkspace {
  listPresets(): Cali76Preset[]
  getWorkingSet(): WorkingSet
  loadPreset(id: string): void
}

export function createPresetWorkspace(): PresetWorkspace {
  const presets: Cali76Preset[] = FACTORY_PRESETS.map(clonePreset)
  let workingSet: WorkingSet = cloneWorkingSet(DEFAULT_WORKING_SET)

  return {
    listPresets() {
      return presets.map(clonePreset)
    },
    getWorkingSet() {
      return cloneWorkingSet(workingSet)
    },
    loadPreset(id: string) {
      const preset = presets.find((entry) => entry.id === id)
      if (!preset) {
        throw new Error(`Preset not found: ${id}`)
      }
      workingSet = {
        name: preset.name,
        settings: cloneSettings(preset.settings),
      }
    },
  }
}
