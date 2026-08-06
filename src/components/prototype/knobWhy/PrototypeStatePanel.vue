<script setup lang="ts">
/** PROTOTYPE — surfaces selected preset + all knob whys after every variant switch / selection. */
import {
  KNOB_LABELS,
  KNOB_ORDER,
  type KnobWhyMap,
} from './knobWhyData'

defineProps<{
  presetName: string | null
  clockSummary: string | null
  whys: KnobWhyMap | null
  variantLabel: string
}>()
</script>

<template>
  <aside
    class="rounded-md border border-dashed border-amber-400/50 bg-amber-500/10 px-3 py-2 text-xs text-amber-100"
    aria-label="Prototype state"
  >
    <p class="font-semibold uppercase tracking-wider text-amber-200">
      Prototype state · {{ variantLabel }}
    </p>
    <p class="mt-1 text-amber-100/90">
      Preset:
      <span class="font-medium text-white">{{ presetName ?? '(none — pick a Factory Preset)' }}</span>
    </p>
    <p v-if="clockSummary" class="mt-0.5 font-mono text-[0.7rem] text-amber-100/80">
      {{ clockSummary }}
    </p>
    <ul v-if="whys" class="mt-2 grid gap-1 sm:grid-cols-2">
      <li v-for="key in KNOB_ORDER" :key="key">
        <span class="font-semibold text-amber-200">{{ KNOB_LABELS[key] }}:</span>
        {{ whys[key] }}
      </li>
    </ul>
    <p v-else class="mt-2 italic text-amber-100/70">
      No per-knob “why” until a Factory Preset with seed copy is selected.
    </p>
  </aside>
</template>
