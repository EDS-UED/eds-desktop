<script setup lang="ts">
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  useSlots,
  watch,
  type ComponentPublicInstance,
} from 'vue';
import { EgDivider } from '../../atoms/divider';
import { EgIcon } from '../../atoms/icons';
import { EgCheckbox } from '../../molecules/toggle';
import { EgBatchBar } from '../batch-bar';
import { formatGroupedNumber } from '../../utils/formatGroupedNumber';
import DataGridActionCell from './DataGridActionCell.vue';
import DataGridCell from './DataGridCell.vue';
import DataGridHeaderCell from './DataGridHeaderCell.vue';
import DataGridScrollBar from './DataGridScrollBar.vue';
import styles from './DataGrid.module.css';
import type {
  DataGridColumn,
  DataGridColumnAlign,
  DataGridItem,
  DataGridBatchAction,
  DataGridRowAction,
  DataGridSortOrder,
} from './types';

defineOptions({ name: 'EgDataGrid' });

const SCROLL_EDGE_EPSILON = 2;
const DEFAULT_COLUMN_WIDTH = 160;
const INDEX_COLUMN_WIDTH = 64;
const SELECT_COLUMN_WIDTH = 64;
const SELECT_COLUMN_ANIM_MS = 300;
const SELECT_CONTENT_SLIDE_PX = 16;
const LOADING_BAR_HEIGHT = 28;
const LOADING_DONE_VISIBLE_MS = 1500;
const LOADING_TRANSITION_MS = 300;
const MIN_COLUMN_WIDTH = 64;
const ACTION_COLUMN_MIN_WIDTH = 60;
const ROW_HEIGHT = 40;
const SELECT_COLUMN: DataGridColumn = {
  key: '__select',
  label: '',
  type: 'select',
  width: SELECT_COLUMN_WIDTH,
  sortable: false,
  pinnable: false,
};

const props = withDefaults(
  defineProps<{
    columns?: DataGridColumn[];
    rows?: DataGridItem[];
    headerHeight?: number;
    emptyText?: string;
    showActionColumn?: boolean;
    freezeIndexColumn?: boolean;
    freezeActionColumn?: boolean;
    moreActions?: DataGridRowAction[];
    batchActions?: DataGridBatchAction[];
    refreshLabel?: string;
    moreLabel?: string;
    pinLabel?: string;
    unpinLabel?: string;
    sortAscLabel?: string;
    sortDescLabel?: string;
    loading?: boolean;
    initing?: boolean;
    initingText?: string;
    selectMode?: boolean;
  }>(),
  {
    columns: () => [],
    rows: () => [],
    headerHeight: 32,
    emptyText: 'No data',
    showActionColumn: true,
    freezeIndexColumn: true,
    freezeActionColumn: true,
    moreActions: () => [],
    batchActions: () => [],
    refreshLabel: 'Refresh',
    moreLabel: 'More',
    pinLabel: '钉在左侧',
    unpinLabel: '取消',
    sortAscLabel: 'Ascending',
    sortDescLabel: 'Descending',
    loading: false,
    initing: false,
    initingText: 'Loading',
    selectMode: false,
  },
);

const emit = defineEmits<{
  'row-click': [row: DataGridItem, index: number];
  'action-refresh': [row: DataGridItem, index: number];
  'action-more': [key: string, row: DataGridItem, index: number];
  'sort-change': [key: string, order: Exclude<DataGridSortOrder, ''>];
  'pin-change': [key: string, pinned: boolean];
  'update:selected-keys': [keys: string[]];
  'update:select-mode': [enabled: boolean];
  'batch-action': [key: string, rows: DataGridItem[]];
}>();

const slots = useSlots() as Record<string, unknown>;
const rootRef = ref<HTMLElement | null>(null);
const scrollRef = ref<HTMLElement | null>(null);
const scrolledX = ref(false);
const scrollLeft = ref(0);
const scrollWidth = ref(0);
const clientWidth = ref(0);
const viewportBodyHeight = ref(0);
const pinnedKeys = ref<Set<string>>(new Set());
const resizedWidths = ref<Record<string, number>>({});
const actionColumnWidth = ref(0);
const sortKey = ref('');
const sortOrder = ref<DataGridSortOrder>('');
const headerRefs = ref<Array<{ resetSort?: () => void } | null>>([]);
const resizingKey = ref('');
const resizeGuideLeft = ref<number | null>(null);
const resizeGuideOffset = ref(0);
let wheelTarget: HTMLElement | null = null;
let resizeObserver: ResizeObserver | null = null;
let resizeStartX = 0;
let resizeStartWidth = 0;
let resizeColumnIndex = -1;
let resizeMinWidth = MIN_COLUMN_WIDTH;

function isIndexColumn(column: DataGridColumn) {
  return column.type === 'index';
}

function isActionColumn(column: DataGridColumn) {
  return column.type === 'action';
}

