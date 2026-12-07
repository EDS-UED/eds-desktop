<script setup lang="ts">
import { ref } from 'vue';
import { provideMinerFeeTranslate, type MinerFeeTranslate } from './minerFeeTranslate';
import type { MinerFeeConfirmPayload } from './minerFeeTypes';
import MinerFeeOperationsPopoverPanel from './MinerFeeOperationsPopoverPanel.vue';

const props = withDefaults(
  defineProps<{
    translate: MinerFeeTranslate;
    hideInlineConfirm?: boolean;
    operationCount?: number;
    transactionCount?: number;
  }>(),
  {
    hideInlineConfirm: false,
    operationCount: 1,
    transactionCount: 1,
  },
);

const emit = defineEmits<{
  confirm: [selection: MinerFeeConfirmPayload];
}>();

const panelRef = ref<InstanceType<typeof MinerFeeOperationsPopoverPanel> | null>(null);

provideMinerFeeTranslate(props.translate);

defineExpose({
  attemptConfirm: () => panelRef.value?.attemptConfirm(),
  confirmDisabled: panelRef.value?.confirmDisabled,
});
</script>

<template>
  <MinerFeeOperationsPopoverPanel
    ref="panelRef"
    symbol="XLM"
    :hide-inline-confirm="hideInlineConfirm"
    :operation-count="operationCount"
    :transaction-count="transactionCount"
    @confirm="emit('confirm', $event)"
  />
</template>