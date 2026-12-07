<script setup lang="ts">
import { ref } from 'vue';
import { EgDivider } from '../../atoms/divider';
import { useScrollChromeScrim } from '../../composables/useScrollChromeScrim';
import { EgComboPopupButton } from '../combo';
import { useMinerFeeTranslate } from './minerFeeTranslate';
import type { MinerFeeCustomSaved } from './minerFeeCustomTypes';
import type { MinerFeeOperationsCustomDraft } from './minerFeeOperationsCustomTypes';
import MinerFeeOperationsListPanel, {
  type MinerFeeOperationsSelectionId,
} from './MinerFeeOperationsListPanel.vue';
import styles from './MinerFeePopoverPanel.module.css';

const props = withDefaults(
  defineProps<{
    symbol?: string;
    operationCount?: number;
    transactionCount?: number;
    selection: MinerFeeOperationsSelectionId | null;
    customFeeSaved: MinerFeeCustomSaved | null;
    customDraft?: MinerFeeOperationsCustomDraft;
    measureOnly?: boolean;
    hideInlineConfirm?: boolean;
  }>(),
  {
    symbol: 'XLM',
    operationCount: 1,
    transactionCount: 1,
    hideInlineConfirm: false,
  },
);

const emit = defineEmits<{
  'select-option': [optionId: MinerFeeOperationsSelectionId];
  'open-custom': [];
  'save-custom': [draft: MinerFeeOperationsCustomDraft];
  confirm: [];
}>();

const ui = useMinerFeeTranslate();

const rootRef = ref<HTMLElement | null>(null);
const scrollRef = ref<HTMLElement | null>(null);
const { canScroll, topScrim, bottomScrim } = useScrollChromeScrim(scrollRef);

defineExpose({
  getMeasureEl: () => rootRef.value,
});
</script>

<template>
  <div
    ref="rootRef"
    :class="[styles.minerFeeListPage, styles.minerFeeListPageScrollChrome]"
    data-miner-fee-operations-list
  >
    <EgDivider
      v-if="canScroll && !measureOnly"
      type="module"
      direction="horizontal"
      :class="styles.minerFeeScrollTopDivider"
      :hide="!topScrim"
    />
    <div
      ref="scrollRef"
      :class="styles.minerFeeRoot"
      data-miner-fee-screen="list"
      data-miner-fee-scroll-region
    >
      <MinerFeeOperationsListPanel
        :symbol="symbol"
        :operation-count="operationCount"
        :transaction-count="transactionCount"
        :selection="selection"
        :custom-fee-saved="customFeeSaved"
        :custom-draft="customDraft"
        :measure-only="measureOnly"
        @select-option="emit('select-option', $event)"
        @open-custom="emit('open-custom')"
        @save-custom="emit('save-custom', $event)"
      />
    </div>

    <div v-if="!hideInlineConfirm" :class="styles.minerFeeFooter">
      <EgDivider
        v-if="canScroll && !measureOnly"
        type="module"
        direction="horizontal"
        :class="styles.minerFeeScrollBottomDivider"
        :hide="!bottomScrim"
      />
      <EgComboPopupButton
        tone="decor"
        :count="1"
        :confirm-label="ui('Confirm')"
        @confirm="emit('confirm')"
      />
    </div>
  </div>
</template>