function isSelectColumn(column: DataGridColumn) {
  return column.type === 'select';
}

function columnPinnable(column: DataGridColumn) {
  if (column.pinnable != null) return column.pinnable;
  return !isIndexColumn(column) && !isActionColumn(column) && !isSelectColumn(column);
}

function columnSortable(column: DataGridColumn) {
  if (column.sortable != null) return column.sortable;
  if (isIndexColumn(column) || isActionColumn(column) || isSelectColumn(column)) return false;
  return column.type === 'amount' || column.type === 'time';
}

function rowSelectKey(row: DataGridItem, index: number) {
  return String(row.id ?? index);
}

const selectedKeys = ref(new Set<string>());
const selectAnimating = ref(false);
const showIniting = ref(false);
const showLoadingBar = ref(false);
const loadingBarExpanded = ref(false);
const loadingBarLeaving = ref(false);
const loadingDoneIcon = ref(false);
let initingTimer: ReturnType<typeof setTimeout> | undefined;
let selectLayoutTimer: ReturnType<typeof setTimeout> | undefined;
let selectionExitTimer: ReturnType<typeof setTimeout> | undefined;
let loadingTimer: ReturnType<typeof setTimeout> | undefined;
let loadingLeaveTimer: ReturnType<typeof setTimeout> | undefined;

watch(
  () => props.initing,
  (value) => {
    if (value) {
      initingTimer = window.setTimeout(() => {
        showIniting.value = true;
      }, 500);
    } else {
      if (initingTimer !== undefined) clearTimeout(initingTimer);
      showIniting.value = false;
    }
  },
  { immediate: true },
);

function clearLoadingLeaveTimer() {
  if (loadingLeaveTimer !== undefined) {
    clearTimeout(loadingLeaveTimer);
    loadingLeaveTimer = undefined;
  }
}

function finishLoadingBarLeave() {
  clearLoadingLeaveTimer();
  showLoadingBar.value = false;
  loadingBarExpanded.value = false;
  loadingBarLeaving.value = false;
  loadingDoneIcon.value = false;
}

function startLoadingBarLeave() {
  clearLoadingLeaveTimer();
  loadingBarLeaving.value = true;
  loadingBarExpanded.value = false;
  loadingLeaveTimer = window.setTimeout(finishLoadingBarLeave, LOADING_TRANSITION_MS);
}

watch(
  () => props.loading,
  async (value, wasLoading) => {
    if (value) {
      if (loadingTimer !== undefined) clearTimeout(loadingTimer);
      clearLoadingLeaveTimer();
      scrollRef.value?.scrollTo({ top: 0, behavior: 'instant' });
      loadingDoneIcon.value = false;
      loadingBarLeaving.value = false;
      showLoadingBar.value = true;
      loadingBarExpanded.value = false;
      await nextTick();
      loadingBarExpanded.value = true;
      return;
    }

    if (!wasLoading) return;

    scrollRef.value?.scrollTo({ top: 0, behavior: 'instant' });
    loadingDoneIcon.value = true;
    loadingTimer = window.setTimeout(() => {
      loadingTimer = undefined;
      startLoadingBarLeave();
    }, LOADING_DONE_VISIBLE_MS);
  },
  { immediate: true },
);

const isScrollLocked = computed(() => props.loading || props.initing);

const selectContentOpacity = computed(() => (props.selectMode ? 1 : 0));
const selectContentTranslateX = computed(
  () => `${props.selectMode ? 0 : -SELECT_CONTENT_SLIDE_PX}px`,
);

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function startSelectLayoutTransition() {
  if (selectLayoutTimer !== undefined) clearTimeout(selectLayoutTimer);
  if (prefersReducedMotion()) {
    selectAnimating.value = false;
    return;
  }
  selectAnimating.value = true;
  selectLayoutTimer = window.setTimeout(() => {
    selectAnimating.value = false;
    selectLayoutTimer = undefined;
    measureScroll();
  }, SELECT_COLUMN_ANIM_MS);
}

function closeSelect() {
  emit('update:select-mode', false);
}

const batchActionLabels = computed(() => props.batchActions.map((action) => action.label));
const batchActionDanger = computed(() => props.batchActions.map((action) => Boolean(action.danger)));

function selectedRows() {
  return displayRows.value.filter((row, index) => isRowSelected(row, index));
}

function onBatchLabelClick(_label: string, index: number) {
  const action = props.batchActions[index];
  if (!action || selectedKeys.value.size === 0) return;
  emit('batch-action', action.key, selectedRows());
}

