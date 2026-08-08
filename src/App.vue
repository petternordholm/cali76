<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import Faceplate from '@/components/Faceplate.vue'
import KnobWhyPanel from '@/components/KnobWhyPanel.vue'
import MobilePedalChrome from '@/components/MobilePedalChrome.vue'
import PresetLibrary from '@/components/PresetLibrary.vue'
import type { CatalogMetadata, ClockPosition, KnobSettings, WorkingSet } from '@/domain/types'
import { knobWhysForPreset } from '@/workspace/factoryKnobWhys'
import { createPresetWorkspace } from '@/workspace/presetWorkspace'
import { localStoragePort } from '@/workspace/persistencePort'

const NARROW_QUERY = '(max-width: 1023px)'

const workspace = createPresetWorkspace(localStoragePort())
const presets = ref(workspace.listPresets())
const selectedId = ref<string | null>(null)
const workingSet = ref<WorkingSet>(workspace.getWorkingSet())
const catalogMetadata = ref<CatalogMetadata>(workspace.getCatalogMetadata())
const unsaved = ref(workspace.isUnsaved())
const canSave = ref(workspace.canSave())
const isNarrowViewport = ref(
  typeof window !== 'undefined' ? window.matchMedia(NARROW_QUERY).matches : false,
)
const copyFeedback = ref<string | null>(null)
let copyFeedbackTimer: ReturnType<typeof setTimeout> | null = null

function showCopyFeedback(message: string) {
  copyFeedback.value = message
  if (copyFeedbackTimer) clearTimeout(copyFeedbackTimer)
  copyFeedbackTimer = setTimeout(() => {
    copyFeedback.value = null
    copyFeedbackTimer = null
  }, 2000)
}

function syncFromWorkspace() {
  presets.value = workspace.listPresets()
  workingSet.value = workspace.getWorkingSet()
  catalogMetadata.value = workspace.getCatalogMetadata()
  unsaved.value = workspace.isUnsaved()
  canSave.value = workspace.canSave()
}

function selectPreset(id: string) {
  workspace.loadPreset(id)
  selectedId.value = id
  syncFromWorkspace()
}

function ensurePresetSelected() {
  if (selectedId.value) return
  const first = presets.value[0]
  if (first) selectPreset(first.id)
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

function updateCatalogMetadata(metadata: CatalogMetadata) {
  workspace.setCatalogMetadata(metadata)
  syncFromWorkspace()
}

function savePreset() {
  const savedId = workspace.saveWorkingSet()
  selectedId.value = savedId
  syncFromWorkspace()
}

function duplicatePreset(id: string) {
  selectedId.value = workspace.duplicatePreset(id)
  syncFromWorkspace()
}

function deletePreset(id: string) {
  workspace.deletePreset(id)
  if (selectedId.value === id) {
    selectedId.value = null
  }
  syncFromWorkspace()
}

async function copyToClipboard(text: string, successMessage: string) {
  try {
    await navigator.clipboard.writeText(text)
    showCopyFeedback(successMessage)
  } catch {
    showCopyFeedback("Couldn't copy — try again")
  }
}

async function copyText() {
  await copyToClipboard(workspace.copyAsText(), 'Copied text')
}

async function copyJson() {
  await copyToClipboard(workspace.copyAsJson(), 'Copied JSON')
}

async function copyShareLink() {
  const url = `${window.location.origin}${window.location.pathname}#${workspace.encodeSharePayload()}`
  await copyToClipboard(url, 'Copied link')
}

function tryLoadShareFromLocation(): boolean {
  const hash = window.location.hash.replace(/^#/, '')
  if (!hash) return false
  if (!workspace.loadSharePayload(hash)) return false
  selectedId.value = null
  syncFromWorkspace()
  return true
}

function onHashChange() {
  tryLoadShareFromLocation()
}

const whys = computed(() => knobWhysForPreset(selectedId.value))

const subtitle =
  'Browse Factory Presets, start a New Preset, edit Clock Positions, and save User Presets.'

const faceplateBind = computed(() => ({
  workingSet: workingSet.value,
  catalogMetadata: catalogMetadata.value,
  unsaved: unsaved.value,
  canSave: canSave.value,
}))

let narrowMedia: MediaQueryList | null = null

function onNarrowChange(event: MediaQueryListEvent) {
  isNarrowViewport.value = event.matches
  // Don't clobber an unsaved Working Set (New or share URL) by auto-selecting a preset.
  if (event.matches && !unsaved.value) ensurePresetSelected()
}

onMounted(() => {
  const fromShare = tryLoadShareFromLocation()
  narrowMedia = window.matchMedia(NARROW_QUERY)
  isNarrowViewport.value = narrowMedia.matches
  if (narrowMedia.matches && !fromShare) ensurePresetSelected()
  narrowMedia.addEventListener('change', onNarrowChange)
  window.addEventListener('hashchange', onHashChange)
})

onUnmounted(() => {
  narrowMedia?.removeEventListener('change', onNarrowChange)
  window.removeEventListener('hashchange', onHashChange)
  if (copyFeedbackTimer) clearTimeout(copyFeedbackTimer)
})
</script>

<template>
  <!-- Mobile: pedal-first chrome (Faceplate hero + arrow carousel). -->
  <div v-if="isNarrowViewport">
    <MobilePedalChrome
      :presets="presets"
      :selected-id="selectedId"
      v-bind="faceplateBind"
      @select="selectPreset"
      @new="startNewPreset"
      @update:name="updateName"
      @update:knob="updateKnob"
      @update:catalog-metadata="updateCatalogMetadata"
      @save="savePreset"
      @copy-text="copyText"
      @copy-json="copyJson"
      @copy-share="copyShareLink"
    />
  </div>

  <!-- Desktop: library + Faceplate + Why. -->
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
      class="mx-auto grid max-w-7xl gap-8 px-4 py-6 sm:px-8 lg:grid-cols-[minmax(14rem,20rem)_minmax(18rem,26rem)_minmax(16rem,22rem)] lg:items-start"
    >
      <PresetLibrary
        class="lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)]"
        :presets="presets"
        :selected-id="selectedId"
        @select="selectPreset"
        @new="startNewPreset"
        @duplicate="duplicatePreset"
        @delete="deletePreset"
      />
      <div class="flex flex-col items-center">
        <Faceplate
          v-bind="faceplateBind"
          @update:name="updateName"
          @update:knob="updateKnob"
          @update:catalog-metadata="updateCatalogMetadata"
          @save="savePreset"
          @copy-text="copyText"
          @copy-json="copyJson"
          @copy-share="copyShareLink"
        />
      </div>
      <KnobWhyPanel class="lg:sticky lg:top-6" :whys="whys" :working-set="workingSet" />
    </main>
  </div>

  <p
    v-if="copyFeedback"
    role="status"
    aria-live="polite"
    class="pointer-events-none fixed left-1/2 top-[max(1rem,env(safe-area-inset-top))] z-50 -translate-x-1/2 rounded-md border border-white/20 bg-[#0a0a0a]/95 px-3 py-2 text-sm font-semibold text-[#f0f2f4] shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-sm"
  >
    {{ copyFeedback }}
  </p>
</template>
