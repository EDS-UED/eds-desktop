<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue';
import {
  EgDataGrid,
  EgFilter,
  EgIcon,
  EgIconProButton,
  EgLayout,
  EgPaginer,
  EgPaginationGroupButton,
  EgToolBar,
  createFilterTranslate,
  type EgFilterCondition,
} from '@eds/desktop-components';
import { useShowcaseDisplayText } from '@/composables/useShowcaseDisplayText';
import { useShowcaseLocale } from '@/composables/useShowcaseLocale';
import previewStyles from './DataListPreview.module.css';
import { DATA_LIST_INITING_TEXT } from './dataListPagePreviewData';
import {
  DATA_GRID_PAGE_SIZE,
  buildDataGridColumns,
  buildDataGridDemoRows,
  buildDataGridStatisticsItems,
  dataGridAddLabel,
  dataGridEmptyText,
  dataGridFilterFields,
  dataGridMoreActions,
  dataGridMoreLabel,
  dataGridPaginerResults,
  dataGridPaginerTotal,
  dataGridPinLabel,
  dataGridRefreshLabel,
  dataGridSortAscLabel,
  dataGridSortDescLabel,
  dataGridToolbarTitle,
  dataGridPreviewDisplayKey,
  dataGridTotalAmountLabel,
  dataGridTotalFeeLabel,
  dataGridUnpinLabel,
  filterDataGridRows,
  parseDataGridRowCount,
} from './dataGridPreviewData';

const props = defineProps<{
  customize: Record<string, unknown>;
}>();

const { locale } = useShowcaseLocale();
const { display, gallery } = useShowcaseDisplayText();
const filterTranslate = computed(() => createFilterTranslate(locale.value));
function previewText(raw: string) {
  return gallery(dataGridPreviewDisplayKey(raw));
}

const emptyText = computed(() => previewText(dataGridEmptyText));
const toolbarTitle = computed(() => previewText(dataGridToolbarTitle));
const refreshLabel = computed(() => previewText(dataGridRefreshLabel));
const addLabel = computed(() => previewText(dataGridAddLabel));
const moreLabel = computed(() => previewText(dataGridMoreLabel));
const batchLabel = computed(() => previewText('Batch'));
const exportLabel = computed(() => previewText('Export'));
const initingText = computed(() => {
  void locale.value;
  return display(DATA_LIST_INITING_TEXT);
});
const paginerTotal = computed(() => {
  void locale.value;
  if (locale.value === 'zh-CN' || locale.value === 'zh-TW' || locale.value === 'zh-HK') {
    return '共';
  }
  return previewText(dataGridPaginerTotal);
});
const paginerResults = computed(() => {
  void locale.value;
  if (locale.value === 'zh-TW' || locale.value === 'zh-HK') return '條';
  if (locale.value === 'zh-CN') return '条';
  return previewText(dataGridPaginerResults);
});
const pinLabel = computed(() => previewText(dataGridPinLabel));
const unpinLabel = computed(() => previewText(dataGridUnpinLabel));
const sortAscLabel = computed(() => previewText(dataGridSortAscLabel));
const sortDescLabel = computed(() => previewText(dataGridSortDescLabel));

const filterConditions = ref<EgFilterCondition[]>([]);
const currentPage = ref(1);
let refreshTimer: ReturnType<typeof setTimeout> | undefined;

const showBatch = computed(() => Boolean(props.customize.showBatch));
const showExport = computed(() => Boolean(props.customize.showExport));
const showBack = computed(() => Boolean(props.customize.showBack));
const showStatistics = computed(() => Boolean(props.customize.showStatistics));
const selectMode = computed({
  get: () => Boolean(props.customize.selectMode),
  set: (value: boolean) => {
    props.customize.selectMode = value;
  },
});

const columns = computed(() => {
  void locale.value;
  return buildDataGridColumns(props.customize).map((column) => ({
    ...column,
    label: column.label === '#' || !column.label ? column.label : previewText(column.label),
    secondaryLabel: column.secondaryLabel
      ? previewText(column.secondaryLabel)
      : column.secondaryLabel,
  }));
});

const filterFields = computed(() => {
  void locale.value;
  return dataGridFilterFields.map((field) => ({
    ...field,
    label: previewText(field.label),
  }));
});

const actionMode = computed(() => String(props.customize.actionMode ?? 'dual'));
const useActionSlot = computed(() => actionMode.value === 'slot');
const actionSlotText = computed(() => previewText('插槽内容'));

const moreActions = computed(() => {
  void locale.value;
  if (actionMode.value !== 'dual') return [];
  const actions = dataGridMoreActions.map((action) => ({
    ...action,
    label: previewText(action.label),
  }));
  if (String(props.customize.actionCount ?? 'more') === '2') return actions.slice(0, 1);
  return actions;
});

const allRows = computed(() => {
  if (Boolean(props.customize.empty) || Boolean(props.customize.initing)) return [];
  return buildDataGridDemoRows(
    parseDataGridRowCount(props.customize),
    columns.value,
    props.customize,
  );
});

const filteredRows = computed(() =>
  filterDataGridRows(allRows.value, columns.value, filterConditions.value),
);

const pageSize = computed(() =>
  Boolean(props.customize.largeData) ? Math.max(filteredRows.value.length, 1) : DATA_GRID_PAGE_SIZE,
);

const pageCount = computed(() =>
  Math.max(1, Math.ceil(filteredRows.value.length / pageSize.value)),
);

