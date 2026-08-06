<script setup lang="ts">
import { computed, ref } from 'vue'
import Faceplate from '@/components/Faceplate.vue'
import KnobWhyPanel from '@/components/KnobWhyPanel.vue'
import PresetLibrary from '@/components/PresetLibrary.vue'
import type { ClockPosition, KnobSettings, WorkingSet } from '@/domain/types'
import { knobWhysForPreset } from '@/workspace/factoryKnobWhys'
import { createPresetWorkspace } from '@/workspace/presetWorkspace'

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

const subtitle =
  'Browse Factory Presets, start a New Preset, and edit Clock Positions on the Faceplate.'
</script>

<template>
  <div class="min-h-screen">
    <header class="border-b border-white/10 px-4 py-5 sm:px-8">
      <h1 class="font-logo text-2xl font-black italic tracking-tight text-[#f0f2f4] sm:text-3xl">
        Cali76 Compact Bass Presets
      </h1>
      <p class="mt-1 max-w-2xl text-sm text-[#9aa0a8]">
        {{ subtitle }}
      </p>
    </header>

    <main
      class="mx-auto grid max-w-7xl gap-8 px-4 py-6 sm:px-8 lg:grid-cols-[minmax(14rem,20rem)_minmax(18rem,26rem)_minmax(16rem,22rem)] lg:items-start"
    >
      <PresetLibrary
        class="lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)]"
        :presets="presets"
        :selected-id="selectedId"
        @select="selectPreset"
        @new="startNewPreset"
      />
      <div class="flex flex-col items-center">
        <Faceplate
          :working-set="workingSet"
          :unsaved="unsaved"
          @update:name="updateName"
          @update:knob="updateKnob"
        />
      </div>
      <KnobWhyPanel
        class="lg:sticky lg:top-6"
        :whys="whys"
        :working-set="workingSet"
      />
    </main>
  </div>
</template>
