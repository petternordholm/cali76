<script setup lang="ts">
import { computed } from 'vue'
import Faceplate from '@/components/Faceplate.vue'
import type {
  CatalogMetadata,
  ClockPosition,
  Cali76Preset,
  KnobSettings,
  WorkingSet,
} from '@/domain/types'
import {
  adjacentPresetId,
  selectedPresetIndex,
  showMobileSave,
} from '@/workspace/mobilePedalChrome'

const props = defineProps<{
  presets: Cali76Preset[]
  selectedId: string | null
  workingSet: WorkingSet
  catalogMetadata: CatalogMetadata
  unsaved: boolean
  canSave: boolean
}>()

const emit = defineEmits<{
  select: [id: string]
  new: []
  'update:name': [name: string]
  'update:knob': [knob: keyof KnobSettings, value: ClockPosition]
  'update:catalog-metadata': [metadata: CatalogMetadata]
  save: []
  'copy-text': []
  'copy-json': []
  'copy-share': []
}>()

const selectedIndex = computed(() => selectedPresetIndex(props.presets, props.selectedId))

const selectedPreset = computed(() =>
  selectedIndex.value >= 0 ? props.presets[selectedIndex.value] : null,
)

/** New Working Set (no library selection). */
const isNewWorkingSet = computed(() => props.selectedId === null)

const canStep = computed(() => props.presets.length > 0)

const saveVisible = computed(() =>
  showMobileSave({ selectedId: props.selectedId, unsaved: props.unsaved }),
)

function step(delta: number) {
  const nextId = adjacentPresetId(props.presets, props.selectedId, delta)
  if (nextId) emit('select', nextId)
}
</script>

<template>
  <div
    class="mx-auto flex min-h-[100dvh] w-full flex-col px-3 pb-[calc(12.5rem+env(safe-area-inset-bottom))] pt-2"
  >
    <div class="min-h-0 flex-1 overflow-y-auto">
      <Faceplate
        hero
        hide-editor-chrome
        hide-att-rel-hint
        :working-set="workingSet"
        :catalog-metadata="catalogMetadata"
        :unsaved="unsaved"
        :can-save="canSave"
        @update:name="emit('update:name', $event)"
        @update:knob="(k, v) => emit('update:knob', k, v)"
        @update:catalog-metadata="emit('update:catalog-metadata', $event)"
        @save="emit('save')"
      />
    </div>

    <nav
      class="fixed inset-x-0 bottom-0 z-40 mx-auto w-full px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
      aria-label="Preset carousel"
    >
      <div
        class="rounded-xl border border-white/15 bg-[#0a0a0a]/95 px-2 py-3 shadow-[0_8px_28px_rgba(0,0,0,0.55)] backdrop-blur-sm"
      >
        <div class="flex items-center gap-2">
          <button
            type="button"
            class="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-lg text-[#f0f2f4] transition active:bg-white/15 disabled:opacity-40"
            :disabled="!canStep"
            aria-label="Previous preset"
            @click="step(-1)"
          >
            ←
          </button>
          <div class="min-w-0 flex-1 text-center">
            <template v-if="isNewWorkingSet">
              <label class="sr-only" for="mobile-preset-name">Working Set name</label>
              <input
                id="mobile-preset-name"
                type="text"
                class="w-full rounded-md border border-white/15 bg-white/5 px-2 py-1.5 text-center text-base font-semibold text-[#f0f2f4] placeholder:text-[#7a8088] focus:border-[var(--cali-accent)] focus:outline-none"
                :value="workingSet.name"
                placeholder="Name this preset"
                @input="emit('update:name', ($event.target as HTMLInputElement).value)"
              />
              <p class="mt-0.5 text-[0.65rem] uppercase tracking-wider text-amber-200/90">
                Unsaved
              </p>
            </template>
            <template v-else>
              <p class="truncate text-base font-semibold text-[#f0f2f4]">
                {{ selectedPreset?.name ?? workingSet.name }}
              </p>
              <p class="mt-0.5 text-[0.65rem] uppercase tracking-wider text-[#7a8088]">
                {{ selectedPreset?.origin ?? 'working set' }}
                <span v-if="selectedIndex >= 0">
                  · {{ selectedIndex + 1 }}/{{ presets.length }}
                </span>
                <span v-if="unsaved"> · unsaved</span>
              </p>
            </template>
          </div>
          <button
            type="button"
            class="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-lg text-[#f0f2f4] transition active:bg-white/15 disabled:opacity-40"
            :disabled="!canStep"
            aria-label="Next preset"
            @click="step(1)"
          >
            →
          </button>
        </div>

        <div class="mt-3 flex items-center gap-2">
          <button
            type="button"
            class="flex-1 rounded-lg border border-white/20 bg-white/10 px-3 py-2.5 text-sm font-semibold text-[#f0f2f4] transition active:bg-white/15"
            @click="emit('new')"
          >
            New
          </button>
          <button
            v-if="saveVisible"
            type="button"
            :disabled="!canSave"
            class="flex-1 rounded-lg border px-3 py-2.5 text-sm font-semibold transition"
            :class="
              canSave
                ? 'border-[var(--cali-accent)] bg-[var(--cali-accent)]/20 text-[var(--cali-accent)] active:bg-[var(--cali-accent)]/30'
                : 'cursor-not-allowed border-white/10 bg-white/5 text-[#4a4e54]'
            "
            @click="emit('save')"
          >
            Save
          </button>
        </div>
        <div class="mt-2 grid grid-cols-3 gap-2">
          <button
            type="button"
            class="rounded-lg border border-white/15 bg-white/5 px-2 py-2 text-xs font-semibold text-[#c8ccd2] transition active:bg-white/10"
            @click="emit('copy-text')"
          >
            Copy text
          </button>
          <button
            type="button"
            class="rounded-lg border border-white/15 bg-white/5 px-2 py-2 text-xs font-semibold text-[#c8ccd2] transition active:bg-white/10"
            @click="emit('copy-json')"
          >
            Copy JSON
          </button>
          <button
            type="button"
            class="rounded-lg border border-white/15 bg-white/5 px-2 py-2 text-xs font-semibold text-[#c8ccd2] transition active:bg-white/10"
            @click="emit('copy-share')"
          >
            Copy link
          </button>
        </div>
      </div>
    </nav>
  </div>
</template>
