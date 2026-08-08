import type {
  Cali76Preset,
  CatalogMetadata,
  ClockPosition,
  KnobSettings,
  WorkingSet,
} from '@/domain/types'
import { isValidClockPosition } from '@/domain/clockPosition'
import type { PersistencePort } from './persistencePort'
import { FACTORY_PRESETS } from './factoryPresets'

const KNOB_KEYS = [
  'dry',
  'out',
  'inKnob',
  'ratio',
  'attRel',
  'hpf',
] as const satisfies ReadonlyArray<keyof KnobSettings>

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

function cloneMetadata(metadata: CatalogMetadata): CatalogMetadata {
  const next: CatalogMetadata = {}
  if (metadata.category) next.category = metadata.category
  if (metadata.bassType) next.bassType = metadata.bassType
  if (metadata.description) next.description = metadata.description
  if (metadata.eqTips) next.eqTips = metadata.eqTips
  return next
}

function metadataFromPreset(preset: Cali76Preset): CatalogMetadata {
  return cloneMetadata({
    category: preset.category,
    bassType: preset.bassType,
    description: preset.description,
    eqTips: preset.eqTips,
  })
}

function metadataEqual(a: CatalogMetadata, b: CatalogMetadata): boolean {
  return (
    a.category === b.category &&
    a.bassType === b.bassType &&
    a.description === b.description &&
    a.eqTips === b.eqTips
  )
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
  getCatalogMetadata(): CatalogMetadata
  setCatalogMetadata(metadata: CatalogMetadata): void
  loadPreset(id: string): void
  newPreset(): void
  setKnob(knob: keyof KnobSettings, value: ClockPosition): void
  setName(name: string): void
  isUnsaved(): boolean
  canSave(): boolean
  saveWorkingSet(): string
  duplicatePreset(id: string): string
  deletePreset(id: string): void
  copyAsText(): string
  copyAsJson(): string
  encodeSharePayload(): string
  loadSharePayload(payload: string): boolean
}

