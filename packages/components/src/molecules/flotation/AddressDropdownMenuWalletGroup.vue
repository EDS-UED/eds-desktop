<script setup lang="ts">
import { EgDivider } from '../../atoms/divider';
import { EgIcon } from '../../atoms/icons';
import styles from './AddressDropdownMenu.module.css';

withDefaults(
  defineProps<{
    walletLabel: string;
    showDivider?: boolean;
  }>(),
  {
    showDivider: false,
  },
);
</script>

<template>
  <div :class="styles.walletGroupBlock">
    <div :class="styles.walletGroupHeader">
      <span :class="styles.walletGroupHeaderIcon" aria-hidden="true">
        <EgIcon name="eds-wallet" size="sm" fit />
      </span>
      <span :class="styles.walletGroupHeaderLabel">{{ walletLabel }}</span>
    </div>
    <slot />
    <div v-if="showDivider" :class="styles.walletGroupDivider">
      <EgDivider type="page" direction="horizontal" />
    </div>
  </div>
</template>