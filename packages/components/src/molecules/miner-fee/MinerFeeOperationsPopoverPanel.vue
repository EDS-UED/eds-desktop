<script setup lang="ts">
import { computed, nextTick, onMounted, reactive, ref, watch } from 'vue';
import { EgMotionLayoutContent } from '../../atoms/motion-layout-content';
import {
  useMotionLayoutDeformPageSwitch,
  type MotionLayoutDeformPageSpec,
} from '../../atoms/motion-layout-deform';
import type { MinerFeeConfirmPayload } from './minerFeeTypes';
import type { MinerFeeCustomSaved } from './minerFeeCustomTypes';
import {
  buildMinerFeeOperationsCustomPreview,
  defaultMinerFeeOperationsCustomDraft,
  type MinerFeeOperationsCustomDraft,
} from './minerFeeOperationsCustomTypes';
import {
  buildMinerFeeOperationsDisplay,
  resolveMinerFeeOperationsQuote,
} from './minerFeeOperationsDisplay';
import MinerFeeOperationsCustomPanel from './MinerFeeOperationsCustomPanel.vue';
import MinerFeeOperationsListShell from './MinerFeeOperationsListShell.vue';
import type { MinerFeeOperationsSelectionId } from './MinerFeeOperationsListPanel.vue';
import { formatMinerFeeOptionCryptoDisplay } from './minerFeeEvmDisplay';
import styles from './MinerFeePopoverPanel.module.css';

type MinerFeeScreen = 'list' | 'custom';

const props = withDefaults(
  defineProps<{
    symbol?: string;
    hideInlineConfirm?: boolean;
    operationCount?: number;
    transactionCount?: number;
  }>(),
  {
    symbol: 'XLM',
    hideInlineConfirm: false,
    operationCount: 1,
    transactionCount: 1,
  },
);

const emit = defineEmits<{
  confirm: [selection: MinerFeeConfirmPayload];
}>();

const selection = ref<MinerFeeOperationsSelectionId>('default');
const customFeeDraft = ref<MinerFeeOperationsCustomDraft>(
  defaultMinerFeeOperationsCustomDraft(props.symbol),
);
const customFeeSaved = ref<MinerFeeCustomSaved | null>(null);

const pageSpecs = reactive<Record<MinerFeeScreen, MotionLayoutDeformPageSpec>>({
  list: { shellHeight: 300 },
  custom: { shellHeight: 360 },
});

const {
  activePage,
  contentExiting,
  contentEntering,
  shellHeight,
  switchTo,
  whenIdle,
} = useMotionLayoutDeformPageSwitch<MinerFeeScreen>(pageSpecs, 'list');

const shellMeasureReady = ref(false);

const isMinerFeeCustomPage = computed(() => activePage.value === 'custom');

/** 列表步随内容增高不滚；自定义子页写像素 height 做 morph（与 EVM custom 步一致）。 */
const deformShellStyle = computed(() => {
  if (
    props.hideInlineConfirm
    && (activePage.value === 'list' || isMinerFeeCustomPage.value)
  ) {
    return undefined;
  }
  if (!shellMeasureReady.value) {
    return undefined;
  }
  if (activePage.value === 'list') {
    return undefined;
  }
  return { height: `${shellHeight.value}px` };
});

const defaultQuote = computed(() =>
  resolveMinerFeeOperationsQuote(props.symbol, props.operationCount),
);

const listShellRef = ref<InstanceType<typeof MinerFeeOperationsListShell> | null>(null);
const listMeasureShellRef = ref<InstanceType<typeof MinerFeeOperationsListShell> | null>(null);
const customPanelRef = ref<InstanceType<typeof MinerFeeOperationsCustomPanel> | null>(null);
const customMeasurePanelRef = ref<InstanceType<typeof MinerFeeOperationsCustomPanel> | null>(null);

function getListMeasureEl(): HTMLElement | null {
  return (
    listShellRef.value?.getMeasureEl()
    ?? listMeasureShellRef.value?.getMeasureEl()
    ?? null
  );
}

function measurePage(screen: MinerFeeScreen) {
  const el =
    screen === 'custom'
      ? customPanelRef.value?.getMeasureEl?.()
      ?? customMeasurePanelRef.value?.getMeasureEl?.()
      : getListMeasureEl();
  if (el instanceof HTMLElement) {
    const height = el.scrollHeight;
    if (height > 0) {
      pageSpecs[screen].shellHeight = height;
    }
  }
}

