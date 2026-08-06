<script setup lang="ts">
/**
 * Variant C — Knob spotlight
 * Faceplate stays clean; tap a knob (or its chip) to open a single large “why” card.
 */
import { computed, ref, watch } from 'vue'
import Faceplate from '@/components/Faceplate.vue'
import PresetLibrary from '@/components/PresetLibrary.vue'
import type { Cali76Preset, ClockPosition, KnobSettings, WorkingSet } from '@/domain/types'
import {
  KNOB_LABELS,
  KNOB_ORDER,
  type KnobKey,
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

const focused = ref<KnobKey | null>(null)

watch(
  () => props.selectedId,
  () => {
    focused.value = props.whys ? 'dry' : null
  },
)

const focusedWhy = computed(() => {
  if (!props.whys || !focused.value) return null
  return props.whys[focused.value]
})

function focusKnob(key: KnobKey) {
  if (!props.whys) return
  focused.value = key
}
</script>

<template>
  <div class="min-h-screen pb-24">
    <header class="border-b border-white/10 px-4 py-5 sm:px-8">
      <p class="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-violet-300">
        Prototype · Variant C
      </p>
      <h1 class="font-logo text-2xl font-black italic tracking-tight text-[#f0f2f4] sm:text-3xl">
        Cali76 Compact Bass Presets
      </h1>
      <p class="mt-1 max-w-2xl text-sm text-[#9aa0a8]">
        Knob spotlight — Faceplate stays clean; pick one knob to read why it changed.
      </p>
    </header>

    <main
      class="mx-auto grid max-w-6xl gap-8 px-4 py-6 sm:px-8 lg:grid-cols-[minmax(16rem,22rem)_1fr] lg:items-start"
    >
      <PresetLibrary
        class="lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)]"
        :presets="presets"
        :selected-id="selectedId"
        @select="emit('select', $event)"
        @new="emit('new')"
      />

      <div class="flex flex-col items-center gap-5">
        <Faceplate
          :working-set="workingSet"
          :unsaved="unsaved"
          @update:name="emit('update:name', $event)"
          @update:knob="(knob, value) => emit('update:knob', knob, value)"
        />

        <!-- Knob picker chips — structurally separate from faceplate chrome -->
        <div
          class="flex w-full max-w-[26rem] flex-wrap justify-center gap-2"
          role="tablist"
          aria-label="Knob why picker"
        >
          <button
            v-for="key in KNOB_ORDER"
            :key="key"
            type="button"
            role="tab"
            :aria-selected="focused === key"
            class="rounded-md border px-3 py-1.5 text-xs font-bold tracking-wider transition"
            :class="
              focused === key
                ? 'border-violet-300 bg-violet-500/30 text-violet-100'
                : whys
                  ? 'border-white/15 bg-white/5 text-[#c8ccd2] hover:bg-white/10'
                  : 'cursor-not-allowed border-white/10 text-[#5a6068]'
            "
            :disabled="!whys"
            @click="focusKnob(key)"
          >
            {{ KNOB_LABELS[key] }}
            <span class="ml-1 font-mono font-normal opacity-70">
              {{ workingSet.settings[key] }}
            </span>
          </button>
        </div>

        <article
          v-if="focused && focusedWhy"
          class="w-full max-w-[26rem] rounded-2xl border border-violet-400/40 bg-gradient-to-b from-violet-500/20 to-black/40 px-5 py-6 text-center shadow-lg"
          aria-live="polite"
        >
          <p class="text-[0.65rem] font-bold uppercase tracking-[0.22em] text-violet-200">
            Why it changes on your pedal
          </p>
          <h2 class="mt-2 font-logo text-3xl font-black italic text-white">
            {{ KNOB_LABELS[focused] }}
          </h2>
          <p class="mt-1 font-mono text-sm text-violet-200/80">
            {{ workingSet.settings[focused] }}
          </p>
          <p class="mt-4 text-base leading-relaxed text-[#e8eaee]">
            {{ focusedWhy }}
          </p>
        </article>
        <p v-else class="max-w-sm text-center text-sm text-[#9aa0a8]">
          Select a Factory Preset, then tap a knob chip to spotlight its reason.
        </p>

        <PrototypeStatePanel
          class="w-full max-w-[26rem]"
          variant-label="C — Knob spotlight"
          :preset-name="presetName"
          :clock-summary="clockSummary"
          :whys="whys"
        />
      </div>
    </main>
  </div>
</template>
