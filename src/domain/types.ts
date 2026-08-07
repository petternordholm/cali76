export type ClockPosition = string

export type PresetCategory =
  'Motown/Vintage' | 'Slap/Funk' | 'Modern/Rock' | 'Fingerstyle' | 'Experimental'

export type BassType =
  'P-Bass (Flats)' | 'StingRay (Rounds)' | 'Jazz Bass' | 'Active/5-String' | 'Any'

export interface KnobSettings {
  dry: ClockPosition
  out: ClockPosition
  inKnob: ClockPosition
  ratio: ClockPosition
  attRel: ClockPosition
  hpf: ClockPosition
}

export interface CatalogMetadata {
  category?: PresetCategory
  bassType?: BassType
  description?: string
  eqTips?: string
}

export interface Cali76Preset extends CatalogMetadata {
  id: string
  name: string
  settings: KnobSettings
  origin: 'factory' | 'user'
}

export interface WorkingSet {
  name: string
  settings: KnobSettings
}

export const PRESET_CATEGORIES: PresetCategory[] = [
  'Motown/Vintage',
  'Slap/Funk',
  'Modern/Rock',
  'Fingerstyle',
  'Experimental',
]

export const BASS_TYPES: BassType[] = [
  'P-Bass (Flats)',
  'StingRay (Rounds)',
  'Jazz Bass',
  'Active/5-String',
  'Any',
]