watch(
  () => props.selectMode,
  (enabled) => {
    startSelectLayoutTransition();
    if (enabled) {
      if (selectionExitTimer !== undefined) {
        clearTimeout(selectionExitTimer);
        selectionExitTimer = undefined;
      }
      return;
    }
    const clearSelection = () => {
      selectedKeys.value = new Set();
      emitSelectedKeys();
      selectionExitTimer = undefined;
    };
    if (prefersReducedMotion()) {
      clearSelection();
      return;
    }
    selectionExitTimer = window.setTimeout(clearSelection, SELECT_COLUMN_ANIM_MS);
  },
);

watch(
  () => props.rows.map((row, index) => rowSelectKey(row, index)).join('|'),
  () => {
    selectedKeys.value = new Set();
  },
);

function emitSelectedKeys() {
  emit('update:selected-keys', [...selectedKeys.value]);
}

function isRowSelected(row: DataGridItem, index: number) {
  return selectedKeys.value.has(rowSelectKey(row, index));
}

function toggleRowSelected(row: DataGridItem, index: number) {
  const key = rowSelectKey(row, index);
  const next = new Set(selectedKeys.value);
  if (next.has(key)) next.delete(key);
  else next.add(key);
  selectedKeys.value = next;
  emitSelectedKeys();
}

const allRowsSelected = computed(() => {
  if (!displayRows.value.length) return false;
  return displayRows.value.every((row, index) => isRowSelected(row, index));
});

const someRowsSelected = computed(() => {
  if (!displayRows.value.length) return false;
  return displayRows.value.some((row, index) => isRowSelected(row, index)) && !allRowsSelected.value;
});

function toggleAllRowsSelected() {
  if (allRowsSelected.value) {
    selectedKeys.value = new Set();
  } else {
    selectedKeys.value = new Set(displayRows.value.map((row, index) => rowSelectKey(row, index)));
  }
  emitSelectedKeys();
}

function onBodyRowClick(row: DataGridItem, index: number) {
  if (props.selectMode) {
    toggleRowSelected(row, index);
    return;
  }
  emit('row-click', row, index);
}

function syncPinnedFromColumns() {
  let pinnedKey = '';
  for (const column of props.columns) {
    if (column.hidden) continue;
    if (!columnPinnable(column)) continue;
    if (column.fixed === 'left' || column.fixed === 'right') pinnedKey = column.key;
  }
  pinnedKeys.value = pinnedKey ? new Set([pinnedKey]) : new Set();
}

function readCssPx(name: string, fallback: number) {
  const el = rootRef.value;
  if (!el) return fallback;
  const parsed = Number.parseFloat(getComputedStyle(el).getPropertyValue(name).trim());
  return Number.isFinite(parsed) ? parsed : fallback;
}

function measureUnconstrainedWidth(el: HTMLElement) {
  const prevWidth = el.style.width;
  const prevMaxWidth = el.style.maxWidth;
  el.style.width = 'max-content';
  el.style.maxWidth = 'none';
  const width = el.scrollWidth;
  el.style.width = prevWidth;
  el.style.maxWidth = prevMaxWidth;
  return width;
}

function measureActionColumnContentTarget(cell: HTMLElement, content: HTMLElement) {
  if (cell.tagName === 'TH') {
    const title = content.querySelector('[class*="headerTitleGroup"]');
    if (title instanceof HTMLElement) return title;
    const label = content.querySelector('[class*="headerText"]');
    if (label instanceof HTMLElement) return label;
  }
  if (content.className.includes('actionCell')) return content;
  return content;
}

function measureActionColumnCellWidth(cell: HTMLElement) {
  const content = cell.firstElementChild;
  if (!(content instanceof HTMLElement)) return 0;
  const target = measureActionColumnContentTarget(cell, content);
  const styles = getComputedStyle(cell);
  const padX =
    (Number.parseFloat(styles.paddingLeft) || 0) +
    (Number.parseFloat(styles.paddingRight) || 0);
  return measureUnconstrainedWidth(target) + padX;
}

function measureActionColumnWidth() {
  let measured = 0;
  const root = rootRef.value;
  if (root) {
    root.querySelectorAll('thead th, tbody td').forEach((cell) => {
      if (!(cell instanceof HTMLElement)) return;
      if (!cell.className.includes('actionColumn')) return;
      if (cell.className.includes('fillerCell')) return;
      measured = Math.max(measured, measureActionColumnCellWidth(cell));
    });
  }
  if (measured <= 0) return;
  const next = Math.max(ACTION_COLUMN_MIN_WIDTH, measured);
  if (actionColumnWidth.value !== next) actionColumnWidth.value = next;
}

function columnResizable(column: DataGridColumn) {
  return !isActionColumn(column) && !isSelectColumn(column);
}

syncPinnedFromColumns();

watch(
  () => props.columns.map((column) => `${column.key}:${column.fixed ?? ''}:${column.hidden ? 1 : 0}`).join('|'),
  () => {
    syncPinnedFromColumns();
  },
);

