<script setup lang="ts">
import { computed, ref } from 'vue';
import { EgDivider } from '../../atoms/divider';
import { EgIcon } from '../../atoms/icons';
import { EgIconButton } from '../../molecules/icon-button';
import { EgFlotation, EgFlotationMenu, EgFlotationMenuItem } from '../../molecules/flotation';
import { EgTooltip, EgTooltipOverflow } from '../../molecules/tooltip';
import styles from './DataGrid.module.css';
import type { DataGridSortOrder } from './types';

const props = withDefaults(
  defineProps<{
    label?: string;
    secondaryLabel?: string;
    sortable?: boolean;
    pinnable?: boolean;
    pinned?: boolean;
    align?: 'left' | 'center' | 'right';
    pinLabel?: string;
    unpinLabel?: string;
    sortAscLabel?: string;
    sortDescLabel?: string;
  }>(),
  {
    label: '',
    secondaryLabel: undefined,
    sortable: false,
    pinnable: false,
    pinned: false,
    align: 'left',
    pinLabel: '钉在左侧',
    unpinLabel: '取消',
    sortAscLabel: 'Ascending',
    sortDescLabel: 'Descending',
  },
);

const emit = defineEmits<{
  'sort-change': [order: Exclude<DataGridSortOrder, ''>];
  'pin-toggle': [];
}>();

const sortOrder = ref<DataGridSortOrder>('');

const dualHeader = computed(() => props.secondaryLabel != null);

const sortTriggerLabel = computed(() => {
  const header = [props.label?.trim(), props.secondaryLabel?.trim()].filter(Boolean).join(' ');
  return header ? `Sort ${header}` : 'Sort';
});

const pinHoverLabel = computed(() => (props.pinned ? props.unpinLabel : props.pinLabel));

function chooseSort(order: 'asc' | 'desc', close: () => void) {
  if (order !== sortOrder.value) {
    emit('sort-change', order);
  }
  sortOrder.value = order;
  close();
}

function resetSort() {
  sortOrder.value = '';
}

defineExpose({ resetSort });
</script>

<template>
  <div
    :class="[
      styles.headerContent,
      pinned && styles.headerContentPinned,
      align === 'center' && styles.headerContentCenter,
      align === 'right' && styles.headerContentRight,
    ]"
  >
    <div :class="[styles.headerTitleGroup, dualHeader && styles.headerTitleGroupDual]">
      <slot>
        <div v-if="dualHeader" :class="styles.comboHeader">
          <EgTooltipOverflow
            v-if="label"
            :tooltip-text="label"
            boundary-selector=".eds-data-grid"
            :typography-class="styles.headerText"
            :measure-class="styles.headerText"
            target-tone="inherit"
            host-flex
          >
            {{ label }}
          </EgTooltipOverflow>
          <EgDivider type="navigator" direction="vertical" />
          <EgTooltipOverflow
            v-if="secondaryLabel"
            :tooltip-text="secondaryLabel"
            boundary-selector=".eds-data-grid"
            :typography-class="styles.headerText"
            :measure-class="styles.headerText"
            target-tone="inherit"
            host-flex
          >
            {{ secondaryLabel }}
          </EgTooltipOverflow>
        </div>
        <EgTooltipOverflow
          v-else-if="label"
          :tooltip-text="label"
          boundary-selector=".eds-data-grid"
          :typography-class="styles.headerText"
          :measure-class="styles.headerText"
          target-tone="inherit"
          host-flex
        >
          {{ label }}
        </EgTooltipOverflow>
      </slot>
      <EgFlotation
        v-if="sortable"
        :class="styles.sortDropdown"
        placement="bottom"
        align="start"
        :show-add="false"
        :show-menu-divider="false"
        close-on-scroll
      >
        <template #trigger="{ expanded }">
          <EgIconButton
            shape="square"
            size="xs"
            :label="sortTriggerLabel"
            :aria-expanded="expanded"
            :class="[
              styles.sortTrigger,
              expanded && styles.sortTriggerFocus,
            ]"
          >
            <EgIcon
              :name="expanded ? 'eds-arrow-up-mini-ios' : 'eds-arrow-down-mini-ios'"
              fit
            />
          </EgIconButton>
        </template>
        <template #content="{ close }">
          <EgFlotationMenu
            :class="styles.sortMenu"
            data-no-corner-smoothing
            panel-radius="radius-md"
            width-mode="adaptive"
            height-mode="adaptive"
            :scrollable="false"
            :show-add="false"
            :show-divider="false"
          >
            <EgFlotationMenuItem
              box-type="text"
              :label="sortAscLabel"
              :show-tag="false"
              :focused="sortOrder === 'asc'"
              @click="chooseSort('asc', close)"
            />
            <EgFlotationMenuItem
              box-type="text"
              :label="sortDescLabel"
              :show-tag="false"
              :focused="sortOrder === 'desc'"
              @click="chooseSort('desc', close)"
            />
          </EgFlotationMenu>
        </template>
      </EgFlotation>
    </div>
    <EgTooltip
      v-if="pinnable"
      trigger="hover"
      placement="bottom"
      align="center"
      panel-kind="flotation"
      width-mode="adaptive"
      height-mode="adaptive"
      :scrollable="false"
      close-on-scroll
      boundary-selector=".eds-data-grid"
      :open-delay="120"
      :close-delay="80"
      token-scope-class="desktopTokens"
      :class="[
        'motion-ease',
        'is-paint',
        styles.pinTriggerHost,
        pinned && styles.pinTriggerHostPinned,
      ]"
    >
      <EgIconButton
        shape="square"
        size="xs"
        :label="pinHoverLabel"
        :class="[
          'motion-ease',
          'is-paint',
          styles.pinTrigger,
          pinned && styles.pinTriggerPinned,
        ]"
        @click.stop="emit('pin-toggle')"
      >
        <EgIcon :name="pinned ? 'eds-cancel-thumbtack' : 'eds-thumbtacked'" fit />
      </EgIconButton>
      <template #content>
        <span :class="styles.pinTooltipLabel">{{ pinHoverLabel }}</span>
      </template>
    </EgTooltip>
  </div>
</template>
