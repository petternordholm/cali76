<script setup lang="ts">
import { computed } from 'vue'
import { clockPositionToDegrees } from '@/domain/clockPosition'
import type { ClockPosition } from '@/domain/types'

const props = defineProps<{
  label: string
  value: ClockPosition
}>()

const rotation = computed(() => clockPositionToDegrees(props.value))
</script>

<template>
  <div class="flex flex-col items-center gap-2">
    <div
      class="relative h-16 w-16 rounded-full shadow-inner"
      :style="{
        background:
          'radial-gradient(circle at 35% 30%, #f0ebe3 0%, #b8b0a4 45%, #6e6860 100%)',
        boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.45), inset 0 -3px 6px rgba(0,0,0,0.35), 0 2px 4px rgba(0,0,0,0.25)',
      }"
      role="img"
      :aria-label="`${label} at ${value}`"
    >
      <div
        class="absolute bottom-1/2 left-1/2 h-[42%] w-[3px] origin-bottom rounded-full bg-[#1a1c1e]"
        :style="{ transform: `translateX(-50%) rotate(${rotation}deg)` }"
      />
      <div
        class="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2a2c30]"
      />
    </div>
    <div class="text-center">
      <div class="text-[0.65rem] font-semibold tracking-[0.12em] text-[#3a342c]">
        {{ label }}
      </div>
      <div class="font-mono text-xs text-[#5a5248]">{{ value }}</div>
    </div>
  </div>
</template>
