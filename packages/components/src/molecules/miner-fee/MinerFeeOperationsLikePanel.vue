<script setup lang="ts">
import { EgComboPopupButton } from '../combo';
import { computed } from 'vue';
import { useMinerFeeTranslate } from './minerFeeTranslate';
import {
  buildMinerFeeOperationsDisplay,
  resolveMinerFeeOperationsQuote,
} from './minerFeeOperationsDisplay';
import MinerFeeBatchAppendix from './MinerFeeBatchAppendix.vue';
import { buildOperationsMinerFeeBatchTotalDisplay } from './minerFeeBatchTotalDisplay';
import type { MinerFeeConfirmPayload } from './minerFeeTypes';
import styles from './MinerFeePopoverPanel.module.css';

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

const ui = useMinerFeeTranslate();

const feeQuote = computed(() =>
  resolveMinerFeeOperationsQuote(props.symbol, props.operationCount),
);

const primaryLine = computed(() => {
  const ticker = props.symbol.trim().toUpperCase() || '—';
  return `${feeQuote.value.cryptoAmount} ${ticker}`;
});

const usdApproxLine = computed(() => `≈ ${feeQuote.value.usdApprox}`);

const batchTotalDisplay = computed(() =>
  buildOperationsMinerFeeBatchTotalDisplay(
    props.symbol,
    props.operationCount,
    props.transactionCount,
  ),
);

function onConfirm() {
  emit('confirm', {
    displayValue: buildMinerFeeOperationsDisplay(props.symbol, feeQuote.value),
  });
}

defineExpose({
  attemptConfirm: onConfirm,
  confirmDisabled: computed(() => false),
});
</script>

<template>
  <div :class="styles.minerFeeListPage" data-miner-fee-ton-like>
    <div
      :class="styles.minerFeeRoot"
      data-miner-fee-screen="list"
      data-miner-fee-scroll-region
    >
      <section :class="styles.minerFee">
        <div :class="styles.minerFeeFixedQuote">
          <p :class="styles.minerFeeFixedQuoteLabel">{{ primaryLine }}</p>
          <p :class="styles.minerFeeFixedQuoteUsd">{{ usdApproxLine }}</p>
        </div>

        <MinerFeeBatchAppendix
          :symbol="symbol"
          profile-kind="operations"
          :transaction-count="transactionCount"
          :batch-total-display="batchTotalDisplay"
        />
      </section>
    </div>

    <div v-if="!hideInlineConfirm" :class="styles.minerFeeFooter">
      <EgComboPopupButton
        tone="decor"
        :count="1"
        :confirm-label="ui('Confirm')"
        @confirm="onConfirm"
      />
    </div>
  </div>
</template>