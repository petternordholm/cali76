<script setup lang="ts">
/**
 * PROTOTYPE switcher — fixed bottom bar, hidden in production builds.
 * Cycles ?variant= via history.replaceState so variants are shareable.
 */
import { onMounted, onUnmounted } from 'vue'

const props = defineProps<{
  variants: { key: string; name: string }[]
  current: string
}>()

const emit = defineEmits<{
  change: [key: string]
}>()

const isDev = import.meta.env.DEV

function setVariant(key: string) {
  const url = new URL(window.location.href)
  url.searchParams.set('variant', key)
  window.history.replaceState({}, '', url)
  emit('change', key)
}

function cycle(delta: number) {
  const keys = props.variants.map((v) => v.key)
  const idx = keys.indexOf(props.current)
  const next = keys[(idx + delta + keys.length) % keys.length]!
  setVariant(next)
}

function onKeydown(event: KeyboardEvent) {
  const target = event.target as HTMLElement | null
  if (
    target &&
    (target.tagName === 'INPUT' ||
      target.tagName === 'TEXTAREA' ||
      target.isContentEditable)
  ) {
    return
  }
  if (event.key === 'ArrowLeft') {
    event.preventDefault()
    cycle(-1)
  } else if (event.key === 'ArrowRight') {
    event.preventDefault()
    cycle(1)
  }
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))

const currentMeta = () =>
  props.variants.find((v) => v.key === props.current) ?? props.variants[0]
</script>

<template>
  <div
    v-if="isDev"
    class="pointer-events-none fixed inset-x-0 bottom-4 z-[100] flex justify-center px-4"
  >
    <div
      class="pointer-events-auto flex items-center gap-2 rounded-full border-2 border-black bg-[#f5f0e8] px-2 py-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.45)]"
      role="navigation"
      aria-label="Prototype variant switcher"
    >
      <button
        type="button"
        class="rounded-full bg-black px-3 py-1.5 text-sm font-bold text-[#f5f0e8]"
        aria-label="Previous variant"
        @click="cycle(-1)"
      >
        ←
      </button>
      <div class="min-w-[12rem] text-center text-sm font-semibold text-black">
        {{ currentMeta()?.key }} — {{ currentMeta()?.name }}
      </div>
      <button
        type="button"
        class="rounded-full bg-black px-3 py-1.5 text-sm font-bold text-[#f5f0e8]"
        aria-label="Next variant"
        @click="cycle(1)"
      >
        →
      </button>
    </div>
  </div>
</template>
