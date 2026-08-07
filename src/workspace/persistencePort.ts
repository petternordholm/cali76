import type { Cali76Preset } from '@/domain/types'

export interface PersistencePort {
  load(): Cali76Preset[]
  save(userPresets: Cali76Preset[]): void
}

export function inMemoryPort(): PersistencePort {
  let store: Cali76Preset[] = []
  return {
    load() {
      return store.map((p) => ({ ...p, settings: { ...p.settings } }))
    },
    save(userPresets) {
      store = userPresets.map((p) => ({ ...p, settings: { ...p.settings } }))
    },
  }
}

const STORAGE_KEY = 'cali76-user-presets'

export function localStoragePort(key = STORAGE_KEY): PersistencePort {
  return {
    load() {
      try {
        const raw = localStorage.getItem(key)
        if (!raw) return []
        const parsed = JSON.parse(raw)
        if (!Array.isArray(parsed)) return []
        return parsed as Cali76Preset[]
      } catch {
        return []
      }
    },
    save(userPresets) {
      try {
        localStorage.setItem(key, JSON.stringify(userPresets))
      } catch {
        // storage unavailable — silently swallow
      }
    },
  }
}
