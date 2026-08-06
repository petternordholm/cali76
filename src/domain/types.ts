export type ClockPosition = string

export type PresetCategory =
  | 'Motown/Vintage'
  | 'Slap/Funk'
  | 'Modern/Rock'
  | 'Fingerstyle'
  | 'Experimental'

export type BassType =
  | 'P-Bass (Flats)'
  | 'StingRay (Rounds)'
  | 'Jazz Bass'
  | 'Active/5-String'
  | 'Any'

export interface KnobSettings {
  dry: ClockPosition
  out: ClockPosition
  inKnob: ClockPosition
  ratio: ClockPosition
  attRel: ClockPosition
  hpf: ClockPosition
}

export interface Cali76Preset {
  id: string
  name: string
  category?: PresetCategory
  bassType?: BassType
  description?: string
  settings: KnobSettings
  eqTips?: string
  origin: 'factory' | 'user'
}

export interface WorkingSet {
  name: string
  settings: KnobSettings
}
