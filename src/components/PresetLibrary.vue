<script setup lang="ts">
import type { Cali76Preset } from '@/domain/types'

defineProps<{
  presets: Cali76Preset[]
  selectedId: string | null
}>()

const emit = defineEmits<{
  select: [id: string]
  new: []
}>()
</script>

<template>
  <section aria-label="Preset library" class="flex h-full flex-col">
    <header class="mb-4 flex items-start justify-between gap-3">
      <div>
        <h2 class="text-lg font-semibold tracking-wide text-[#f0f2f4]">
          Preset Library
        </h2>
        <p class="mt-1 text-sm text-[#9aa0a8]">
          Factory Presets are read-only starting points.
        </p>
      </div>
      <button
        type="button"
        class="shrink-0 rounded-md border border-white/20 bg-white/10 px-3 py-1.5 text-sm font-medium text-[#f0f2f4] transition hover:bg-white/15"
        @click="emit('new')"
      >
        New
      </button>
    </header>

    <ul class="flex flex-1 flex-col gap-2 overflow-auto" role="listbox">
      <li
        v-for="preset in presets"
        :key="preset.id"
        role="option"
        :aria-selected="preset.id === selectedId"
      >
        <button
          type="button"
          class="w-full rounded-lg border px-3 py-3 text-left transition"
          :class="
            preset.id === selectedId
              ? 'border-[var(--cali-accent)] bg-white/10 shadow-sm'
              : 'border-transparent bg-white/5 hover:bg-white/10'
          "
          @click="emit('select', preset.id)"
        >
          <div class="flex items-start justify-between gap-2">
            <span class="font-medium text-[#f0f2f4]">{{ preset.name }}</span>
            <span
              v-if="preset.origin === 'factory'"
              class="shrink-0 text-[0.65rem] font-semibold uppercase tracking-wider text-[#9aa0a8]"
            >
              Factory
            </span>
          </div>
          <p
            v-if="preset.description"
            class="mt-1 line-clamp-2 text-sm text-[#9aa0a8]"
          >
            {{ preset.description }}
          </p>
          <p
            v-if="preset.category || preset.bassType"
            class="mt-2 text-xs text-[#7a8088]"
          >
            <span v-if="preset.category">{{ preset.category }}</span>
            <span v-if="preset.category && preset.bassType"> · </span>
            <span v-if="preset.bassType">{{ preset.bassType }}</span>
          </p>
        </button>
      </li>
    </ul>
  </section>
</template>
