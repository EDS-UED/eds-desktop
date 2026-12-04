<script setup lang="ts">
import { EgOdometer } from '@eds/desktop-animations';
import { inject, ref } from 'vue';
import { EgIcon } from '../../atoms/icons';
import { EgIconButton } from '../icon-button';
import styles from './Flotation.module.css';
import {
  WALLET_BALANCE_MASK_TOTAL,
  WALLET_BALANCE_ODOMETER_REPLAY_KEY,
  WALLET_BALANCE_VISIBLE_KEY,
} from './walletBalanceVisibilityContext';

const props = withDefaults(
  defineProps<{
    label?: string;
    amount?: string;
    hideBalanceLabel?: string;
    showBalanceLabel?: string;
  }>(),
  {
    label: 'Total Assets',
    amount: '$ 0.00',
    hideBalanceLabel: 'Hide balance valuation',
    showBalanceLabel: 'Show balance valuation',
  },
);

const fallbackVisible = ref(true);
const fallbackReplayKey = ref(0);
const balanceVisible = inject(WALLET_BALANCE_VISIBLE_KEY, fallbackVisible);
const odometerReplayKey = inject(WALLET_BALANCE_ODOMETER_REPLAY_KEY, fallbackReplayKey);

function toggleBalanceVisible() {
  const willShow = !balanceVisible.value;
  balanceVisible.value = willShow;
  if (willShow) {
    odometerReplayKey.value += 1;
  }
}
</script>

<template>
  <div :class="styles.walletTotalHeader">
    <div :class="styles.walletTotalHeaderLabelRow">
      <span :class="['typography-body-small-strong', styles.walletTotalHeaderLabel]">{{ label }}</span>
      <EgIconButton
        shape="square"
        size="xs"
        :label="balanceVisible ? hideBalanceLabel : showBalanceLabel"
        @click="toggleBalanceVisible"
      >
        <EgIcon :name="balanceVisible ? 'eds-eye' : 'eds-uneye'" size="sm" fit />
      </EgIconButton>
    </div>
    <button
      type="button"
      :class="['typography-headline', styles.walletTotalHeaderAmount]"
      :aria-label="balanceVisible ? hideBalanceLabel : showBalanceLabel"
      @click="toggleBalanceVisible"
    >
      <EgOdometer
        v-if="balanceVisible"
        :key="odometerReplayKey"
        :class="styles.walletTotalHeaderAmountOdometer"
        :value="amount"
      />
      <span v-else aria-hidden="true">{{ WALLET_BALANCE_MASK_TOTAL }}</span>
    </button>
  </div>
</template>