const visibleColumns = computed((): DataGridColumn[] => {
  const columns = props.columns.filter((column) => !column.hidden);
  const resolved = columns.map((column) => {
    const type = column.type;
    let fixed = column.fixed;
    if (type === 'index' && props.freezeIndexColumn) fixed = 'left';
    if (type === 'action' && props.freezeActionColumn) fixed = 'right';
    if (type !== 'index' && type !== 'action' && pinnedKeys.value.has(column.key)) {
      fixed = column.fixed === 'right' ? 'right' : 'left';
    }
    if (type !== 'index' && type !== 'action' && !pinnedKeys.value.has(column.key)) {
      fixed = undefined;
    }
    if (type === 'action' && !props.showActionColumn) {
      return { ...column, hidden: true, fixed };
    }
    return { ...column, type, fixed };
  }).filter((column) => !column.hidden && (column.type !== 'action' || props.showActionColumn));

  const indexColumns = resolved.filter((column) => isIndexColumn(column));
  const actionColumns = resolved.filter((column) => isActionColumn(column));
  const dataColumns = resolved.filter((column) => !isIndexColumn(column) && !isActionColumn(column));
  const pinnedLeft = dataColumns.filter(
    (column) => pinnedKeys.value.has(column.key) && column.fixed !== 'right',
  );
  const pinnedRight = dataColumns.filter(
    (column) => pinnedKeys.value.has(column.key) && column.fixed === 'right',
  );
  const unpinned = dataColumns.filter((column) => !pinnedKeys.value.has(column.key));
  const selectColumns = [
    { ...SELECT_COLUMN, fixed: props.freezeIndexColumn ? 'left' as const : undefined },
  ];
  return [...selectColumns, ...indexColumns, ...pinnedLeft, ...unpinned, ...pinnedRight, ...actionColumns];
});

function columnWidth(column: DataGridColumn): number {
  const resized = resizedWidths.value[column.key];
  if (resized && resized > 0) return resized;
  if (column.type === 'index') {
    return Math.max(INDEX_COLUMN_WIDTH, column.width && column.width > 0 ? column.width : INDEX_COLUMN_WIDTH);
  }
  if (column.type === 'select') return props.selectMode ? SELECT_COLUMN_WIDTH : 0;
  if (column.type === 'action') return actionColumnWidth.value;
  if (column.width && column.width > 0) return column.width;
  return DEFAULT_COLUMN_WIDTH;
}

const lastLeftPinnedIndex = computed(() => {
  let last = -1;
  visibleColumns.value.forEach((column, index) => {
    if (
      column.fixed === 'left' &&
      !isIndexColumn(column) &&
      pinnedKeys.value.has(column.key)
    ) {
      last = index;
    }
  });
  return last;
});

const tableWidth = computed(() =>
  visibleColumns.value.reduce((sum, column) => sum + columnWidth(column), 0),
);

const leftOffsets = computed(() => {
  const offsets: number[] = [];
  let acc = 0;
  visibleColumns.value.forEach((column, index) => {
    offsets[index] = acc;
    if (column.fixed === 'left') acc += columnWidth(column);
  });
  return offsets;
});

const rightOffsets = computed(() => {
  const offsets: number[] = Array(visibleColumns.value.length).fill(0);
  let acc = 0;
  for (let index = visibleColumns.value.length - 1; index >= 0; index -= 1) {
    const column = visibleColumns.value[index];
    offsets[index] = acc;
    if (column.fixed === 'right') acc += columnWidth(column);
  }
  return offsets;
});

function resolveAlign(
  align: DataGridColumnAlign | undefined,
  type: DataGridColumn['type'],
  header: boolean,
): DataGridColumnAlign {
  if (type === 'action') return 'center';
  if (type === 'status' || type === 'select') return align ?? 'center';
  return align ?? 'left';
}

function alignClass(align: DataGridColumnAlign | undefined, type: DataGridColumn['type'], header: boolean) {
  const resolved = resolveAlign(align, type, header);
  if (resolved === 'center') return styles.alignCenter;
  if (resolved === 'right') return styles.alignRight;
  return styles.alignLeft;
}

function cellStyle(index: number) {
  const column = visibleColumns.value[index];
  const style: Record<string, string> = {
    width: `${columnWidth(column)}px`,
    minWidth: `${columnWidth(column)}px`,
    maxWidth: `${columnWidth(column)}px`,
  };
  if (column.fixed === 'left') style.left = `${leftOffsets.value[index]}px`;
  if (column.fixed === 'right') style.right = `${rightOffsets.value[index]}px`;
  return style;
}

function isFrozenColumn(column: DataGridColumn) {
  return Boolean(column.fixed) || isIndexColumn(column) || isActionColumn(column) || isSelectColumn(column);
}

