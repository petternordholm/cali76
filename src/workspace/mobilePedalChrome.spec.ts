import { describe, expect, it } from 'vitest'
import type { Cali76Preset } from '@/domain/types'
import { adjacentPresetId, selectedPresetIndex, showMobileSave } from './mobilePedalChrome'

function preset(id: string, name = id): Cali76Preset {
  return {
    id,
    name,
    origin: 'factory',
    settings: {
      dry: '12:00',
      out: '12:00',
      inKnob: '12:00',
      ratio: '12:00',
      attRel: '12:00',
      hpf: '12:00',
    },
  }
}

describe('adjacentPresetId', () => {
  const presets = [preset('a'), preset('b'), preset('c')]

  it('steps forward wrapping from the last preset to the first', () => {
    expect(adjacentPresetId(presets, 'c', 1)).toBe('a')
  })

  it('steps backward wrapping from the first preset to the last', () => {
    expect(adjacentPresetId(presets, 'a', -1)).toBe('c')
  })

  it('selects the first or last preset when nothing is selected', () => {
    expect(adjacentPresetId(presets, null, 1)).toBe('a')
    expect(adjacentPresetId(presets, null, -1)).toBe('c')
  })

  it('returns null when the library is empty', () => {
    expect(adjacentPresetId([], null, 1)).toBe(null)
  })
})

describe('selectedPresetIndex', () => {
  const presets = [preset('a'), preset('b')]

  it('returns the index of the selected preset', () => {
    expect(selectedPresetIndex(presets, 'b')).toBe(1)
  })

  it('returns -1 when no preset is selected', () => {
    expect(selectedPresetIndex(presets, null)).toBe(-1)
  })
})

describe('showMobileSave', () => {
  it('shows Save for a new Working Set even when not yet savable', () => {
    expect(showMobileSave({ selectedId: null, unsaved: true })).toBe(true)
  })

  it('hides Save while browsing a loaded preset with nothing to save', () => {
    expect(showMobileSave({ selectedId: 'factory-1', unsaved: false })).toBe(false)
  })

  it('shows Save when the loaded Working Set has unsaved changes', () => {
    expect(showMobileSave({ selectedId: 'factory-1', unsaved: true })).toBe(true)
  })
})
