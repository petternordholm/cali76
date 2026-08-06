<script setup lang="ts">
import type { WorkingSet } from '@/domain/types'
import {
  KNOB_LABELS,
  KNOB_ORDER,
  type KnobWhyMap,
} from '@/workspace/factoryKnobWhys'

defineProps<{
  whys: KnobWhyMap | null
  workingSet: WorkingSet
}>()
</script>

<template>
  <aside aria-label="Why it changes on your pedal">
    <section
      v-if="whys"
      class="rounded-xl border border-white/10 bg-black/40 p-4"
    >
      <h2 class="mb-4 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-[#c8ccd2]">
        Why it changes on your pedal
      </h2>
      <ul class="flex flex-col gap-3">
        <li
          v-for="key in KNOB_ORDER"
          :key="key"
          class="rounded-md bg-white/5 px-3 py-2.5"
        >
          <p class="text-[0.65rem] font-bold tracking-wider text-[var(--cali-accent)]">
            {{ KNOB_LABELS[key] }}
            <span class="ml-1 font-mono font-normal text-[#7a8088]">
              {{ workingSet.settings[key] }}
            </span>
          </p>
          <p class="mt-1 text-sm leading-snug text-[#c8ccd2]">
            {{ whys[key] }}
          </p>
        </li>
      </ul>
    </section>
    <p
      v-else
      class="rounded-xl border border-dashed border-white/15 px-4 py-8 text-center text-sm text-[#9aa0a8]"
    >
      Select a Factory Preset to see why each knob sits where it does.
    </p>
  </aside>
</template>
