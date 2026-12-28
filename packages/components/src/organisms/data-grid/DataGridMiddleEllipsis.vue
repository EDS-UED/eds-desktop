<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { EgTooltipOverflow } from '../../molecules/tooltip';
import styles from './DataGrid.module.css';

const props = defineProps<{
  text: string;
}>();

const hostRef = ref<HTMLElement | null>(null);
const displayText = ref(props.text);
const semanticallyTruncated = computed(() => displayText.value !== props.text);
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

function readGap(element: HTMLElement) {
  const gap = Number.parseFloat(getComputedStyle(element).columnGap || getComputedStyle(element).gap);
  return Number.isFinite(gap) ? gap : 0;
}

/** 按单元格可用宽度测算，避免文本宿主随省略结果收缩导致测量抖动。 */
function resolveAvailableWidth(host: HTMLElement) {
  const copyText = host.parentElement;
  const cluster = copyText?.parentElement;
  const cell = host.closest('td');
  if (!copyText || !cell) return host.clientWidth;

  const cellStyle = getComputedStyle(cell);
  const padding =
    Number.parseFloat(cellStyle.paddingLeft) + Number.parseFloat(cellStyle.paddingRight);
  let available = cell.clientWidth - padding;

  const tagHost = cluster && cluster !== cell ? cluster : null;
  if (tagHost) {
    const gap = readGap(tagHost);
    for (const child of tagHost.children) {
      if (child === copyText) continue;
      available -= (child as HTMLElement).offsetWidth + gap;
    }
  }

  const copyGap = readGap(copyText);
  for (const child of copyText.children) {
    if (child === host) continue;
    available -= (child as HTMLElement).offsetWidth + copyGap;
  }

  return Math.max(0, available);
}

function updateDisplay() {
  const host = hostRef.value;
  if (!host) {
    displayText.value = props.text;
    return;
  }
  const style = getComputedStyle(host);
  const font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  displayText.value = fitMiddleEllipsis(props.text, resolveAvailableWidth(host), font);
}

onMounted(() => {
  updateDisplay();
  resizeObserver = new ResizeObserver(() => {
    updateDisplay();
  });
  if (hostRef.value) {
    resizeObserver.observe(hostRef.value);
    const cell = hostRef.value.closest('td');
    if (cell) resizeObserver.observe(cell);
    const cluster = hostRef.value.parentElement?.parentElement;
    if (cluster) resizeObserver.observe(cluster);
  }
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
  <span ref="hostRef" :class="styles.middleEllipsis">
    <EgTooltipOverflow
      :tooltip-text="text"
      :semantic-truncated="semanticallyTruncated"
      boundary-selector=".eds-data-grid"
      :typography-class="styles.middleEllipsisText"
      :measure-class="styles.middleEllipsisText"
      host-flex
    >
      {{ displayText }}
    </EgTooltipOverflow>
  </span>
</template>