function cellClass(index: number, header: boolean) {
  const column = visibleColumns.value[index];
  return [
    header ? styles.headerCell : styles.bodyCell,
    'motion-ease',
    'is-paint',
    alignClass(column.align, column.type, header),
    isIndexColumn(column) && styles.indexColumn,
    isSelectColumn(column) && styles.selectColumn,
    isActionColumn(column) && styles.actionColumn,
    column.fixed === 'left' && styles.fixedLeft,
    column.fixed === 'right' && styles.fixedRight,
    isFrozenColumn(column) && styles.frozenCell,
    index === lastLeftPinnedIndex.value && styles.fixedLeftEdge,
  ];
}

function readSortValue(row: DataGridItem, column: DataGridColumn): string | number {
  const value = row[column.key];
  if (value == null) return '';
  if (typeof value === 'number') return value;
  if (typeof value === 'string') return value;
  if (typeof value === 'object' && !Array.isArray(value)) {
    const record = value as Record<string, unknown>;
    if (record.value != null && (typeof record.value === 'number' || typeof record.value === 'string')) {
      const numeric = Number(record.value);
      return Number.isFinite(numeric) ? numeric : String(record.value);
    }
    if (typeof record.label === 'string') return record.label;
    if (typeof record.text === 'string') return record.text;
    if (typeof record.name === 'string') return record.name;
  }
  return String(value);
}

const displayRows = computed(() => {
  if (!sortKey.value || !sortOrder.value) return props.rows;
  const column = visibleColumns.value.find((item) => item.key === sortKey.value);
  if (!column) return props.rows;
  const direction = sortOrder.value === 'desc' ? -1 : 1;
  return [...props.rows].sort((left, right) => {
    const a = readSortValue(left, column);
    const b = readSortValue(right, column);
    if (typeof a === 'number' && typeof b === 'number') return (a - b) * direction;
    return String(a).localeCompare(String(b), undefined, { numeric: true }) * direction;
  });
});

const loadingDoneCount = computed(() => formatGroupedNumber(displayRows.value.length));

function setHeaderRef(el: Element | ComponentPublicInstance | null, index: number) {
  headerRefs.value[index] = (el as { resetSort?: () => void } | null) ?? null;
}

function onSortChange(columnIndex: number, order: Exclude<DataGridSortOrder, ''>) {
  headerRefs.value.forEach((cell, index) => {
    if (index !== columnIndex) cell?.resetSort?.();
  });
  const column = visibleColumns.value[columnIndex];
  sortKey.value = column?.key ?? '';
  sortOrder.value = order;
  if (column) emit('sort-change', column.key, order);
}

function onPinToggle(column: DataGridColumn) {
  const pinned = !pinnedKeys.value.has(column.key);
  if (pinned) {
    for (const previous of pinnedKeys.value) {
      if (previous !== column.key) emit('pin-change', previous, false);
    }
    pinnedKeys.value = new Set([column.key]);
  } else {
    pinnedKeys.value = new Set();
  }
  emit('pin-change', column.key, pinned);
}

function updateResizeGuide(columnIndex: number) {
  const root = rootRef.value;
  const header = root?.querySelectorAll('thead th')[columnIndex] as HTMLElement | undefined;
  if (!root || !header) {
    resizeGuideLeft.value = null;
    return;
  }
  const rootRect = root.getBoundingClientRect();
  const headerRect = header.getBoundingClientRect();
  const left = headerRect.right - rootRect.left;
  resizeGuideOffset.value = left;
  resizeGuideLeft.value = left;
}

function onResizeHandleEnter(columnIndex: number) {
  if (resizingKey.value) return;
  updateResizeGuide(columnIndex);
}

function onResizeHandleLeave() {
  if (resizingKey.value) return;
  resizeGuideLeft.value = null;
}

function onResizePointerMove(event: PointerEvent) {
  if (!resizingKey.value) return;
  const next = Math.max(resizeMinWidth, resizeStartWidth + (event.clientX - resizeStartX));
  resizedWidths.value = { ...resizedWidths.value, [resizingKey.value]: next };
  measureScroll();
  requestAnimationFrame(() => {
    updateResizeGuide(resizeColumnIndex);
  });
}

function onResizePointerUp() {
  resizingKey.value = '';
  resizeColumnIndex = -1;
  resizeGuideLeft.value = null;
  window.removeEventListener('pointermove', onResizePointerMove);
  window.removeEventListener('pointerup', onResizePointerUp);
  window.removeEventListener('pointercancel', onResizePointerUp);
}

function onResizePointerDown(event: PointerEvent, column: DataGridColumn, columnIndex: number) {
  resizingKey.value = column.key;
  resizeColumnIndex = columnIndex;
  resizeStartX = event.clientX;
  resizeStartWidth = columnWidth(column);
  resizeMinWidth = isIndexColumn(column) ? INDEX_COLUMN_WIDTH : MIN_COLUMN_WIDTH;
  updateResizeGuide(columnIndex);
  window.addEventListener('pointermove', onResizePointerMove);
  window.addEventListener('pointerup', onResizePointerUp);
  window.addEventListener('pointercancel', onResizePointerUp);
}

