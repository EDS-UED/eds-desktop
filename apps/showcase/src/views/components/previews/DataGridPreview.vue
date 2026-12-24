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
  dataGridColumnSettingControls,
  dataGridCustomizeControls,
  dataGridCustomizeDefaults,
  dataGridEventRows,
  dataGridPropRows,
  dataGridSlotRows,
  syncDataGridColumnTypeDefaults,
} from './dataGridDocCustomize';
import {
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
    Array.from({ length: 10 }, (_, offset) => String(customize[`columnType${offset + 1}`] ?? '')),
  (next, prev) => {
    next.forEach((type, offset) => {
      if (prev && type !== prev[offset]) {
        customize[`columnAlign${offset + 1}`] = defaultDataGridColumnAlign(
          parseDataGridColumnType(type),
        );
      }
    });
    syncDataGridColumnTypeDefaults(customize);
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
        </div>
      </template>
    </ComponentDocLayout>
  </div>
</template>
