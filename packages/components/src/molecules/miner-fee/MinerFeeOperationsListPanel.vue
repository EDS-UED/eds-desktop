<script setup lang="ts">
import { computed, ref } from 'vue';
import { EgDivider } from '../../atoms/divider';
import { EgIcon } from '../../atoms/icons';
import { EgLinkButton } from '../link';
import { useMinerFeeTranslate } from './minerFeeTranslate';
import type { MinerFeeCustomSaved } from './minerFeeCustomTypes';
import type { MinerFeeOperationsCustomDraft } from './minerFeeOperationsCustomTypes';
import MinerFeeBatchAppendix from './MinerFeeBatchAppendix.vue';
import { isMinerFeeBatchAppendixVisible } from './minerFeeBatchAppendixVisibility';
import { buildOperationsMinerFeeBatchTotalDisplay } from './minerFeeBatchTotalDisplay';
import { formatMinerFeeOptionCryptoDisplay } from './minerFeeEvmDisplay';
import { resolveMinerFeeOperationsQuote } from './minerFeeOperationsDisplay';
import MinerFeeOperationsCustomAnchoredPopover from './MinerFeeOperationsCustomAnchoredPopover.vue';
import styles from './MinerFeePopoverPanel.module.css';

const MINER_FEE_CUSTOM_ID = 'custom' as const;
const MINER_FEE_DEFAULT_ID = 'default' as const;

export type MinerFeeOperationsSelectionId =
  | typeof MINER_FEE_DEFAULT_ID
  | typeof MINER_FEE_CUSTOM_ID;

const props = withDefaults(
  defineProps<{
    symbol?: string;
    operationCount?: number;
    transactionCount?: number;
    selection: MinerFeeOperationsSelectionId | null;
    customFeeSaved: MinerFeeCustomSaved | null;
    customDraft?: MinerFeeOperationsCustomDraft;
    customPopoverBoundary?: string;
    customViaAnchoredPopover?: boolean;
    measureOnly?: boolean;
  }>(),
  {
    symbol: 'XLM',
    operationCount: 1,
    transactionCount: 1,
    customPopoverBoundary: '.eds-popup',
    customViaAnchoredPopover: false,
  },
);

const emit = defineEmits<{
  'select-option': [optionId: MinerFeeOperationsSelectionId];
  'open-custom': [];
  'save-custom': [draft: MinerFeeOperationsCustomDraft];
  'custom-popover-open': [];
  'custom-popover-dismiss': [];
}>();

const ui = useMinerFeeTranslate();
const customPopoverExpanded = ref(false);

const defaultQuote = computed(() =>
  resolveMinerFeeOperationsQuote(props.symbol, props.operationCount),
);

const primaryLine = computed(() => {
  const ticker = props.symbol.trim().toUpperCase() || '—';
  return `${defaultQuote.value.cryptoAmount} ${ticker}`;
});

const usdApproxLine = computed(() => `≈ ${defaultQuote.value.usdApprox}`);

const batchTotalDisplay = computed(() =>
  buildOperationsMinerFeeBatchTotalDisplay(
    props.symbol,
    props.operationCount,
    props.transactionCount,
  ),
);

const showBatchAppendix = computed(() =>
  isMinerFeeBatchAppendixVisible({
    symbol: props.symbol,
    profileKind: 'operations',
    transactionCount: props.transactionCount,
    batchTotalDisplay: batchTotalDisplay.value,
  }),
);

function openSavedCustom() {
  emit('select-option', MINER_FEE_CUSTOM_ID);
  emit('open-custom');
}

function openSavedCustomViaPopover(onClick: () => void) {
  onClick();
}
</script>

