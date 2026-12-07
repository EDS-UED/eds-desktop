<script setup lang="ts">
import { computed } from 'vue';
import { EgDivider } from '../../atoms/divider';
import { EgTabs } from '../tab';
import type { EgAddressDropdownMenuTab } from './addressDropdownMenuTypes';
import styles from './AddressDropdownMenu.module.css';

const props = withDefaults(
  defineProps<{
    tabs?: readonly EgAddressDropdownMenuTab[];
    activeTabIndex?: number;
    showFilterTabs?: boolean;
    listPadding?: boolean;
  }>(),
  {
    tabs: () => [],
    activeTabIndex: 0,
    showFilterTabs: true,
    listPadding: true,
  },
);

const emit = defineEmits<{
  'update:activeTabIndex': [value: number];
}>();

const tabLabels = computed(() => props.tabs.map((tab) => tab.label));

function onTabIndexUpdate(index: number) {
  emit('update:activeTabIndex', index);
}
</script>

<template>
  <div :class="styles.body">
    <div v-if="showFilterTabs && tabs.length" :class="styles.filterHeader">
      <div :class="styles.tabsHost">
        <EgTabs
          :model-value="activeTabIndex"
          :labels="tabLabels"
          horizontal-gap="md"
          vertical-gap="md"
          @update:model-value="onTabIndexUpdate"
        />
      </div>
      <div :class="styles.headerDivider">
        <EgDivider type="module" direction="horizontal" />
      </div>
    </div>

    <div :class="[styles.list, !listPadding && styles.listFlush]">
      <slot />
    </div>
  </div>
</template>