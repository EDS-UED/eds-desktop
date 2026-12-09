<script setup lang="ts">
import { EgLinkButton } from '../link';
import { useMinerFeeTranslate } from './minerFeeTranslate';
import { minerFeeTronStubRulesLinkKey } from './minerFeeBatchStub';
import styles from './MinerFeePopoverPanel.module.css';

defineProps<{
  message: string;
}>();

const ui = useMinerFeeTranslate();
</script>

<template>
  <div :class="styles.minerFeeStubTronLayout">
    <div :class="styles.minerFeeStubMessageStack">
      <p :class="styles.minerFeeStubMessage">
        {{ message }}
      </p>
      <EgLinkButton
        :class="styles.minerFeeStubTronRulesLink"
        size="sm"
        tone="brand"
        href="#"
      >
        {{ ui(minerFeeTronStubRulesLinkKey()) }}
      </EgLinkButton>
    </div>
  </div>
</template>