function measureScroll() {
  const region = scrollRef.value;
  if (!region) return;
  scrollLeft.value = region.scrollLeft;
  scrollWidth.value = region.scrollWidth;
  clientWidth.value = region.clientWidth;
  const style = getComputedStyle(region);
  const padTop = Number.parseFloat(style.paddingTop) || 0;
  const padBottom = Number.parseFloat(style.paddingBottom) || 0;
  viewportBodyHeight.value = Math.max(
    0,
    region.clientHeight - padTop - padBottom - props.headerHeight,
  );
  scrolledX.value = region.scrollLeft > SCROLL_EDGE_EPSILON;
}

const fillerRemain = computed(() => {
  if (!displayRows.value.length) return 0;
  const loadingH = showLoadingBar.value ? LOADING_BAR_HEIGHT : 0;
  return viewportBodyHeight.value - displayRows.value.length * ROW_HEIGHT - loadingH;
});

const fillerRowCount = computed(() => {
  if (fillerRemain.value <= 0) return 0;
  return Math.floor(fillerRemain.value / ROW_HEIGHT);
});

const fillerRemainderHeight = computed(() => {
  if (fillerRemain.value <= 0) return 0;
  return fillerRemain.value % ROW_HEIGHT;
});

function fillerCellStyle(index: number, height?: number) {
  const style = { ...cellStyle(index) };
  if (height != null && height > 0) style.height = `${height}px`;
  return style;
}

function onScroll() {
  const region = scrollRef.value;
  if (!region) return;
  clampScroll(region);
  measureScroll();
}

function onScrollBarChange(nextLeft: number) {
  const region = scrollRef.value;
  if (!region) return;
  region.scrollLeft = nextLeft;
  measureScroll();
}

function clampScroll(region: HTMLElement) {
  const maxScrollTop = Math.max(0, region.scrollHeight - region.clientHeight);
  if (region.scrollTop < 0) region.scrollTop = 0;
  else if (region.scrollTop > maxScrollTop) region.scrollTop = maxScrollTop;
}

function onWheel(event: WheelEvent) {
  const region = scrollRef.value;
  if (!region) return;

  const maxScrollTop = region.scrollHeight - region.clientHeight;
  const maxScrollLeft = region.scrollWidth - region.clientWidth;
  const vertical = Math.abs(event.deltaY) >= Math.abs(event.deltaX);

  if (vertical) {
    if (isScrollLocked.value) {
      event.preventDefault();
      return;
    }
    if (maxScrollTop <= 0) return;
    const atTop = region.scrollTop <= 0;
    const atBottom = region.scrollTop >= maxScrollTop - SCROLL_EDGE_EPSILON;
    if ((event.deltaY < 0 && atTop) || (event.deltaY > 0 && atBottom)) {
      event.preventDefault();
    }
    return;
  }

  if (maxScrollLeft <= 0) return;
  const atLeft = region.scrollLeft <= 0;
  const atRight = region.scrollLeft >= maxScrollLeft - SCROLL_EDGE_EPSILON;
  if ((event.deltaX < 0 && atLeft) || (event.deltaX > 0 && atRight)) {
    event.preventDefault();
  }
}

function bindWheel() {
  const region = scrollRef.value;
  if (!region || region === wheelTarget) return;
  wheelTarget?.removeEventListener('wheel', onWheel);
  wheelTarget = region;
  region.addEventListener('wheel', onWheel, { passive: false });
}

function unbindWheel() {
  wheelTarget?.removeEventListener('wheel', onWheel);
  wheelTarget = null;
}

function bindResize() {
  const region = scrollRef.value;
  if (!region) return;
  resizeObserver?.disconnect();
  resizeObserver = new ResizeObserver(() => {
    measureScroll();
  });
  resizeObserver.observe(region);
  const table = region.querySelector('table');
  if (table) resizeObserver.observe(table);
}

onMounted(() => {
  bindWheel();
  bindResize();
  measureActionColumnWidth();
  measureScroll();
  void nextTick(() => {
    measureActionColumnWidth();
    measureScroll();
  });
});

onBeforeUnmount(() => {
  unbindWheel();
  onResizePointerUp();
  resizeObserver?.disconnect();
  resizeObserver = null;
  if (initingTimer !== undefined) clearTimeout(initingTimer);
  if (selectLayoutTimer !== undefined) clearTimeout(selectLayoutTimer);
  if (selectionExitTimer !== undefined) clearTimeout(selectionExitTimer);
  if (loadingTimer !== undefined) clearTimeout(loadingTimer);
  clearLoadingLeaveTimer();
});

watch(scrollRef, () => {
  bindWheel();
  bindResize();
  measureScroll();
});

