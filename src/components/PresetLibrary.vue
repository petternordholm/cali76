<script setup lang="ts">
import type { Cali76Preset } from '@/domain/types'

defineProps<{
  presets: Cali76Preset[]
  selectedId: string | null
}>()

const emit = defineEmits<{
  select: [id: string]
  new: []
  duplicate: [id: string]
  delete: [id: string]
}>()
</script>

<template>
  <section aria-label="Preset library" class="flex h-full flex-col">
    <header class="mb-4 flex items-start justify-between gap-3">
      <div>
        <h2 class="text-lg font-semibold tracking-wide text-[#f0f2f4]">Preset Library</h2>
        <p class="mt-1 text-sm text-[#9aa0a8]">Factory Presets are read-only starting points.</p>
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
            <div class="flex shrink-0 items-center gap-1.5">
              <span
                v-if="preset.origin === 'factory'"
                class="text-[0.65rem] font-semibold uppercase tracking-wider text-[#9aa0a8]"
              >
                Factory
              </span>
              <!-- Duplicate button (all presets) -->
              <button
                :id="`duplicate-${preset.id}`"
                type="button"
                class="rounded p-0.5 text-[#6a7088] transition hover:text-[#c8ccd2]"
                :title="`Duplicate ${preset.name}`"
                @click.stop="emit('duplicate', preset.id)"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  class="h-3.5 w-3.5"
                >
                  <path
                    d="M2 4.5A2.5 2.5 0 0 1 4.5 2h5.25a.75.75 0 0 1 0 1.5H4.5A1 1 0 0 0 3.5 4.5v6.75a.75.75 0 0 1-1.5 0V4.5Z"
                  />
                  <path
                    d="M6.5 5A1.5 1.5 0 0 0 5 6.5v6A1.5 1.5 0 0 0 6.5 14h6A1.5 1.5 0 0 0 14 12.5v-6A1.5 1.5 0 0 0 12.5 5h-6Z"
                  />
                </svg>
              </button>
              <!-- Delete button (user presets only) -->
              <button
                v-if="preset.origin === 'user'"
                :id="`delete-${preset.id}`"
                type="button"
                class="rounded p-0.5 text-[#6a7088] transition hover:text-red-400"
                :title="`Delete ${preset.name}`"
                @click.stop="emit('delete', preset.id)"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  class="h-3.5 w-3.5"
                >
                  <path
                    fill-rule="evenodd"
                    d="M5 3.25V4H2.75a.75.75 0 0 0 0 1.5h.3l.815 8.15A1.5 1.5 0 0 0 5.357 15h5.285a1.5 1.5 0 0 0 1.493-1.35l.815-8.15h.3a.75.75 0 0 0 0-1.5H11v-.75A2.25 2.25 0 0 0 8.75 1h-1.5A2.25 2.25 0 0 0 5 3.25Zm2.25-.75a.75.75 0 0 0-.75.75V4h3v-.75a.75.75 0 0 0-.75-.75h-1.5ZM6.05 6a.75.75 0 0 1 .787.713l.275 5.5a.75.75 0 0 1-1.498.075l-.275-5.5A.75.75 0 0 1 6.05 6Zm3.9 0a.75.75 0 0 1 .712.787l-.275 5.5a.75.75 0 0 1-1.498-.075l.275-5.5A.75.75 0 0 1 9.95 6Z"
                    clip-rule="evenodd"
                  />
                </svg>
              </button>
            </div>
          </div>
          <p v-if="preset.description" class="mt-1 line-clamp-2 text-sm text-[#9aa0a8]">
            {{ preset.description }}
          </p>
          <p v-if="preset.category || preset.bassType" class="mt-2 text-xs text-[#7a8088]">
            <span v-if="preset.category">{{ preset.category }}</span>
            <span v-if="preset.category && preset.bassType"> · </span>
            <span v-if="preset.bassType">{{ preset.bassType }}</span>
          </p>
        </button>
      </li>
    </ul>
  </section>
</template>
