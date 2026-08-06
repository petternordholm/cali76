<script setup lang="ts">
/**
 * Variant A — On-pedal captions (why column on the right)
 * Library | Faceplate | “Why it changes on your pedal” as a right-side stack.
 */
import Faceplate from '@/components/Faceplate.vue'
import PresetLibrary from '@/components/PresetLibrary.vue'
import type { Cali76Preset, ClockPosition, KnobSettings, WorkingSet } from '@/domain/types'
import {
  KNOB_LABELS,
  KNOB_ORDER,
  type KnobWhyMap,
} from './knobWhyData'
import PrototypeStatePanel from './PrototypeStatePanel.vue'

defineProps<{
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
</script>

<template>
  <div class="min-h-screen pb-24">
    <header class="border-b border-white/10 px-4 py-5 sm:px-8">
      <p class="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[var(--cali-accent)]">
        Prototype · Variant A
      </p>
      <h1 class="font-logo text-2xl font-black italic tracking-tight text-[#f0f2f4] sm:text-3xl">
        Cali76 Compact Bass Presets
      </h1>
      <p class="mt-1 max-w-2xl text-sm text-[#9aa0a8]">
        On-pedal captions — “Why it changes on your pedal” sits to the right of the Faceplate.
      </p>
    </header>

    <main
      class="mx-auto grid max-w-7xl gap-8 px-4 py-6 sm:px-8 lg:grid-cols-[minmax(14rem,20rem)_minmax(18rem,26rem)_minmax(16rem,22rem)] lg:items-start"
    >
      <PresetLibrary
        class="lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)]"
        :presets="presets"
        :selected-id="selectedId"
        @select="emit('select', $event)"
        @new="emit('new')"
      />

      <div class="flex flex-col items-center gap-4">
        <Faceplate
          :working-set="workingSet"
          :unsaved="unsaved"
          @update:name="emit('update:name', $event)"
          @update:knob="(knob, value) => emit('update:knob', knob, value)"
        />
        <PrototypeStatePanel
          class="w-full max-w-[26rem]"
          variant-label="A — Why on the right"
          :preset-name="presetName"
          :clock-summary="clockSummary"
          :whys="whys"
        />
      </div>

      <aside
        class="lg:sticky lg:top-6"
        aria-label="Why it changes on your pedal"
      >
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
    </main>
  </div>
</template>
