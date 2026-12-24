<script setup lang="ts">
import { computed } from 'vue';
import { EgIcon } from '../../atoms/icons';
import { EgIconButton } from '../../molecules/icon-button';
import { EgTooltip } from '../../molecules/tooltip';
import {
  EgFlotation,
  EgFlotationMenu,
  EgFlotationMenuItem,
} from '../../molecules/flotation';
import styles from './DataGrid.module.css';
import type { DataGridRowAction } from './types';

const props = withDefaults(
  defineProps<{
    refreshLabel?: string;
    moreLabel?: string;
    moreActions?: DataGridRowAction[];
  }>(),
  {
    refreshLabel: 'Refresh',
    moreLabel: 'More',
    moreActions: () => [],
  },
);

const emit = defineEmits<{
  refresh: [];
  'more-click': [key: string];
}>();

const resolvedMore = computed(() => props.moreActions);

const showSecondButton = computed(() => resolvedMore.value.length === 1);

const showMoreMenu = computed(() => resolvedMore.value.length > 1);

const secondAction = computed(() => resolvedMore.value[0]);

function onSecondActionClick() {
  const action = secondAction.value;
  if (!action || action.disabled) return;
  emit('more-click', action.key);
}
</script>

<template>
  <div :class="styles.actionCell" @click.stop>
    <EgTooltip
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
    >
      <EgIconButton
        shape="round"
        size="sm"
        tone="brand"
        :label="refreshLabel"
        @click="emit('refresh')"
      >
        <EgIcon name="eds-arrow-refresh" fit />
      </EgIconButton>
      <template #content>
        <span :class="styles.pinTooltipLabel">{{ refreshLabel }}</span>
      </template>
    </EgTooltip>

    <EgTooltip
      v-if="showSecondButton && secondAction"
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
    >
      <EgIconButton
        shape="round"
        size="sm"
        tone="brand"
        :label="secondAction.label"
        :disabled="secondAction.disabled"
        @click="onSecondActionClick"
      >
        <EgIcon :name="secondAction.icon || 'eds-more-ios'" fit />
      </EgIconButton>
      <template #content>
        <span :class="styles.pinTooltipLabel">{{ secondAction.label }}</span>
      </template>
    </EgTooltip>

    <EgFlotation
      v-else-if="showMoreMenu"
      placement="bottom"
      align="end"
      flip
      boundary-selector=".eds-data-grid"
      exclusive-group="eds-data-grid-row-more"
      width-mode="adaptive"
      height-mode="adaptive"
      :show-add="false"
      :show-menu-divider="false"
      close-on-scroll
    >
      <template #trigger="{ expanded }">
        <EgTooltip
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
          :disabled="expanded"
          token-scope-class="desktopTokens"
        >
          <EgIconButton
            shape="round"
            size="sm"
            tone="brand"
            :label="moreLabel"
            :aria-expanded="expanded"
            :class="expanded && styles.moreTriggerFocus"
          >
            <EgIcon name="eds-more-ios" fit />
          </EgIconButton>
          <template #content>
            <span :class="styles.pinTooltipLabel">{{ moreLabel }}</span>
          </template>
        </EgTooltip>
      </template>
      <template #content="{ close }">
        <EgFlotationMenu
          panel-radius="radius-md"
          width-mode="adaptive"
          height-mode="adaptive"
          :scrollable="false"
          :show-add="false"
          :show-divider="false"
        >
          <EgFlotationMenuItem
            v-for="action in resolvedMore"
            :key="action.key"
            :box-type="action.icon ? 'symbol-text' : 'text'"
            :label="action.label"
            :symbol-icon="action.icon"
            :danger="action.danger"
            :disabled="action.disabled"
            :show-tag="false"
            @click="
              () => {
                if (action.disabled) return;
                emit('more-click', action.key);
                close();
              }
            "
          />
        </EgFlotationMenu>
      </template>
    </EgFlotation>
  </div>
</template>
