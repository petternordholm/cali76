<script setup lang="ts">
import type {
  BassType,
  CatalogMetadata,
  ClockPosition,
  KnobSettings,
  PresetCategory,
  WorkingSet,
} from '@/domain/types'
import { BASS_TYPES, PRESET_CATEGORIES } from '@/domain/types'
import FaceplateKnob from './FaceplateKnob.vue'

withDefaults(
  defineProps<{
    workingSet: WorkingSet
    catalogMetadata: CatalogMetadata
    unsaved: boolean
    canSave: boolean
    /** Hide name/save/metadata chrome — pedal-only (mobile focus). */
    hideEditorChrome?: boolean
    /** Drop the ATT/REL footnote under the chassis. */
    hideAttRelHint?: boolean
    /** Stretch the chassis toward full width (mobile hero). */
    hero?: boolean
  }>(),
  {
    hideEditorChrome: false,
    hideAttRelHint: false,
    hero: false,
  },
)

const emit = defineEmits<{
  'update:name': [name: string]
  'update:knob': [knob: keyof KnobSettings, value: ClockPosition]
  'update:catalog-metadata': [metadata: CatalogMetadata]
  save: []
  'copy-text': []
  'copy-json': []
  'copy-share': []
}>()

function emitMetadata(
  current: CatalogMetadata,
  patch: {
    category?: PresetCategory | ''
    bassType?: BassType | ''
    description?: string
    eqTips?: string
  },
) {
  const next: CatalogMetadata = { ...current }
  if ('category' in patch) {
    if (patch.category) next.category = patch.category
    else delete next.category
  }
  if ('bassType' in patch) {
    if (patch.bassType) next.bassType = patch.bassType
    else delete next.bassType
  }
  if ('description' in patch) {
    if (patch.description) next.description = patch.description
    else delete next.description
  }
  if ('eqTips' in patch) {
    if (patch.eqTips) next.eqTips = patch.eqTips
    else delete next.eqTips
  }
  emit('update:catalog-metadata', next)
}

const meterMarks = [
  { label: '28', on: false },
  { label: '', on: false },
  { label: '', on: false },
  { label: '17', on: false },
  { label: '', on: false },
  { label: '', on: false },
  { label: '8', on: false },
  { label: '', on: false },
  { label: '', on: false },
  { label: '1', on: false },
] as const
</script>

