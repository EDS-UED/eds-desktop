<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { EgButton } from '../button';
import { EgComboInput } from '../combo';
import { EgIcon } from '../../atoms/icons';
import { EgIconButton } from '../icon-button';
import { EgInput } from '../input';
import { useMinerFeeTranslate } from './minerFeeTranslate';
import styles from './MinerFeeCustomPanel.module.css';
import {
  buildMinerFeeOperationsCustomPreview,
  defaultMinerFeeOperationsCustomDraft,
  type MinerFeeOperationsCustomDraft,
} from './minerFeeOperationsCustomTypes';
import { resolveOperationsLedgerSymbol } from './minerFeeOperationsDisplay';

const props = withDefaults(
  defineProps<{
    draft?: MinerFeeOperationsCustomDraft;
    symbol?: string;
    operationCount?: number;
    measureOnly?: boolean;
    hideInlineFooter?: boolean;
  }>(),
  {
    symbol: 'XLM',
    operationCount: 1,
    hideInlineFooter: false,
  },
);

const emit = defineEmits<{
  back: [];
  cancel: [];
  save: [draft: MinerFeeOperationsCustomDraft];
}>();

const ui = useMinerFeeTranslate();

const rootRef = ref<HTMLElement | null>(null);
const topToolHost = ref<HTMLElement | null>(null);

const feeRateUnit = computed(() => {
  const ledger = resolveOperationsLedgerSymbol(props.symbol ?? 'XLM');
  return ledger === 'XRP'
    ? ui('Miner fee operations rate unit xrp')
    : ui('Miner fee operations rate unit xlm');
});

function mergeDraft(draft?: MinerFeeOperationsCustomDraft): MinerFeeOperationsCustomDraft {
  return {
    ...defaultMinerFeeOperationsCustomDraft(props.symbol ?? 'XLM'),
    ...(draft ?? {}),
  };
}

const form = ref<MinerFeeOperationsCustomDraft>(mergeDraft());

watch(
  () => props.draft,
  (draft) => {
    form.value = mergeDraft(draft);
  },
  { immediate: true },
);

const preview = computed(() =>
  buildMinerFeeOperationsCustomPreview(
    form.value,
    props.symbol ?? 'XLM',
    props.operationCount,
  ),
);

const previewText = computed(
  () => `${preview.value.cryptoRange} ${preview.value.usdRange}`,
);

function resolveTopToolHost() {
  const root = rootRef.value;
  if (!root) {
    topToolHost.value = null;
    return;
  }

  topToolHost.value =
    (root
      .closest('.eds-popover-content')
      ?.querySelector('[class*="topTool"]') as HTMLElement | null)
    ?? (root
      .closest('[data-batch-popup-top-tool-host]')
      ?.querySelector('[data-batch-popup-top-tool-slot]') as HTMLElement | null)
    ?? null;
}

onMounted(async () => {
  if (props.measureOnly) {
    return;
  }
  await nextTick();
  resolveTopToolHost();
  if (!topToolHost.value) {
    requestAnimationFrame(resolveTopToolHost);
  }
});

onBeforeUnmount(() => {
  topToolHost.value = null;
});

function onSave() {
  emit('save', { ...form.value });
}

defineExpose({
  getMeasureEl: () => rootRef.value,
  getDraft: () => ({ ...form.value }),
  save: onSave,
});
</script>

<template>
  <div
    ref="rootRef"
    :class="styles.root"
    :data-miner-fee-popover="measureOnly ? undefined : true"
    :data-miner-fee-screen="measureOnly ? undefined : 'custom'"
  >
    <Teleport v-if="!measureOnly && topToolHost" :to="topToolHost">
      <div :class="styles.customTopTool">
        <EgIconButton
          shape="square"
          size="sm"
          :label="ui('Back')"
          @click="emit('back')"
        >
          <EgIcon name="eds-arrow-left-mini-ios" fit />
        </EgIconButton>
        <span :class="styles.customTopToolTitle">{{ ui('Custom') }}</span>
      </div>
    </Teleport>

    <div :class="styles.body" data-miner-fee-scroll-region>
      <div :class="styles.fields">
        <EgComboInput :label="ui('Fee Rate')">
          <EgInput
            v-model="form.baseFee"
            width-mode="full"
            inputmode="numeric"
            :unit="feeRateUnit"
            :clearable="false"
          />
        </EgComboInput>
      </div>

      <div :class="styles.preview">
        <span :class="styles.previewLabel">{{ ui('Preview') }}</span>
        <p :class="styles.previewValue">{{ previewText }}</p>
      </div>
    </div>

    <div v-if="!hideInlineFooter" :class="styles.footer">
      <EgButton
        :class="styles.footerButton"
        tone="subtle"
        variant="outline"
        size="md"
        @click="emit('cancel')"
      >
        {{ ui('Cancel') }}
      </EgButton>
      <EgButton
        :class="styles.footerButton"
        tone="decor"
        variant="solid"
        size="md"
        @click="onSave"
      >
        {{ ui('Save') }}
      </EgButton>
    </div>
  </div>
</template>