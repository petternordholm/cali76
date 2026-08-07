import type { Cali76Preset } from '@/domain/types'

/**
 * Index of the selected preset in the library list, or -1 when none
 * (new Working Set / no selection).
 */
export function selectedPresetIndex(
  presets: readonly Cali76Preset[],
  selectedId: string | null,
): number {
  if (selectedId === null) return -1
  return presets.findIndex((p) => p.id === selectedId)
}

/**
 * Next preset id when stepping the mobile carousel by `delta` (−1 / +1).
 * Wraps around the library. With no selection, +1 selects the first preset
 * and −1 selects the last. Returns null when the library is empty.
 */
export function adjacentPresetId(
  presets: readonly Cali76Preset[],
  selectedId: string | null,
  delta: number,
): string | null {
  if (presets.length === 0) return null
  const current = selectedPresetIndex(presets, selectedId)
  if (current < 0) {
    return (delta >= 0 ? presets[0]?.id : presets[presets.length - 1]?.id) ?? null
  }
  const next = (current + delta + presets.length) % presets.length
  return presets[next]?.id ?? null
}

/**
 * Whether the mobile bottom strip should show Save.
 * Hidden while browsing a loaded preset with nothing to save; shown for a
 * new Working Set or when the Working Set has unsaved changes.
 */
export function showMobileSave(options: { selectedId: string | null; unsaved: boolean }): boolean {
  return options.selectedId === null || options.unsaved
}
