<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue';
import { EgIcon } from '../../atoms/icons';
import { EgIconButton } from '../../molecules/icon-button';
import { EgListFieldOverflowText } from '../../molecules/list-field';
import { copyToClipboard } from '../../utils/copyToClipboard';
import DataGridMiddleEllipsis from './DataGridMiddleEllipsis.vue';
import styles from './DataGrid.module.css';

const props = withDefaults(
  defineProps<{
    text: string;
    displayText?: string;
    copyLabel?: string;
    /** 按可用宽度从中间省略，前后不固定字数。 */
    middleEllipsis?: boolean;
  }>(),
  {
    displayText: undefined,
    copyLabel: 'Copy',
    middleEllipsis: false,
  },
);

const copied = ref(false);
let copiedResetTimer: ReturnType<typeof setTimeout> | undefined;

onBeforeUnmount(() => {
  if (copiedResetTimer) clearTimeout(copiedResetTimer);
});

async function onCopy(event: Event) {
  event.stopPropagation();
  event.preventDefault();
  const ok = await copyToClipboard(props.text);
  if (!ok) return;
  copied.value = true;
  if (copiedResetTimer) clearTimeout(copiedResetTimer);
  copiedResetTimer = setTimeout(() => {
    copied.value = false;
  }, 2000);
}
</script>

<template>
  <span :class="styles.copyText">
    <slot name="text">
      <DataGridMiddleEllipsis
        v-if="middleEllipsis"
        :text="text"
      />
      <span
        v-else-if="displayText && displayText !== text"
        :class="styles.copyTextPlain"
      >{{ displayText }}</span>
      <EgListFieldOverflowText
        v-else
        :text="text"
        boundary-selector=".eds-data-grid"
      />
    </slot>
    <slot />
    <EgIconButton
      shape="square"
      size="xs"
      :label="copyLabel"
      :class="copied && styles.copyButtonCopied"
      @click.stop="onCopy"
    >
      <EgIcon :name="copied ? 'eds-enable-fill' : 'eds-copy'" fit />
    </EgIconButton>
  </span>
</template>
