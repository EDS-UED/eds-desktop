<script setup lang="ts">
import { computed, watch } from 'vue';
import { useShowcaseDisplayText } from '@/composables/useShowcaseDisplayText';
import { useShowcaseLocale } from '@/composables/useShowcaseLocale';
import { showcaseText } from '@/data/showcasePropLabels';
import ComponentDocLayout from '@/views/shared/componentDoc/ComponentDocLayout.vue';
import CustomizePanel from '@/views/shared/componentDoc/CustomizePanel.vue';
import { createDocCustomizeState } from '@/views/shared/componentDoc/customizeState';
import docStyles from '@/views/shared/componentDoc/ComponentDocLayout.module.css';
import styles from './InputPreview.module.css';
import previewStyles from './DataListPreview.module.css';
import DataGridPagePreview from './DataGridPagePreview.vue';
import {
  dataGridActionColumnControls,
  dataGridColumnSettingControls,
  dataGridCustomizeControls,
  dataGridCustomizeDefaults,
  dataGridEventRows,
  dataGridPropRows,
  dataGridSlotRows,
  resetDataGridCustomColumnFlags,
  syncDataGridColumnTypeDefaults,
} from './dataGridDocCustomize';
import {
  DATA_GRID_MAX_MIDDLE_COLUMNS,
  defaultDataGridColumnAlign,
  parseDataGridColumnType,
} from './dataGridPreviewData';

const { locale } = useShowcaseLocale();
const { display } = useShowcaseDisplayText();

const customize = createDocCustomizeState<typeof dataGridCustomizeDefaults>(
  dataGridCustomizeDefaults,
);

watch(
  () =>
    Array.from({ length: DATA_GRID_MAX_MIDDLE_COLUMNS }, (_, offset) =>
      String(customize[`columnType${offset + 1}`] ?? ''),
    ),
  (next, prev) => {
    next.forEach((type, offset) => {
      if (prev && type !== prev[offset]) {
        customize[`columnAlign${offset + 1}`] = defaultDataGridColumnAlign(
          parseDataGridColumnType(type),
        );
        if (parseDataGridColumnType(type) === 'custom') {
          resetDataGridCustomColumnFlags(customize, offset + 1);
        }
      }
    });
    syncDataGridColumnTypeDefaults(customize);
  },
);

watch(
  () =>
    Array.from({ length: DATA_GRID_MAX_MIDDLE_COLUMNS }, (_, offset) => [
      Boolean(customize[`columnCustomSingleHeader${offset + 1}`]),
      Boolean(customize[`columnCustomDualHeader${offset + 1}`]),
    ]),
  (next, prev) => {
    next.forEach(([single, dual], offset) => {
      const index = offset + 1;
      const prevSingle = prev?.[offset]?.[0];
      const prevDual = prev?.[offset]?.[1];
      if (single && !prevSingle && dual) {
        customize[`columnCustomDualHeader${index}`] = false;
      } else if (dual && !prevDual && single) {
        customize[`columnCustomSingleHeader${index}`] = false;
      }
    });
  },
);

watch(
  () => Boolean(customize.showBatch),
  (enabled) => {
    if (!enabled) customize.selectMode = false;
  },
);

const columnSettingsTitle = showcaseText('Column settings', '列设置');
const resolvedColumnSettingsTitle = computed(() => {
  void locale.value;
  return display(columnSettingsTitle);
});
const actionColumnSettingsTitle = showcaseText('Action column', 'Action 列');
const resolvedActionColumnSettingsTitle = computed(() => {
  void locale.value;
  return display(actionColumnSettingsTitle);
});
const showActionColumnSettings = computed(() => Boolean(customize.showActionColumn));

const usageSnippet = computed(
  () => `<EgLayout type="empty" show-toolbar show-paginer>
  <template #toolbar>
    <EgToolBar title="Address" />
  </template>
  <EgDataGrid :columns="columns" :rows="rows" />
  <template #paginer>
    <EgPaginer />
  </template>
</EgLayout>`,
);
</script>

<template>
  <div :class="styles.previewPage">
    <ComponentDocLayout
      v-model:customize-state="customize"
      anchor-id="data-grid"
      title="DataGrid"
      :show-doc-title="false"
      component-tag="EgDataGrid"
      import-code="import { EgDataGrid, EgToolBar, EgPaginer, EgLayout, EgFilter } from '@eds/desktop-components';"
      :customize-controls="dataGridCustomizeControls"
      :customize-defaults="dataGridCustomizeDefaults"
      :usage-snippet-override="usageSnippet"
      :prop-rows="dataGridPropRows"
      :event-rows="dataGridEventRows"
      :slot-rows="dataGridSlotRows"
      props-section-id="data-grid-props"
    >
      <template #preview>
        <div
          class="desktopTokens"
          :class="[
            docStyles.previewEffectPanelHost,
            previewStyles.previewOrganismDataListHost,
          ]"
        >
          <div :class="[previewStyles.pageShell, previewStyles.pageShellFixed]">
            <DataGridPagePreview :customize="customize" />
          </div>
        </div>
      </template>

      <template #customize-extra>
        <div :class="docStyles.customizeExtraStack">
          <CustomizePanel
            v-model="customize"
            nested
            embedded
            sequential
            :row-columns="3"
            :title="resolvedColumnSettingsTitle"
            :controls="dataGridColumnSettingControls"
          />
          <CustomizePanel
            v-if="showActionColumnSettings"
            v-model="customize"
            nested
            embedded
            sequential
            :row-columns="3"
            :title="resolvedActionColumnSettingsTitle"
            :controls="dataGridActionColumnControls"
          />
        </div>
      </template>
    </ComponentDocLayout>
  </div>
</template>