async function ensurePageHeight(screen: MinerFeeScreen) {
  await nextTick();
  measurePage(screen);
}

async function setMinerFeeScreen(screen: MinerFeeScreen) {
  if (screen === activePage.value && !contentExiting.value && !contentEntering.value) {
    return;
  }

  if (props.hideInlineConfirm) {
    activePage.value = screen;
    return;
  }

  await ensurePageHeight(activePage.value);
  await ensurePageHeight(screen);
  switchTo(screen);
  await whenIdle();
  measurePage(screen);
  shellHeight.value = pageSpecs[screen].shellHeight;
}

onMounted(async () => {
  await ensurePageHeight('list');
  await ensurePageHeight('custom');
  shellHeight.value = pageSpecs.list.shellHeight;
  await nextTick();
  shellMeasureReady.value = true;
});

watch(customFeeSaved, async () => {
  await nextTick();
  if (activePage.value !== 'list' || contentExiting.value || contentEntering.value) {
    return;
  }
  measurePage('list');
  shellHeight.value = pageSpecs.list.shellHeight;
});

function onCustomSave(draft: MinerFeeOperationsCustomDraft) {
  customFeeDraft.value = { ...draft };
  customFeeSaved.value = buildMinerFeeOperationsCustomPreview(
    draft,
    props.symbol,
    props.operationCount,
  );
  selection.value = 'custom';
  void setMinerFeeScreen('list');
}

function openCustomMinerFee() {
  selection.value = 'custom';
  void setMinerFeeScreen('custom');
}

function resolveConfirmDisplayValue(): string {
  if (selection.value === 'custom' && customFeeSaved.value) {
    const saved = customFeeSaved.value;
    return formatMinerFeeOptionCryptoDisplay(
      `${saved.cryptoRange} ${saved.usdRange}`.trim(),
    );
  }
  return buildMinerFeeOperationsDisplay(props.symbol, defaultQuote.value);
}

function onConfirm() {
  emit('confirm', { displayValue: resolveConfirmDisplayValue() });
}

defineExpose({
  attemptConfirm: onConfirm,
  confirmDisabled: computed(() => false),
});
</script>

<template>
  <div :class="styles.minerFeeRootWrap">
    <div :class="styles.minerFeeMeasureHost" aria-hidden="true">
      <MinerFeeOperationsCustomPanel
        ref="customMeasurePanelRef"
        :draft="customFeeDraft"
        :symbol="symbol"
        :operation-count="operationCount"
        measure-only
      />
    </div>
    <div :class="styles.minerFeeMeasureHost" aria-hidden="true">
      <MinerFeeOperationsListShell
        ref="listMeasureShellRef"
        :symbol="symbol"
        :operation-count="operationCount"
        :transaction-count="transactionCount"
        :selection="selection"
        :custom-fee-saved="customFeeSaved"
        :custom-draft="customFeeDraft"
        :hide-inline-confirm="hideInlineConfirm"
        measure-only
      />
    </div>

    <div
      class="motion-layout-deform"
      :class="styles.minerFeeDeformShell"
      data-miner-fee-popover
      :data-miner-fee-screen="activePage"
      :data-shell-ready="shellMeasureReady || undefined"
      :style="deformShellStyle"
    >
      <EgMotionLayoutContent
        :content-exiting="contentExiting"
        :content-entering="contentEntering"
      >
        <MinerFeeOperationsCustomPanel
          v-if="isMinerFeeCustomPage"
          ref="customPanelRef"
          :draft="customFeeDraft"
          :symbol="symbol"
          :operation-count="operationCount"
          @back="setMinerFeeScreen('list')"
          @cancel="setMinerFeeScreen('list')"
          @save="onCustomSave"
        />

        <MinerFeeOperationsListShell
          v-else
          ref="listShellRef"
          :symbol="symbol"
          :operation-count="operationCount"
          :transaction-count="transactionCount"
          :selection="selection"
          :custom-fee-saved="customFeeSaved"
          :custom-draft="customFeeDraft"
          :hide-inline-confirm="hideInlineConfirm"
          @select-option="(id) => (selection = id)"
          @open-custom="openCustomMinerFee"
          @save-custom="onCustomSave"
          @confirm="onConfirm"
        />
      </EgMotionLayoutContent>
    </div>
  </div>
</template>