<template>
  <section :class="styles.minerFee">
    <div :class="styles.minerFeeFixedQuote">
      <p :class="styles.minerFeeFixedQuoteLabel">{{ primaryLine }}</p>
      <p :class="styles.minerFeeFixedQuoteUsd">{{ usdApproxLine }}</p>
    </div>

    <div
      role="radiogroup"
      :class="[
        styles.minerFeeOptions,
        customPopoverExpanded && styles.minerFeeOptionsPopoverOpen,
      ]"
      :aria-label="ui('Gas fee')"
      @click.stop
    >
      <EgDivider type="page" :class="styles.minerFeePageInsetDivider" />

      <div :class="styles.minerFeeCustomGroup">
        <div
          v-if="customViaAnchoredPopover && !measureOnly"
          :class="styles.minerFeeCustomPopoverHost"
        >
          <MinerFeeOperationsCustomAnchoredPopover
            :draft="customDraft"
            :symbol="symbol"
            :boundary-selector="customPopoverBoundary"
            @open="customPopoverExpanded = true; emit('custom-popover-open')"
            @dismiss="customPopoverExpanded = false; emit('custom-popover-dismiss')"
            @save="(draft) => emit('save-custom', draft)"
          >
            <template #trigger="{ onClick, active }">
              <div
                v-if="customFeeSaved"
                role="radio"
                :aria-checked="selection === MINER_FEE_CUSTOM_ID"
                tabindex="0"
                :class="[
                  styles.minerFeeOption,
                  styles.minerFeeSavedCustomOption,
                  selection === MINER_FEE_CUSTOM_ID && styles.minerFeeOptionSelected,
                  active && styles.minerFeeCustomOptionTriggerActive,
                ]"
                @click="openSavedCustomViaPopover(onClick)"
                @keydown.enter.prevent="openSavedCustomViaPopover(onClick)"
                @keydown.space.prevent="openSavedCustomViaPopover(onClick)"
              >
                <span :class="styles.minerFeeSavedCustomMain">
                  <span :class="styles.minerFeeOptionHeader">
                    <span :class="styles.minerFeeOptionName">{{ ui('Custom') }}</span>
                  </span>
                  <span :class="styles.minerFeeEthRange">{{
                    formatMinerFeeOptionCryptoDisplay(customFeeSaved.cryptoRange)
                  }}</span>
                  <span :class="styles.minerFeeUsdRange">{{ customFeeSaved.usdRange }}</span>
                </span>
                <EgLinkButton
                  :class="styles.minerFeeSavedCustomEdit"
                  size="md"
                  href="#"
                  tabindex="-1"
                  aria-hidden="true"
                  @click.prevent.stop="openSavedCustomViaPopover(onClick)"
                >
                  {{ ui('Edit') }}
                </EgLinkButton>
              </div>
              <button
                v-else
                type="button"
                role="radio"
                :aria-checked="selection === MINER_FEE_CUSTOM_ID"
                :class="[
                  styles.minerFeeCustomOption,
                  selection === MINER_FEE_CUSTOM_ID && styles.minerFeeOptionSelected,
                  active && styles.minerFeeCustomOptionTriggerActive,
                ]"
                @click.stop="onClick"
              >
                <span
                  v-if="measureOnly"
                  :class="styles.minerFeeCustomOptionIconSpacer"
                  aria-hidden="true"
                />
                <EgIcon v-else name="eds-gear-fill" size="sm" />
                <span :class="styles.minerFeeOptionName">{{ ui('Custom') }}</span>
              </button>
            </template>
          </MinerFeeOperationsCustomAnchoredPopover>
        </div>

        <template v-else>
          <div
            v-if="customFeeSaved"
            role="radio"
            :aria-checked="selection === MINER_FEE_CUSTOM_ID"
            tabindex="0"
            :class="[
              styles.minerFeeOption,
              styles.minerFeeSavedCustomOption,
              selection === MINER_FEE_CUSTOM_ID && styles.minerFeeOptionSelected,
            ]"
            @click="openSavedCustom"
            @keydown.enter.prevent="openSavedCustom"
            @keydown.space.prevent="openSavedCustom"
          >
            <span :class="styles.minerFeeSavedCustomMain">
              <span :class="styles.minerFeeOptionHeader">
                <span :class="styles.minerFeeOptionName">{{ ui('Custom') }}</span>
              </span>
              <span :class="styles.minerFeeEthRange">{{
                formatMinerFeeOptionCryptoDisplay(customFeeSaved.cryptoRange)
              }}</span>
              <span :class="styles.minerFeeUsdRange">{{ customFeeSaved.usdRange }}</span>
            </span>
            <EgLinkButton
              :class="styles.minerFeeSavedCustomEdit"
              size="md"
              href="#"
              tabindex="-1"
              aria-hidden="true"
              @click.prevent.stop="openSavedCustom"
            >
              {{ ui('Edit') }}
            </EgLinkButton>
          </div>
          <button
            v-else
            type="button"
            role="radio"
            :aria-checked="selection === MINER_FEE_CUSTOM_ID"
            :class="[
              styles.minerFeeCustomOption,
              selection === MINER_FEE_CUSTOM_ID && styles.minerFeeOptionSelected,
            ]"
            @click="emit('open-custom')"
          >
            <span
              v-if="measureOnly"
              :class="styles.minerFeeCustomOptionIconSpacer"
              aria-hidden="true"
            />
            <EgIcon v-else name="eds-gear-fill" size="sm" />
            <span :class="styles.minerFeeOptionName">{{ ui('Custom') }}</span>
          </button>
        </template>
      </div>

      <template v-if="showBatchAppendix">
        <EgDivider type="page" :class="styles.minerFeePageInsetDivider" />
        <MinerFeeBatchAppendix
          :symbol="symbol"
          profile-kind="operations"
          :transaction-count="transactionCount"
          :batch-total-display="batchTotalDisplay"
          :show-leading-divider="false"
        />
      </template>
    </div>
  </section>
</template>