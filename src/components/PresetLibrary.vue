<script setup lang="ts">
import type { Cali76Preset } from '@/domain/types'

defineProps<{
  presets: Cali76Preset[]
  selectedId: string | null
}>()

const emit = defineEmits<{
  select: [id: string]
}>()
</script>

<template>
  <section aria-label="Preset library" class="flex h-full flex-col">
    <header class="mb-4">
      <h2 class="text-lg font-semibold tracking-wide text-[#1a1c1e]">
        Preset Library
      </h2>
      <p class="mt-1 text-sm text-[#4a4e54]">
        Factory Presets are read-only starting points.
      </p>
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
              ? 'border-[var(--cali-accent)] bg-white/70 shadow-sm'
              : 'border-transparent bg-white/35 hover:bg-white/55'
          "
          @click="emit('select', preset.id)"
        >
          <div class="flex items-start justify-between gap-2">
            <span class="font-medium text-[#1a1c1e]">{{ preset.name }}</span>
            <span
              v-if="preset.origin === 'factory'"
              class="shrink-0 text-[0.65rem] font-semibold uppercase tracking-wider text-[#5a6a60]"
            >
              Factory
            </span>
          </div>
          <p
            v-if="preset.description"
            class="mt-1 line-clamp-2 text-sm text-[#4a4e54]"
          >
            {{ preset.description }}
          </p>
          <p
            v-if="preset.category || preset.bassType"
            class="mt-2 text-xs text-[#6a7068]"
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
