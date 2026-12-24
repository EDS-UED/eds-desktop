<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue';
import styles from './DataGrid.module.css';

const props = defineProps<{
  scrollLeft: number;
  scrollWidth: number;
  clientWidth: number;
}>();

const emit = defineEmits<{
  'update:scrollLeft': [value: number];
}>();

const trackRef = ref<HTMLElement | null>(null);
const dragging = ref(false);
const pressed = ref(false);
const scrolling = ref(false);
let dragOffset = 0;
let scrollIdleTimer: number | null = null;

function hoverDurationMs() {
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue('--motion-duration-hover')
    .trim();
  if (raw.endsWith('ms')) return Number.parseFloat(raw) || 300;
  if (raw.endsWith('s')) return (Number.parseFloat(raw) || 0.3) * 1000;
  return 300;
}

function markScrolling() {
  scrolling.value = true;
  if (scrollIdleTimer != null) window.clearTimeout(scrollIdleTimer);
  scrollIdleTimer = window.setTimeout(() => {
    scrolling.value = false;
    scrollIdleTimer = null;
  }, hoverDurationMs());
}

watch(
  () => props.scrollLeft,
  (next, prev) => {
    if (next === prev) return;
    markScrolling();
  },
);

const overflow = computed(() => props.scrollWidth - props.clientWidth > 1);

const thumbWidth = computed(() => {
  const track = trackRef.value?.clientWidth ?? props.clientWidth;
  if (!overflow.value || props.scrollWidth <= 0) return track;
  return Math.max(24, (props.clientWidth / props.scrollWidth) * track);
});

const thumbOffset = computed(() => {
  if (!overflow.value) return 0;
  const track = trackRef.value?.clientWidth ?? props.clientWidth;
  const maxOffset = Math.max(0, track - thumbWidth.value);
  const maxScroll = Math.max(1, props.scrollWidth - props.clientWidth);
  return (props.scrollLeft / maxScroll) * maxOffset;
});

function setScrollFromThumb(nextOffset: number) {
  const track = trackRef.value;
  if (!track) return;
  const maxOffset = Math.max(0, track.clientWidth - thumbWidth.value);
  const clamped = Math.min(maxOffset, Math.max(0, nextOffset));
  const maxScroll = Math.max(0, props.scrollWidth - props.clientWidth);
  const nextLeft = maxOffset <= 0 ? 0 : (clamped / maxOffset) * maxScroll;
  emit('update:scrollLeft', nextLeft);
}

function onThumbPointerDown(event: PointerEvent) {
  const thumb = event.currentTarget as HTMLElement;
  dragging.value = true;
  pressed.value = true;
  dragOffset = event.clientX - thumb.getBoundingClientRect().left;
  thumb.setPointerCapture(event.pointerId);
}

function onThumbPointerMove(event: PointerEvent) {
  if (!dragging.value || !trackRef.value) return;
  const trackLeft = trackRef.value.getBoundingClientRect().left;
  setScrollFromThumb(event.clientX - trackLeft - dragOffset);
}

function onThumbPointerUp(event: PointerEvent) {
  dragging.value = false;
  pressed.value = false;
  const thumb = event.currentTarget as HTMLElement;
  if (thumb.hasPointerCapture(event.pointerId)) {
    thumb.releasePointerCapture(event.pointerId);
  }
}

function onTrackPointerDown(event: PointerEvent) {
  if (event.target !== trackRef.value) return;
  const track = trackRef.value;
  if (!track) return;
  pressed.value = true;
  const trackLeft = track.getBoundingClientRect().left;
  setScrollFromThumb(event.clientX - trackLeft - thumbWidth.value / 2);
}

function onTrackPointerUp() {
  pressed.value = false;
}

onBeforeUnmount(() => {
  dragging.value = false;
  pressed.value = false;
  scrolling.value = false;
  if (scrollIdleTimer != null) window.clearTimeout(scrollIdleTimer);
  scrollIdleTimer = null;
});
</script>

<template>
  <div
    ref="trackRef"
    :class="styles.scrollBar"
    @pointerdown="onTrackPointerDown"
    @pointerup="onTrackPointerUp"
    @pointercancel="onTrackPointerUp"
  >
    <div
      :class="[
        styles.scrollBarIndicator,
        'motion-ease',
        'is-paint',
        pressed && styles.scrollBarIndicatorPressed,
        scrolling && !pressed && styles.scrollBarIndicatorScrolling,
      ]"
      :style="{
        width: `${thumbWidth}px`,
        transform: `translateX(${thumbOffset}px)`,
      }"
      @pointerdown.stop="onThumbPointerDown"
      @pointermove="onThumbPointerMove"
      @pointerup="onThumbPointerUp"
      @pointercancel="onThumbPointerUp"
    />
  </div>
</template>
