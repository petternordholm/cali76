<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  CLOCK_MAX,
  CLOCK_MAX_DEGREES,
  CLOCK_MIN,
  CLOCK_MIN_DEGREES,
  clockPositionToKnobDegrees,
  degreesToClockPosition,
  nudgeClockPosition,
} from '@/domain/clockPosition'
import type { ClockPosition } from '@/domain/types'

const props = defineProps<{
  label: string
  value: ClockPosition
  showAttRelHints?: boolean
}>()

const emit = defineEmits<{
  'update:value': [value: ClockPosition]
}>()

const knobEl = ref<HTMLElement | null>(null)
const hovering = ref(false)
const dragging = ref(false)
const showOverlay = computed(() => hovering.value || dragging.value)
const rotation = computed(() => clockPositionToKnobDegrees(props.value))

const DRAG_PX_PER_STEP = 8
let lastPointerY = 0
let dragAccumPx = 0
let dragMoved = false

function pointerAngleDegrees(event: PointerEvent): number {
  const el = knobEl.value
  if (!el) return 0
  const rect = el.getBoundingClientRect()
  const dx = event.clientX - (rect.left + rect.width / 2)
  const dy = event.clientY - (rect.top + rect.height / 2)
  return (Math.atan2(dx, -dy) * 180) / Math.PI
}

function onPointerDown(event: PointerEvent) {
  if (event.button !== 0) return
  event.preventDefault()
  dragging.value = true
  dragMoved = false
  dragAccumPx = 0
  lastPointerY = event.clientY
  knobEl.value?.setPointerCapture(event.pointerId)
}

function onPointerMove(event: PointerEvent) {
  if (!dragging.value) return
  const deltaY = lastPointerY - event.clientY
  lastPointerY = event.clientY
  dragAccumPx += deltaY
  if (Math.abs(dragAccumPx) >= 3) dragMoved = true

  let next = props.value
  while (dragAccumPx >= DRAG_PX_PER_STEP) {
    next = nudgeClockPosition(next, 1)
    dragAccumPx -= DRAG_PX_PER_STEP
  }
  while (dragAccumPx <= -DRAG_PX_PER_STEP) {
    next = nudgeClockPosition(next, -1)
    dragAccumPx += DRAG_PX_PER_STEP
  }
  if (next !== props.value) {
    emit('update:value', next)
  }
}

function onPointerUp(event: PointerEvent) {
  if (!dragging.value) return
  if (!dragMoved) {
    emit('update:value', degreesToClockPosition(pointerAngleDegrees(event)))
  }
  dragging.value = false
  dragAccumPx = 0
}

function onWheel(event: WheelEvent) {
  event.preventDefault()
  const steps = event.deltaY < 0 ? 1 : -1
  emit('update:value', nudgeClockPosition(props.value, steps))
}
</script>

<template>
  <div class="flex w-full flex-col items-center">
    <div
      ref="knobEl"
      class="pedal-knob relative aspect-square w-full cursor-ns-resize touch-none rounded-full select-none"
      role="slider"
      tabindex="0"
      :aria-label="`${label}; range ${CLOCK_MIN} (min) to ${CLOCK_MAX} (max)`"
      :aria-valuetext="value"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerUp"
      @pointerenter="hovering = true"
      @pointerleave="hovering = false"
      @wheel="onWheel"
    >
      <!-- Travel stops: min at 7:00, max at 5:00 -->
      <div
        class="pointer-events-none absolute inset-[-8%] z-0"
        aria-hidden="true"
      >
        <div
          class="absolute bottom-1/2 left-1/2 h-[50%] w-0 origin-bottom"
          :style="{ transform: `translateX(-50%) rotate(${CLOCK_MIN_DEGREES}deg)` }"
        >
          <span
            class="absolute left-1/2 top-0 h-[3px] w-[3px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
            title="Min 7:00"
          />
        </div>
        <div
          class="absolute bottom-1/2 left-1/2 h-[50%] w-0 origin-bottom"
          :style="{ transform: `translateX(-50%) rotate(${CLOCK_MAX_DEGREES}deg)` }"
        >
          <span
            class="absolute left-1/2 top-0 h-[3px] w-[3px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
            title="Max 5:00"
          />
        </div>
      </div>

      <div
        class="absolute inset-[4%] z-[1] overflow-hidden rounded-full"
        :style="{
          background:
            'conic-gradient(from 0deg, #9ea4ac, #e8ecf0, #7a8088, #d0d4d8, #5e646c, #c8ccd0, #9ea4ac)',
          boxShadow:
            'inset 0 1px 1px rgba(255,255,255,0.55), inset 0 -2px 3px rgba(0,0,0,0.45), 0 2px 4px rgba(0,0,0,0.55)',
        }"
      >
        <div
          class="absolute inset-[8%] rounded-full"
          :style="{
            background:
              'radial-gradient(circle at 32% 28%, #f4f6f8 0%, #b8bec6 42%, #6a7078 100%)',
          }"
        />
        <!-- Indicator: black line ~25% of diameter, flush with outer rim -->
        <div
          class="knob-indicator absolute inset-0 z-10"
          :class="{ 'knob-indicator--live': dragging }"
          :style="{ transform: `rotate(${rotation}deg)` }"
        >
          <div
            class="absolute left-1/2 top-0 h-[25%] w-[3px] -translate-x-1/2 bg-[#0a0a0a]"
          />
        </div>
      </div>

      <div
        v-if="showOverlay"
        class="pointer-events-none absolute -top-7 left-1/2 z-20 -translate-x-1/2 rounded bg-black/85 px-1.5 py-0.5 font-mono text-[0.65rem] tabular-nums text-white shadow-md"
        aria-hidden="true"
      >
        {{ value }}
      </div>
    </div>

    <div class="mt-2 flex flex-col items-center text-center">
      <span
        class="text-[0.62rem] font-bold tracking-[0.14em] text-white sm:text-[0.7rem]"
      >
        {{ label }}
      </span>
      <div
        v-if="showAttRelHints"
        class="mt-0.5 flex w-full min-w-[4.5rem] justify-between px-0.5 text-[0.5rem] font-semibold tracking-wide text-white/70"
      >
        <span>F/S</span>
        <span>S/F</span>
      </div>
      <span class="mt-1 font-mono text-[0.65rem] tabular-nums text-[#9aa0a8]">
        {{ value }}
      </span>
    </div>
  </div>
</template>

<style scoped>
.knob-indicator {
  transition: transform 420ms cubic-bezier(0.22, 0.61, 0.36, 1);
}

.knob-indicator--live {
  transition: none;
}
</style>