export function createPresetWorkspace(port: PersistencePort = NO_OP_PORT): PresetWorkspace {
  const factoryPresets: Cali76Preset[] = FACTORY_PRESETS.map(clonePreset)
  const userPresets: Cali76Preset[] = port.load().map(clonePreset)

  let workingSet: WorkingSet = cloneWorkingSet(DEFAULT_WORKING_SET)
  let catalogMetadata: CatalogMetadata = {}
  // The id of the user preset currently loaded as the editing baseline (null for factory or new).
  let loadedUserPresetId: string | null = null
  let loadedBaseline: WorkingSet | null = null
  let loadedMetadataBaseline: CatalogMetadata | null = null

  function allPresets(): Cali76Preset[] {
    return [...factoryPresets, ...userPresets]
  }

  function persistUserPresets() {
    port.save(userPresets.map(clonePreset))
  }

  function applyMetadata(target: Cali76Preset, metadata: CatalogMetadata): Cali76Preset {
    const next: Cali76Preset = {
      id: target.id,
      name: target.name,
      settings: cloneSettings(target.settings),
      origin: target.origin,
      ...cloneMetadata(metadata),
    }
    return next
  }

  return {
    listPresets() {
      return allPresets().map(clonePreset)
    },

    getWorkingSet() {
      return cloneWorkingSet(workingSet)
    },

    getCatalogMetadata() {
      return cloneMetadata(catalogMetadata)
    },

    setCatalogMetadata(metadata) {
      catalogMetadata = cloneMetadata(metadata)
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
      catalogMetadata = metadataFromPreset(preset)
      loadedBaseline = cloneWorkingSet(workingSet)
      loadedMetadataBaseline = cloneMetadata(catalogMetadata)
      loadedUserPresetId = preset.origin === 'user' ? preset.id : null
    },

    newPreset() {
      workingSet = cloneWorkingSet(DEFAULT_WORKING_SET)
      catalogMetadata = {}
      loadedBaseline = null
      loadedMetadataBaseline = null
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
      if (!loadedBaseline || loadedMetadataBaseline === null) return true
      return (
        !workingSetsEqual(workingSet, loadedBaseline) ||
        !metadataEqual(catalogMetadata, loadedMetadataBaseline)
      )
    },

    canSave() {
      return workingSet.name.trim().length > 0
    },

    saveWorkingSet() {
      if (!this.canSave()) {
        throw new Error('Cannot save: Working Set name is empty')
      }

      if (loadedUserPresetId !== null) {
        const idx = userPresets.findIndex((p) => p.id === loadedUserPresetId)
        if (idx !== -1) {
          userPresets[idx] = applyMetadata(
            {
              ...userPresets[idx],
              name: workingSet.name,
              settings: cloneSettings(workingSet.settings),
            },
            catalogMetadata,
          )
        }
      } else {
        const newPreset = applyMetadata(
          {
            id: generateId(),
            name: workingSet.name,
            settings: cloneSettings(workingSet.settings),
            origin: 'user',
          },
          catalogMetadata,
        )
        userPresets.push(newPreset)
        loadedUserPresetId = newPreset.id
      }

      const saved = userPresets.find((p) => p.id === loadedUserPresetId)!
      loadedBaseline = {
        name: saved.name,
        settings: cloneSettings(saved.settings),
      }
      catalogMetadata = metadataFromPreset(saved)
      loadedMetadataBaseline = cloneMetadata(catalogMetadata)

      persistUserPresets()
      return loadedUserPresetId!
    },

    duplicatePreset(id: string) {
      const source = allPresets().find((p) => p.id === id)
      if (!source) {
        throw new Error(`Preset not found: ${id}`)
      }

      const copy = applyMetadata(
        {
          id: generateId(),
          name: `${source.name} Copy`,
          settings: cloneSettings(source.settings),
          origin: 'user',
        },
        metadataFromPreset(source),
      )

      userPresets.push(copy)
      persistUserPresets()

      workingSet = { name: copy.name, settings: cloneSettings(copy.settings) }
      catalogMetadata = metadataFromPreset(copy)
      loadedBaseline = cloneWorkingSet(workingSet)
      loadedMetadataBaseline = cloneMetadata(catalogMetadata)
      loadedUserPresetId = copy.id
      return copy.id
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
      if (loadedUserPresetId === id) {
        loadedUserPresetId = null
        loadedBaseline = null
        loadedMetadataBaseline = null
      }
      persistUserPresets()
    },

    copyAsText() {
      const { name, settings } = workingSet
      return [
        name,
        `DRY ${settings.dry}`,
        `OUT ${settings.out}`,
        `IN ${settings.inKnob}`,
        `RATIO ${settings.ratio}`,
        `ATT/REL ${settings.attRel}`,
        `HPF ${settings.hpf}`,
      ].join('\n')
    },

    copyAsJson() {
      return JSON.stringify({
        name: workingSet.name,
        settings: cloneSettings(workingSet.settings),
      })
    },

    encodeSharePayload() {
      const params = new URLSearchParams()
      params.set('name', workingSet.name)
      for (const key of KNOB_KEYS) {
        params.set(key, workingSet.settings[key])
      }
      return params.toString()
    },

    loadSharePayload(payload: string) {
      const params = new URLSearchParams(payload)
      const name = params.get('name')
      if (name === null) return false

      const settings: Partial<KnobSettings> = {}
      for (const key of KNOB_KEYS) {
        const value = params.get(key)
        if (value === null || !isValidClockPosition(value)) return false
        settings[key] = value
      }

      workingSet = {
        name,
        settings: settings as KnobSettings,
      }
      catalogMetadata = {}
      loadedBaseline = null
      loadedMetadataBaseline = null
      loadedUserPresetId = null
      return true
    },
  }
}
