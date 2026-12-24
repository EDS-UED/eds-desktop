<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import styles from './DataGrid.module.css';

const props = defineProps<{
  text: string;
}>();

const hostRef = ref<HTMLElement | null>(null);
const displayText = ref(props.text);
let resizeObserver: ResizeObserver | null = null;
let measureCanvas: HTMLCanvasElement | null = null;

function measureWidth(value: string, font: string) {
  if (!measureCanvas) measureCanvas = document.createElement('canvas');
  const context = measureCanvas.getContext('2d');
  if (!context) return value.length;
  context.font = font;
  return context.measureText(value).width;
}

function fitMiddleEllipsis(value: string, maxWidth: number, font: string) {
  if (!value) return '';
  if (maxWidth <= 0) return value;
  if (measureWidth(value, font) <= maxWidth) return value;

  const ellipsis = '...';
  if (measureWidth(ellipsis, font) > maxWidth) return ellipsis;

  let low = 1;
  let high = Math.max(1, Math.floor((value.length - ellipsis.length) / 2));
  let best = ellipsis;

  while (low <= high) {
    const side = Math.floor((low + high) / 2);
    const candidate = `${value.slice(0, side)}${ellipsis}${value.slice(-side)}`;
    if (measureWidth(candidate, font) <= maxWidth) {
      best = candidate;
      low = side + 1;
    } else {
      high = side - 1;
    }
  }

  return best;
}

function updateDisplay() {
  const host = hostRef.value;
  if (!host) {
    displayText.value = props.text;
    return;
  }
  const style = getComputedStyle(host);
  const font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  displayText.value = fitMiddleEllipsis(props.text, host.clientWidth, font);
}

onMounted(() => {
  updateDisplay();
  resizeObserver = new ResizeObserver(() => {
    updateDisplay();
  });
  if (hostRef.value) resizeObserver.observe(hostRef.value);
});

watch(
  () => props.text,
  async () => {
    await nextTick();
    updateDisplay();
  },
);

onBeforeUnmount(() => {
  resizeObserver?.disconnect();
  resizeObserver = null;
});
</script>

<template>
  <span ref="hostRef" :class="styles.middleEllipsis" :title="text">{{ displayText }}</span>
</template>