watch([visibleColumns, displayRows, tableWidth, showLoadingBar], () => {
  measureScroll();
});

watch([visibleColumns, displayRows, showLoadingBar], () => {
  void nextTick(() => {
    measureActionColumnWidth();
  });
});

watch(
  () => [
    props.moreActions.length,
    props.moreActions.map((action) => action.key).join('|'),
    Boolean(slots['cell-action']),
  ],
  () => {
    void nextTick(() => {
      measureActionColumnWidth();
    });
  },
);

watch(
  () => props.columns.map((column) => `${column.key}:${column.width ?? ''}`).join('|'),
  () => {
    const keys = new Set(props.columns.map((column) => column.key));
    const next: Record<string, number> = {};
    for (const [key, width] of Object.entries(resizedWidths.value)) {
      if (keys.has(key)) next[key] = width;
    }
    resizedWidths.value = next;
  },
);

function hasCellSlot(column: DataGridColumn) {
  return Boolean(slots[`cell-${column.key}`] || slots.cell);
}

function hasHeaderSlot(column: DataGridColumn) {
  return Boolean(slots[`header-${column.key}`]);
}
</script>

<template>
  <div
    ref="rootRef"
    class="eds-data-grid"
    :class="[styles.root, props.selectMode && styles.rootSelectMode, resizingKey && styles.rootResizing]"
    :style="{
      '--eds-data-grid-header-height': `${headerHeight}px`,
      '--eds-data-grid-select-column-width': `${SELECT_COLUMN_WIDTH}px`,
      '--eds-data-grid-select-content-opacity': String(selectContentOpacity),
      '--eds-data-grid-select-content-translate-x': selectContentTranslateX,
    }"
  >
    <Transition
      :enter-active-class="styles.operationBarEnterActive"
      :leave-active-class="styles.operationBarLeaveActive"
      :enter-from-class="styles.operationBarEnterFrom"
      :enter-to-class="styles.operationBarEnterTo"
      :leave-from-class="styles.operationBarLeaveFrom"
      :leave-to-class="styles.operationBarLeaveTo"
    >
      <div
        v-if="selectMode"
        :class="styles.operationBar"
      >
        <EgBatchBar
          :selected-count="selectedKeys.size"
          count-suffix="selected"
          :labels="batchActionLabels.length ? batchActionLabels : undefined"
          :label-danger="batchActionLabels.length ? batchActionDanger : undefined"
          @dismiss="closeSelect"
          @label-click="onBatchLabelClick"
        >
          <template v-if="!batchActionLabels.length" #actions></template>
        </EgBatchBar>
      </div>
    </Transition>

    <div
      ref="scrollRef"
      :class="[styles.scroll, isScrollLocked && styles.scrollLocked]"
      @scroll="onScroll"
    >
      <table
        :class="[styles.table, selectAnimating && styles.tableSelectShift]"
        :style="{ width: `${Math.max(tableWidth, 0)}px` }"
      >
        <colgroup>
          <col
            v-for="column in visibleColumns"
            :key="`col-${column.key}`"
            :class="isSelectColumn(column) && styles.layoutColumn"
            :style="{ width: `${columnWidth(column)}px` }"
          />
        </colgroup>
        <thead>
          <tr>
            <th
              v-for="(column, columnIndex) in visibleColumns"
              :key="`head-${column.key}`"
              :class="cellClass(columnIndex, true)"
              :style="cellStyle(columnIndex)"
            >
              <slot
                v-if="hasHeaderSlot(column)"
                :name="`header-${column.key}`"
                :column="column"
              />
              <div
                v-else-if="column.type === 'select'"
                :class="styles.selectCell"
                @click.stop
              >
                <EgCheckbox
                  :model-value="allRowsSelected"
                  :indeterminate="someRowsSelected"
                  @update:model-value="toggleAllRowsSelected"
                />
              </div>
              <DataGridHeaderCell
                v-else
                :ref="(el) => setHeaderRef(el, columnIndex)"
                :label="column.label"
                :secondary-label="column.secondaryLabel"
                :sortable="columnSortable(column)"
                :pinnable="columnPinnable(column)"
                :pinned="columnPinnable(column) && pinnedKeys.has(column.key)"
                :align="resolveAlign(column.align, column.type, true)"
                :pin-label="pinLabel"
                :unpin-label="unpinLabel"
                :sort-asc-label="sortAscLabel"
                :sort-desc-label="sortDescLabel"
                @sort-change="(order) => onSortChange(columnIndex, order)"
                @pin-toggle="onPinToggle(column)"
              />
              <span
                v-if="columnResizable(column)"
                :class="[
                  styles.resizeHandle,
                  resizingKey === column.key && styles.resizeHandleActive,
                ]"
                @pointerdown.stop.prevent="onResizePointerDown($event, column, columnIndex)"
                @pointerenter="onResizeHandleEnter(columnIndex)"
                @pointerleave="onResizeHandleLeave"
              />
            </th>
          </tr>
        </thead>
        <tbody v-if="displayRows.length">
          <tr
            :class="[styles.loadingRow, showLoadingBar && styles.loadingRowVisible]"
          >
            <td
              :colspan="visibleColumns.length"
              :class="styles.loadingCell"
            >
              <div
                :class="[
                  styles.loadingSlot,
                  loadingBarExpanded && styles.loadingSlotExpanded,
                  loadingBarLeaving && styles.loadingSlotLeaving,
                ]"
              >
                <div
                  :class="styles.loadingInner"
                  :style="{ width: clientWidth > 0 ? `${clientWidth}px` : '100%' }"
                >
                  <div v-if="loadingDoneIcon" :class="styles.loadingDone">
                    <EgIcon name="eds-tick" size="sm" :class="styles.loadingDoneIcon" />
                    <span :class="styles.loadingDoneText">
                      已加载
                      <span :class="styles.loadingDoneCount">{{ loadingDoneCount }}</span>
                      条数据
                    </span>
                  </div>
                  <EgIcon
                    v-else-if="showLoadingBar"
                    :class="styles.loadingSpin"
                    name="eds-load"
                    size="sm"
                  />
                </div>
              </div>
            </td>
          </tr>
          <tr
            v-for="(row, rowIndex) in displayRows"
            :key="String(row.id ?? rowIndex)"
            :class="styles.bodyRow"
            @click="onBodyRowClick(row, rowIndex)"
          >
            <td
              v-for="(column, columnIndex) in visibleColumns"
              :key="`cell-${column.key}-${rowIndex}`"
              :class="cellClass(columnIndex, false)"
              :style="cellStyle(columnIndex)"
            >
              <slot
                v-if="hasCellSlot(column)"
                :name="slots[`cell-${column.key}`] ? `cell-${column.key}` : 'cell'"
                :row="row"
                :column="column"
                :row-index="rowIndex"
              />
              <div
                v-else-if="column.type === 'select'"
                :class="styles.selectCell"
                @click.stop
              >
                <EgCheckbox
                  :model-value="isRowSelected(row, rowIndex)"
                  @update:model-value="toggleRowSelected(row, rowIndex)"
                />
              </div>
              <DataGridActionCell
                v-else-if="column.type === 'action'"
                :refresh-label="refreshLabel"
                :more-label="moreLabel"
                :more-actions="moreActions"
                @refresh="emit('action-refresh', row, rowIndex)"
                @more-click="emit('action-more', $event, row, rowIndex)"
              />
              <DataGridCell
                v-else
                :column="column"
                :row="row"
                :row-index="rowIndex"
              />
            </td>
          </tr>
          <tr
            v-for="fillerIndex in fillerRowCount"
            :key="`filler-${fillerIndex}`"
            :class="styles.fillerRow"
          >
            <td
              v-for="(column, columnIndex) in visibleColumns"
              :key="`filler-${column.key}-${fillerIndex}`"
              :class="[cellClass(columnIndex, false), styles.fillerCell]"
              :style="fillerCellStyle(columnIndex)"
            />
          </tr>
          <tr
            v-if="fillerRemainderHeight > 0"
            :class="[styles.fillerRow, styles.fillerRowPartial]"
            :style="{ height: `${fillerRemainderHeight}px` }"
          >
            <td
              v-for="(column, columnIndex) in visibleColumns"
              :key="`filler-remain-${column.key}`"
              :class="[cellClass(columnIndex, false), styles.fillerCell]"
              :style="fillerCellStyle(columnIndex, fillerRemainderHeight)"
            />
          </tr>
        </tbody>
      </table>
    </div>

    <EgDivider type="module" direction="horizontal" :class="styles.scrollBarDivider" />

    <DataGridScrollBar
      :scroll-left="scrollLeft"
      :scroll-width="scrollWidth"
      :client-width="clientWidth"
      @update:scroll-left="onScrollBarChange"
    />

    <div v-if="showIniting" :class="styles.initing">
      <div :class="styles.initingContent">
        <EgIcon :class="styles.initingIcon" name="eds-load" size="md" />
        <div :class="styles.initingText">{{ initingText }}</div>
      </div>
    </div>

    <div v-if="!loading && !initing && !displayRows.length" :class="styles.empty">
      <slot name="empty">
        <div :class="styles.emptyInner">
          <EgIcon :class="styles.emptyIcon" name="eds-business-7" fit />
          <div :class="styles.emptyText">{{ emptyText }}</div>
        </div>
      </slot>
    </div>

    <div
      class="motion-ease is-paint-fade"
      :class="[styles.resizeGuide, resizeGuideLeft != null && styles.resizeGuideVisible]"
      :style="{ left: `${resizeGuideOffset}px` }"
      aria-hidden="true"
    />
  </div>
</template>
