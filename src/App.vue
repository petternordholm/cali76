<script setup lang="ts">
/**
 * Three variants of Factory Preset “Why it changes on your pedal” copy,
 * switchable via ?variant=A|B|C, on the existing main app surface.
 */
import { computed, ref } from 'vue'
import Faceplate from '@/components/Faceplate.vue'
import PresetLibrary from '@/components/PresetLibrary.vue'
import PrototypeSwitcher from '@/components/prototype/PrototypeSwitcher.vue'
import {
  KNOB_LABELS,
  KNOB_ORDER,
  knobWhysForPreset,
} from '@/components/prototype/knobWhy/knobWhyData'
import VariantA from '@/components/prototype/knobWhy/VariantA.vue'
import VariantB from '@/components/prototype/knobWhy/VariantB.vue'
import VariantC from '@/components/prototype/knobWhy/VariantC.vue'
import type { ClockPosition, KnobSettings, WorkingSet } from '@/domain/types'
import { createPresetWorkspace } from '@/workspace/presetWorkspace'

const VARIANT_META = [
  { key: 'A', name: 'Why on the right' },
  { key: 'B', name: 'Pedal diary' },
  { key: 'C', name: 'Knob spotlight' },
] as const

function readVariant(): string {
  const raw = new URL(window.location.href).searchParams.get('variant') ?? 'A'
  return VARIANT_META.some((v) => v.key === raw) ? raw : 'A'
}

const variant = ref(readVariant())
const isPrototype = import.meta.env.DEV

const workspace = createPresetWorkspace()
const presets = workspace.listPresets()
const selectedId = ref<string | null>(null)
const workingSet = ref<WorkingSet>(workspace.getWorkingSet())
const unsaved = ref(workspace.isUnsaved())

function syncFromWorkspace() {
  workingSet.value = workspace.getWorkingSet()
  unsaved.value = workspace.isUnsaved()
}

function selectPreset(id: string) {
  workspace.loadPreset(id)
  selectedId.value = id
  syncFromWorkspace()
}

function startNewPreset() {
  workspace.newPreset()
  selectedId.value = null
  syncFromWorkspace()
}

function updateName(name: string) {
  workspace.setName(name)
  syncFromWorkspace()
}

function updateKnob(knob: keyof KnobSettings, value: ClockPosition) {
  workspace.setKnob(knob, value)
  syncFromWorkspace()
}

const whys = computed(() => knobWhysForPreset(selectedId.value))
const presetName = computed(() => {
  if (!selectedId.value) return null
  return presets.find((p) => p.id === selectedId.value)?.name ?? workingSet.value.name
})
const clockSummary = computed(() => {
  if (!selectedId.value) return null
  return KNOB_ORDER.map(
    (key) => `${KNOB_LABELS[key]} ${workingSet.value.settings[key]}`,
  ).join(' · ')
})

const subtitle =
  'Browse Factory Presets, start a New Preset, and edit Clock Positions on the Faceplate.'

const sharedVariantProps = computed(() => ({
  presets,
  selectedId: selectedId.value,
  workingSet: workingSet.value,
  unsaved: unsaved.value,
  whys: whys.value,
  clockSummary: clockSummary.value,
  presetName: presetName.value,
}))
</script>

<template>
  <!-- PROTOTYPE host (dev only): radical UI variants for per-knob “why” copy -->
  <template v-if="isPrototype">
    <VariantA
      v-if="variant === 'A'"
      v-bind="sharedVariantProps"
      @select="selectPreset"
      @new="startNewPreset"
      @update:name="updateName"
      @update:knob="updateKnob"
    />
    <VariantB
      v-else-if="variant === 'B'"
      v-bind="sharedVariantProps"
      @select="selectPreset"
      @new="startNewPreset"
      @update:name="updateName"
      @update:knob="updateKnob"
    />
    <VariantC
      v-else
      v-bind="sharedVariantProps"
      @select="selectPreset"
      @new="startNewPreset"
      @update:name="updateName"
      @update:knob="updateKnob"
    />
    <PrototypeSwitcher
      :variants="[...VARIANT_META]"
      :current="variant"
      @change="variant = $event"
    />
  </template>

  <!-- Production layout (unchanged) -->
  <div v-else class="min-h-screen">
    <header class="border-b border-white/10 px-4 py-5 sm:px-8">
      <h1 class="font-logo text-2xl font-black italic tracking-tight text-[#f0f2f4] sm:text-3xl">
        Cali76 Compact Bass Presets
      </h1>
      <p class="mt-1 max-w-2xl text-sm text-[#9aa0a8]">
        {{ subtitle }}
      </p>
    </header>

    <main
      class="mx-auto grid max-w-6xl gap-8 px-4 py-6 sm:px-8 lg:grid-cols-[minmax(16rem,22rem)_1fr] lg:items-start"
    >
      <PresetLibrary
        class="lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)]"
        :presets="presets"
        :selected-id="selectedId"
        @select="selectPreset"
        @new="startNewPreset"
      />
      <Faceplate
        :working-set="workingSet"
        :unsaved="unsaved"
        @update:name="updateName"
        @update:knob="updateKnob"
      />
    </main>
  </div>
</template>
