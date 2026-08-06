<script setup lang="ts">
import type { WorkingSet } from '@/domain/types'
import FaceplateKnob from './FaceplateKnob.vue'

defineProps<{
  workingSet: WorkingSet
}>()
</script>

<template>
  <section
    class="mx-auto w-full max-w-xl rounded-[1.25rem] border border-[#9a9080]/40 p-6 shadow-lg sm:p-8"
    :style="{
      background:
        'linear-gradient(165deg, #d8cbb4 0%, #c4b49a 40%, #b5a68c 100%)',
      boxShadow:
        'inset 0 1px 0 rgba(255,255,255,0.35), 0 12px 28px rgba(40,36,28,0.28)',
    }"
    aria-label="Cali76 Compact Bass Faceplate"
  >
    <header class="mb-8 text-center">
      <p
        class="font-display text-3xl font-bold tracking-[0.18em] text-[#2c2822] sm:text-4xl"
      >
        CALI76
      </p>
      <p class="mt-1 text-xs font-semibold tracking-[0.35em] text-[#5a5248]">
        COMPACT BASS
      </p>
      <p
        v-if="workingSet.name"
        class="mt-4 text-sm font-medium text-[#2c2822]"
      >
        {{ workingSet.name }}
      </p>
      <p
        v-else
        class="mt-4 text-sm italic text-[#6a6258]"
      >
        Untitled Working Set
      </p>
    </header>

    <div class="grid grid-cols-3 gap-6 sm:gap-8">
      <FaceplateKnob label="DRY" :value="workingSet.settings.dry" />
      <FaceplateKnob label="OUT" :value="workingSet.settings.out" />
      <FaceplateKnob label="IN" :value="workingSet.settings.inKnob" />
      <FaceplateKnob label="RATIO" :value="workingSet.settings.ratio" />
      <FaceplateKnob label="ATT/REL" :value="workingSet.settings.attRel" />
      <FaceplateKnob label="HPF" :value="workingSet.settings.hpf" />
    </div>
  </section>
</template>
