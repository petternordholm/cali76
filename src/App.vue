<script setup lang="ts">
import { ref } from 'vue'
import Faceplate from '@/components/Faceplate.vue'
import PresetLibrary from '@/components/PresetLibrary.vue'
import type { WorkingSet } from '@/domain/types'
import { createPresetWorkspace } from '@/workspace/presetWorkspace'

const workspace = createPresetWorkspace()
const presets = workspace.listPresets()
const selectedId = ref<string | null>(null)
const workingSet = ref<WorkingSet>(workspace.getWorkingSet())

function selectPreset(id: string) {
  workspace.loadPreset(id)
  selectedId.value = id
  workingSet.value = workspace.getWorkingSet()
}
</script>

<template>
  <div class="min-h-screen">
    <header class="border-b border-white/10 px-4 py-5 sm:px-8">
      <h1 class="font-logo text-2xl font-black italic tracking-tight text-[#f0f2f4] sm:text-3xl">
        Cali76 Compact Bass Presets
      </h1>
      <p class="mt-1 max-w-2xl text-sm text-[#9aa0a8]">
        Browse Factory Presets and view their Clock Positions on the Faceplate.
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
      />
      <Faceplate :working-set="workingSet" />
    </main>
  </div>
</template>