<template>
  <div
    class="mx-auto flex w-full flex-col items-center gap-4"
    :class="hero ? 'max-w-none' : 'max-w-[24rem] sm:max-w-[26rem]'"
  >
    <div v-if="!hideEditorChrome" class="flex w-full flex-col items-stretch gap-2">
      <div class="flex items-center gap-2">
        <label class="sr-only" for="working-set-name">Working Set name</label>
        <input
          id="working-set-name"
          type="text"
          class="min-w-0 flex-1 rounded-md border border-white/15 bg-white/5 px-3 py-2 text-sm text-[#e8eaee] placeholder:text-[#7a8088] focus:border-[var(--cali-accent)] focus:outline-none"
          :value="workingSet.name"
          placeholder="Untitled Working Set"
          @input="emit('update:name', ($event.target as HTMLInputElement).value)"
        />
        <span
          v-if="unsaved"
          class="shrink-0 rounded border border-amber-500/40 bg-amber-500/15 px-2 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-amber-200"
        >
          Unsaved
        </span>
      </div>
      <button
        id="faceplate-save"
        type="button"
        :disabled="!canSave"
        class="w-full rounded-md border px-3 py-1.5 text-sm font-semibold transition"
        :class="
          canSave
            ? 'border-[var(--cali-accent)] bg-[var(--cali-accent)]/20 text-[var(--cali-accent)] hover:bg-[var(--cali-accent)]/30'
            : 'cursor-not-allowed border-white/10 bg-white/5 text-[#4a4e54]'
        "
        @click="emit('save')"
      >
        Save Preset
      </button>
      <div class="grid grid-cols-3 gap-2">
        <button
          type="button"
          class="rounded-md border border-white/15 bg-white/5 px-2 py-1.5 text-xs font-semibold text-[#c8ccd2] transition hover:bg-white/10"
          @click="emit('copy-text')"
        >
          Copy text
        </button>
        <button
          type="button"
          class="rounded-md border border-white/15 bg-white/5 px-2 py-1.5 text-xs font-semibold text-[#c8ccd2] transition hover:bg-white/10"
          @click="emit('copy-json')"
        >
          Copy JSON
        </button>
        <button
          type="button"
          class="rounded-md border border-white/15 bg-white/5 px-2 py-1.5 text-xs font-semibold text-[#c8ccd2] transition hover:bg-white/10"
          @click="emit('copy-share')"
        >
          Copy link
        </button>
      </div>
      <details class="rounded-md border border-white/10 bg-white/5 px-3 py-2">
        <summary
          class="cursor-pointer text-xs font-semibold uppercase tracking-wider text-[#9aa0a8]"
        >
          Catalog metadata (optional)
        </summary>
        <div class="mt-3 grid gap-2 sm:grid-cols-2">
          <label class="flex flex-col gap-1 text-xs text-[#9aa0a8]">
            Category
            <select
              class="rounded-md border border-white/15 bg-black/30 px-2 py-1.5 text-sm text-[#e8eaee]"
              :value="catalogMetadata.category ?? ''"
              @change="
                emitMetadata(catalogMetadata, {
                  category: ($event.target as HTMLSelectElement).value as PresetCategory | '',
                })
              "
            >
              <option value="">None</option>
              <option v-for="category in PRESET_CATEGORIES" :key="category" :value="category">
                {{ category }}
              </option>
            </select>
          </label>
          <label class="flex flex-col gap-1 text-xs text-[#9aa0a8]">
            Bass type
            <select
              class="rounded-md border border-white/15 bg-black/30 px-2 py-1.5 text-sm text-[#e8eaee]"
              :value="catalogMetadata.bassType ?? ''"
              @change="
                emitMetadata(catalogMetadata, {
                  bassType: ($event.target as HTMLSelectElement).value as BassType | '',
                })
              "
            >
              <option value="">None</option>
              <option v-for="bassType in BASS_TYPES" :key="bassType" :value="bassType">
                {{ bassType }}
              </option>
            </select>
          </label>
          <label class="flex flex-col gap-1 text-xs text-[#9aa0a8] sm:col-span-2">
            Description
            <textarea
              rows="2"
              class="rounded-md border border-white/15 bg-black/30 px-2 py-1.5 text-sm text-[#e8eaee]"
              :value="catalogMetadata.description ?? ''"
              @input="
                emitMetadata(catalogMetadata, {
                  description: ($event.target as HTMLTextAreaElement).value,
                })
              "
            />
          </label>
          <label class="flex flex-col gap-1 text-xs text-[#9aa0a8] sm:col-span-2">
            EQ tips
            <textarea
              rows="2"
              class="rounded-md border border-white/15 bg-black/30 px-2 py-1.5 text-sm text-[#e8eaee]"
              :value="catalogMetadata.eqTips ?? ''"
              @input="
                emitMetadata(catalogMetadata, {
                  eqTips: ($event.target as HTMLTextAreaElement).value,
                })
              "
            />
          </label>
        </div>
      </details>
    </div>

    <section
      class="pedal-chassis relative w-full overflow-hidden rounded-[1.35rem] px-3 pb-7 pt-3 sm:px-4"
      :class="hero ? 'rounded-[1.1rem] px-2.5 pb-5 pt-2.5' : ''"
      aria-label="Cali76 Compact Bass Faceplate"
    >
      <!-- Jack / power legend (decorative) -->
      <div
        class="mb-2 flex items-center justify-between px-1 text-[0.55rem] font-bold tracking-[0.18em] text-[#1a1c1e]/80"
      >
        <span>AMP</span>
        <span class="flex items-center gap-1 tracking-[0.12em]">
          9VDC
          <span
            class="inline-flex h-3 w-3 items-center justify-center rounded-full border border-[#1a1c1e]/70 text-[0.45rem] leading-none"
            aria-hidden="true"
            >−</span
          >
        </span>
        <span>INSTR</span>
      </div>

      <!-- Black control panel -->
      <div
        class="rounded-md border border-[#c8ccd2]/55 bg-[#050505] px-1.5 pb-5 pt-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] sm:px-2 sm:pb-6 sm:pt-5"
      >
        <div class="grid grid-cols-3 gap-x-0.5 gap-y-5 sm:gap-y-6">
          <FaceplateKnob
            label="DRY"
            :value="workingSet.settings.dry"
            @update:value="emit('update:knob', 'dry', $event)"
          />
          <FaceplateKnob
            label="OUT"
            :value="workingSet.settings.out"
            @update:value="emit('update:knob', 'out', $event)"
          />
          <FaceplateKnob
            label="IN"
            :value="workingSet.settings.inKnob"
            @update:value="emit('update:knob', 'inKnob', $event)"
          />
          <FaceplateKnob
            label="RATIO"
            :value="workingSet.settings.ratio"
            @update:value="emit('update:knob', 'ratio', $event)"
          />
          <FaceplateKnob
            label="ATT/REL"
            :value="workingSet.settings.attRel"
            show-att-rel-hints
            @update:value="emit('update:knob', 'attRel', $event)"
          />
          <FaceplateKnob
            label="HPF"
            :value="workingSet.settings.hpf"
            @update:value="emit('update:knob', 'hpf', $event)"
          />
        </div>

        <div class="mt-6 text-center">
          <p
            class="font-logo text-[2rem] italic leading-none tracking-tight text-white sm:text-[2.35rem]"
            style="font-style: italic; font-weight: 900"
          >
            Cali76
          </p>
          <div
            class="mx-auto mt-2 inline-flex items-center rounded-full border border-white/90 px-3 py-0.5"
          >
            <span class="text-[0.55rem] font-bold tracking-[0.22em] text-white sm:text-[0.6rem]">
              BASS COMPRESSOR
            </span>
          </div>
        </div>
      </div>

      <!-- Gain-reduction meter (decorative; no DSP in v1) -->
      <div class="mt-5 px-1" aria-hidden="true">
        <div class="flex items-end justify-between gap-1">
          <div
            v-for="(led, index) in meterMarks"
            :key="index"
            class="flex flex-1 flex-col items-center gap-1"
          >
            <span
              class="block aspect-square w-full max-w-[0.85rem] rounded-full border border-[#6a5008]/40"
              :style="{
                background: led.on
                  ? 'radial-gradient(circle at 35% 30%, #f0d060, #b8860b)'
                  : 'radial-gradient(circle at 35% 30%, #6a6248, #3a3828)',
                boxShadow: led.on
                  ? '0 0 6px rgba(212,160,23,0.65)'
                  : 'inset 0 1px 2px rgba(0,0,0,0.35)',
              }"
            />
            <span class="h-3 text-[0.5rem] font-semibold text-[#2a2c30]/80">{{ led.label }}</span>
          </div>
        </div>
      </div>

      <!-- Jewel light -->
      <div class="mt-3 flex justify-center" aria-hidden="true">
        <div
          class="h-7 w-7 rounded-full border border-[#4a1018]"
          :style="{
            background: 'radial-gradient(circle at 35% 30%, #ff6a6a 0%, #c8102e 45%, #5a0810 100%)',
            boxShadow:
              'inset 0 0 0 2px rgba(255,255,255,0.12), 0 0 10px rgba(200,16,46,0.45), 0 2px 4px rgba(0,0,0,0.4)',
          }"
        />
      </div>

      <!-- Origin Effects badge -->
      <div class="mt-4 flex justify-center">
        <div class="rounded-full border border-[#2a2c30]/75 px-3 py-0.5">
          <span class="text-[0.55rem] font-bold tracking-[0.2em] text-[#1a1c1e]/85">
            ORIGIN EFFECTS
          </span>
        </div>
      </div>

      <!-- Decorative footswitch (non-interactive; no bypass in v1) -->
      <div class="mt-5 flex items-center justify-center gap-6" aria-hidden="true">
        <span class="text-[0.55rem] font-bold tracking-[0.18em] text-[#1a1c1e]/70"> SER </span>
        <div
          class="relative flex h-14 w-14 items-center justify-center rounded-full"
          :style="{
            background: 'radial-gradient(circle at 40% 35%, #d8dce0, #8e949c 55%, #5a6068)',
            boxShadow: '0 3px 6px rgba(0,0,0,0.35), inset 0 1px 1px rgba(255,255,255,0.5)',
          }"
        >
          <div
            class="absolute inset-0 rounded-full border-[3px] border-[#6a7078]"
            style="
              clip-path: polygon(
                30% 2%,
                70% 2%,
                98% 30%,
                98% 70%,
                70% 98%,
                30% 98%,
                2% 70%,
                2% 30%
              );
            "
          />
          <div
            class="h-8 w-8 rounded-full"
            :style="{
              background: 'radial-gradient(circle at 40% 35%, #9aa0a8, #4a4e54)',
              boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.45)',
            }"
          />
        </div>
        <span class="text-[0.55rem] font-bold tracking-[0.18em] text-[#1a1c1e]/70"> 0001 </span>
      </div>
    </section>

    <p v-if="!hideAttRelHint" class="max-w-sm text-center text-xs leading-relaxed text-[#9aa0a8]">
      <span class="font-semibold text-[#c8ccd2]">ATT/REL:</span>
      CCW (7:00–11:59) fast attack / slow release; 12:00 balanced; CW (12:01–5:00) slow attack /
      fast release.
    </p>
  </div>
</template>

<style scoped>
.pedal-chassis {
  background:
    repeating-linear-gradient(
      90deg,
      rgba(255, 255, 255, 0.03) 0px,
      rgba(255, 255, 255, 0.03) 1px,
      transparent 1px,
      transparent 3px
    ),
    linear-gradient(180deg, #dfe3e8 0%, #c4c8ce 18%, #aeb4bc 48%, #9aa0a8 72%, #8a9098 100%);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.55),
    inset 0 -2px 4px rgba(0, 0, 0, 0.18),
    0 18px 40px rgba(0, 0, 0, 0.45),
    0 2px 0 rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(90, 96, 104, 0.55);
}

.pedal-chassis::before {
  content: '';
  pointer-events: none;
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: linear-gradient(
    105deg,
    transparent 40%,
    rgba(255, 255, 255, 0.12) 48%,
    transparent 56%
  );
  opacity: 0.45;
}
</style>
