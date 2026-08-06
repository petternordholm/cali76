<script setup lang="ts">
/**
 * Variant B — Pedal diary (why-first)
 * The six reasons are the primary reading surface; the Faceplate is a compact reference.
 */
import Faceplate from '@/components/Faceplate.vue'
import type { Cali76Preset, ClockPosition, KnobSettings, WorkingSet } from '@/domain/types'
import {
  KNOB_LABELS,
  KNOB_ORDER,
  type KnobWhyMap,
} from './knobWhyData'
import PrototypeStatePanel from './PrototypeStatePanel.vue'

const props = defineProps<{
  presets: Cali76Preset[]
  selectedId: string | null
  workingSet: WorkingSet
  unsaved: boolean
  whys: KnobWhyMap | null
  clockSummary: string | null
  presetName: string | null
}>()

const emit = defineEmits<{
  select: [id: string]
  new: []
  'update:name': [name: string]
  'update:knob': [knob: keyof KnobSettings, value: ClockPosition]
}>()

function clockFor(key: keyof KnobSettings): string {
  return props.workingSet.settings[key]
}
</script>

<template>
  <div class="min-h-screen pb-24">
    <header class="border-b border-white/10 px-4 py-6 sm:px-10">
      <p class="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-teal-300">
        Prototype · Variant B
      </p>
      <h1 class="mt-1 font-logo text-3xl font-black italic text-[#f0f2f4]">
        Why these knobs
      </h1>
      <p class="mt-2 max-w-xl text-sm text-[#9aa0a8]">
        Pedal diary — read the musical intent first; the Faceplate is just the map.
      </p>
    </header>

    <main class="mx-auto grid max-w-6xl gap-6 px-4 py-6 sm:px-8 lg:grid-cols-[11rem_1fr_18rem]">
      <!-- Compact preset rail -->
      <nav aria-label="Factory Presets" class="flex flex-col gap-1">
        <button
          type="button"
          class="mb-2 rounded border border-white/20 px-2 py-1 text-left text-xs text-[#c8ccd2] hover:bg-white/10"
          @click="emit('new')"
        >
          + New
        </button>
        <button
          v-for="preset in presets"
          :key="preset.id"
          type="button"
          class="rounded px-2 py-2 text-left text-xs leading-snug transition"
          :class="
            preset.id === selectedId
              ? 'bg-teal-500/25 text-teal-100'
              : 'text-[#9aa0a8] hover:bg-white/5 hover:text-[#e8eaee]'
          "
          @click="emit('select', preset.id)"
        >
          {{ preset.name }}
        </button>
      </nav>

      <!-- Diary — primary -->
      <section aria-label="Why it changes on your pedal">
        <div v-if="whys && presetName" class="space-y-4">
          <div>
            <h2 class="text-xl font-semibold text-[#f0f2f4]">{{ presetName }}</h2>
            <p class="mt-1 text-sm text-[#9aa0a8]">
              Why it changes on your pedal — one reason per knob.
            </p>
          </div>
          <ol class="space-y-3">
            <li
              v-for="key in KNOB_ORDER"
              :key="key"
              class="border-l-2 border-teal-400/70 pl-4"
            >
              <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span class="text-sm font-bold tracking-wider text-teal-200">
                  {{ KNOB_LABELS[key] }}
                </span>
                <span class="font-mono text-xs text-[#7a8088]">{{ clockFor(key) }}</span>
              </div>
              <p class="mt-1 text-[0.95rem] leading-relaxed text-[#e0e4ea]">
                {{ whys[key] }}
              </p>
            </li>
          </ol>
        </div>
        <div v-else class="rounded-lg border border-dashed border-white/20 p-8 text-center text-[#9aa0a8]">
          Pick a Factory Preset from the rail to open its pedal diary.
        </div>

        <PrototypeStatePanel
          class="mt-6"
          variant-label="B — Pedal diary"
          :preset-name="presetName"
          :clock-summary="clockSummary"
          :whys="whys"
        />
      </section>

      <!-- Faceplate as reference -->
      <div class="lg:sticky lg:top-4">
        <p class="mb-2 text-center text-[0.6rem] font-bold uppercase tracking-[0.2em] text-[#7a8088]">
          Faceplate reference
        </p>
        <Faceplate
          :working-set="workingSet"
          :unsaved="unsaved"
          @update:name="emit('update:name', $event)"
          @update:knob="(knob, value) => emit('update:knob', knob, value)"
        />
      </div>
    </main>
  </div>
</template>