const pagedRows = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value;
  return filteredRows.value.slice(start, start + pageSize.value);
});

const statisticsItems = computed(() => {
  void locale.value;
  return buildDataGridStatisticsItems(filteredRows.value, columns.value, {
    amount: previewText(dataGridTotalAmountLabel),
    fee: previewText(dataGridTotalFeeLabel),
  });
});

const prevDisabled = computed(() => currentPage.value <= 1);
const nextDisabled = computed(() => currentPage.value >= pageCount.value);

function goPrev() {
  if (prevDisabled.value) return;
  currentPage.value -= 1;
}

function goNext() {
  if (nextDisabled.value) return;
  currentPage.value += 1;
}

function onBatchClick() {
  selectMode.value = !selectMode.value;
}

function onRefreshClick() {
  if (refreshTimer !== undefined) {
    clearTimeout(refreshTimer);
    refreshTimer = undefined;
  }
  props.customize.loading = true;
  refreshTimer = window.setTimeout(() => {
    props.customize.loading = false;
    refreshTimer = undefined;
  }, 2000);
}

watch(
  () => Boolean(props.customize.empty),
  (empty) => {
    if (empty) currentPage.value = 1;
  },
);

watch(
  () => Boolean(props.customize.largeData),
  () => {
    currentPage.value = 1;
  },
);

watch(pageCount, (pages) => {
  if (currentPage.value > pages) currentPage.value = pages;
});

watch(filterConditions, () => {
  currentPage.value = 1;
});

onBeforeUnmount(() => {
  if (refreshTimer !== undefined) clearTimeout(refreshTimer);
});
</script>

<template>
  <EgLayout type="empty" show-toolbar show-paginer>
    <template #toolbar>
      <EgToolBar
        :title="toolbarTitle"
        :show-back="showBack"
        :show-section="showBatch"
        show-divider
        frosted
      >
        <template v-if="showBatch" #functional>
          <EgIconProButton :label="batchLabel" @click="onBatchClick">
            <EgIcon name="eds-batch" size="sm" />
          </EgIconProButton>
        </template>
        <template v-if="showBatch" #section>
          <EgFilter
            v-model="filterConditions"
            :fields="filterFields"
            :translate="filterTranslate"
            boundary-selector=".eds-data-grid"
            teleport-to="body"
          />
          <EgIconProButton :label="refreshLabel" @click="onRefreshClick">
            <EgIcon name="eds-arrow-refresh" size="sm" />
          </EgIconProButton>
          <EgIconProButton :label="addLabel">
            <EgIcon name="eds-add" size="sm" />
          </EgIconProButton>
          <EgIconProButton v-if="showExport" :label="exportLabel">
            <EgIcon name="eds-arrow-download" size="sm" />
          </EgIconProButton>
        </template>
        <template v-else #functional>
          <EgFilter
            v-model="filterConditions"
            :fields="filterFields"
            :translate="filterTranslate"
            boundary-selector=".eds-data-grid"
            teleport-to="body"
          />
          <EgIconProButton :label="refreshLabel" @click="onRefreshClick">
            <EgIcon name="eds-arrow-refresh" size="sm" />
          </EgIconProButton>
          <EgIconProButton :label="addLabel">
            <EgIcon name="eds-add" size="sm" />
          </EgIconProButton>
          <EgIconProButton v-if="showExport" :label="exportLabel">
            <EgIcon name="eds-arrow-download" size="sm" />
          </EgIconProButton>
        </template>
      </EgToolBar>
    </template>

    <div :class="previewStyles.listRegion">
      <EgDataGrid
        :columns="columns"
        :rows="pagedRows"
        :empty-text="emptyText"
        :loading="Boolean(customize.loading)"
        :initing="Boolean(customize.initing)"
        :initing-text="initingText"
        v-model:select-mode="selectMode"
        :batch-actions="[{ key: 'archive', label: 'Archive' }]"
        :show-action-column="Boolean(customize.showActionColumn)"
        :freeze-index-column="Boolean(customize.freezeIndexColumn)"
        :freeze-action-column="Boolean(customize.freezeActionColumn)"
        :more-actions="moreActions"
        :refresh-label="refreshLabel"
        :more-label="moreLabel"
        :pin-label="pinLabel"
        :unpin-label="unpinLabel"
        :sort-asc-label="sortAscLabel"
        :sort-desc-label="sortDescLabel"
      >
        <template v-if="useActionSlot" #cell-action>
          <span>{{ actionSlotText }}</span>
        </template>
      </EgDataGrid>
    </div>

    <template #paginer>
      <EgPaginer
        :data-volume-count="String(filteredRows.length)"
        :data-volume-total="paginerTotal"
        :data-volume-results="paginerResults"
        :show-statistics="showStatistics"
        :statistics-items="statisticsItems"
      >
        <EgPaginationGroupButton kind="symbol" :disabled="prevDisabled" @click="goPrev">
          <EgIcon name="eds-arrow-left-mini-ios" fit />
        </EgPaginationGroupButton>
        <EgPaginationGroupButton kind="number" selected :label="String(currentPage)" />
        <EgPaginationGroupButton kind="symbol" :disabled="nextDisabled" @click="goNext">
          <EgIcon name="eds-arrow-right-mini-ios" fit />
        </EgPaginationGroupButton>
      </EgPaginer>
    </template>
  </EgLayout>
</template>
