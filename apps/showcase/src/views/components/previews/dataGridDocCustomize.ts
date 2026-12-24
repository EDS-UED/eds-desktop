import type { DocCustomizeControl, DocPropRow } from '@/views/shared/componentDoc/types';
import { showcaseText } from '@/data/showcasePropLabels';
import {
  DATA_GRID_COLUMN_TYPE_META,
  DATA_GRID_DEFAULT_MIDDLE_TYPES,
  DATA_GRID_DEFAULT_ROW_COUNT,
  DATA_GRID_MAX_MIDDLE_COLUMNS,
  dataGridColumnTypeOptions,
  defaultDataGridColumnAlign,
  defaultDataGridColumnSortable,
  isDataGridDefaultColumnLabel,
  isDataGridKnownColumnWidth,
  parseDataGridColumnType,
} from './dataGridPreviewData';

export const dataGridCustomizeDefaults = {
  dataVolume: String(DATA_GRID_DEFAULT_ROW_COUNT),
  initing: false,
  loading: false,
  empty: false,
  selectMode: false,
  showBatch: true,
  showExport: true,
  showBack: false,
  showStatistics: false,
  columnCount: String(DATA_GRID_DEFAULT_MIDDLE_TYPES.length),
  showActionColumn: true,
  actionCount: 'more',
  freezeIndexColumn: true,
  freezeActionColumn: true,
  columnSettingIndex: '1',
  ...Object.fromEntries(
    Array.from({ length: DATA_GRID_MAX_MIDDLE_COLUMNS }, (_, offset) => {
      const index = offset + 1;
      const type = DATA_GRID_DEFAULT_MIDDLE_TYPES[index - 1] ?? 'ip';
      const meta = DATA_GRID_COLUMN_TYPE_META[type];
      return [
        [`columnType${index}`, type],
        [`columnLabel${index}`, meta.label],
        [`columnWidth${index}`, String(meta.width)],
        [`columnFixed${index}`, 'none'],
        [`columnAlign${index}`, defaultDataGridColumnAlign(type)],
        [`columnSortable${index}`, defaultDataGridColumnSortable(type)],
      ];
    }).flat(),
  ),
};

const columnCountOptions = Array.from({ length: DATA_GRID_MAX_MIDDLE_COLUMNS }, (_, offset) => {
  const value = String(offset + 1);
  return { value, label: value };
});

const columnFixedOptions = [
  { value: 'none', label: showcaseText('None', '不固定') },
  { value: 'left', label: showcaseText('Left', '左侧') },
  { value: 'right', label: showcaseText('Right', '右侧') },
];

const columnAlignOptions = [
  { value: 'left', label: showcaseText('Left', '左') },
  { value: 'center', label: showcaseText('Center', '中') },
  { value: 'right', label: showcaseText('Right', '右') },
];

export const dataGridCustomizeControls: DocCustomizeControl[] = [
  { kind: 'text', key: 'dataVolume', label: showcaseText('Data volume', '数据量') },
  { kind: 'boolean', key: 'initing', label: showcaseText('Initializing', '初始化') },
  { kind: 'boolean', key: 'loading', label: showcaseText('Loading', '加载中') },
  { kind: 'boolean', key: 'empty', label: showcaseText('Empty data', '空数据') },
  {
    kind: 'boolean',
    key: 'selectMode',
    label: showcaseText('Multiple Selection Mode', '多选模式'),
    visibleWhen: (state) => Boolean(state.showBatch),
  },
  { kind: 'boolean', key: 'showBatch', label: showcaseText('Batch', '批处理') },
  { kind: 'boolean', key: 'showExport', label: showcaseText('Export', '导出') },
  { kind: 'boolean', key: 'showBack', label: showcaseText('Back', '返回') },
  { kind: 'boolean', key: 'showStatistics', label: showcaseText('Statistics area', '统计区') },
  {
    kind: 'select',
    key: 'columnCount',
    label: showcaseText('Columns', '列数'),
    options: columnCountOptions,
  },
  {
    kind: 'boolean',
    key: 'showActionColumn',
    label: showcaseText('Action column', '操作栏'),
  },
  {
    kind: 'select',
    key: 'actionCount',
    label: showcaseText('Action items', '操作项'),
    options: [
      { value: '2', label: '2' },
      { value: 'more', label: showcaseText('More', '更多') },
    ],
    visibleWhen: (state) => Boolean(state.showActionColumn),
  },
  {
    kind: 'boolean',
    key: 'freezeIndexColumn',
    label: showcaseText('Freeze index', '固定序号列'),
  },
  {
    kind: 'boolean',
    key: 'freezeActionColumn',
    label: showcaseText('Freeze action', '固定操作栏'),
    visibleWhen: (state) => Boolean(state.showActionColumn),
  },
];

const columnSettingIndexOptions = Array.from(
  { length: DATA_GRID_MAX_MIDDLE_COLUMNS },
  (_, offset) => {
    const index = offset + 1;
    return { value: String(index), label: String(index) };
  },
);

export const dataGridColumnSettingControls: DocCustomizeControl[] = [
  {
    kind: 'select',
    key: 'columnSettingIndex',
    label: showcaseText('Column', '列'),
    options: columnSettingIndexOptions,
    row: 0,
  },
  ...Array.from({ length: DATA_GRID_MAX_MIDDLE_COLUMNS }, (_, offset) => {
    const index = offset + 1;
    const visibleWhen = (state: Record<string, unknown>) =>
      String(state.columnSettingIndex ?? '1') === String(index) &&
      index <= Number(state.columnCount ?? DATA_GRID_DEFAULT_MIDDLE_TYPES.length);

    return [
      {
        kind: 'select' as const,
        key: `columnType${index}`,
        label: showcaseText('Sources of Data Used', '数据来源'),
        options: dataGridColumnTypeOptions,
        row: 1,
        visibleWhen,
      },
      {
        kind: 'text' as const,
        key: `columnLabel${index}`,
        label: showcaseText('Header', '表头'),
        row: 1,
        visibleWhen,
      },
      {
        kind: 'text' as const,
        key: `columnWidth${index}`,
        label: showcaseText('Width', '列宽'),
        placeholder: '160',
        row: 2,
        visibleWhen,
      },
      {
        kind: 'select' as const,
        key: `columnFixed${index}`,
        label: showcaseText('Freeze', '固定列'),
        options: columnFixedOptions,
        row: 2,
        visibleWhen,
      },
      {
        kind: 'select' as const,
        key: `columnAlign${index}`,
        label: showcaseText('Alignment', '对齐方式'),
        options: columnAlignOptions,
        row: 2,
        visibleWhen,
      },
      {
        kind: 'boolean' as const,
        key: `columnSortable${index}`,
        label: showcaseText('Sort', '排序'),
        row: 3,
        visibleWhen,
      },
    ];
  }).flat(),
];

export const dataGridPropRows: DocPropRow[] = [
  { name: 'columns', type: 'DataGridColumn[]', defaultValue: '[]', description: showcaseText('Column definitions.', '列定义。') },
  { name: 'rows', type: 'DataGridItem[]', defaultValue: '[]', description: showcaseText('Row data.', '行数据。') },
  { name: 'headerHeight', type: 'number', defaultValue: '32', description: showcaseText('Header height (px).', '表头高度（px）。') },
  { name: 'rowHeight', type: 'number', defaultValue: '40', description: showcaseText('Row height (px).', '行高（px）。') },
  { name: 'emptyText', type: 'string', defaultValue: "'No data'", description: showcaseText('Empty status copy.', '空状态文案。') },
  { name: 'showActionColumn', type: 'boolean', defaultValue: 'true', description: showcaseText('Show the action column.', '是否显示操作栏。') },
  { name: 'freezeIndexColumn', type: 'boolean', defaultValue: 'true', description: showcaseText('Freeze the index column on the left.', '左侧固定序号列。') },
  { name: 'freezeActionColumn', type: 'boolean', defaultValue: 'true', description: showcaseText('Freeze the action column on the right.', '右侧固定操作栏。') },
  { name: 'moreActions', type: 'DataGridRowAction[]', defaultValue: '[]', description: showcaseText('Action column more-menu items.', '操作栏更多菜单项。') },
  { name: 'loading', type: 'boolean', defaultValue: 'false', description: showcaseText('Show the loading state.', '是否显示加载中。') },
  { name: 'initing', type: 'boolean', defaultValue: 'false', description: showcaseText('Show the initializing state.', '是否显示初始化。') },
  { name: 'selectMode', type: 'boolean', defaultValue: 'false', description: showcaseText('Enable row multi-select.', '是否开启多选模式。') },
];

export const dataGridSlotRows: DocPropRow[] = [
  { name: 'cell', type: 'slot', defaultValue: '-', description: showcaseText('Fallback cell slot.', '单元格默认插槽。') },
  { name: 'cell-{key}', type: 'slot', defaultValue: '-', description: showcaseText('Per-column cell slot.', '按列 key 的单元格插槽。') },
  { name: 'header-{key}', type: 'slot', defaultValue: '-', description: showcaseText('Per-column header slot.', '按列 key 的表头插槽。') },
];

export const dataGridEventRows: DocPropRow[] = [
  { name: 'row-click', type: '(row, index) => void', defaultValue: '-', description: showcaseText('Row click.', '点击行。') },
  { name: 'action-refresh', type: '(row, index) => void', defaultValue: '-', description: showcaseText('Action refresh click.', '操作栏刷新。') },
  { name: 'action-more', type: '(key, row, index) => void', defaultValue: '-', description: showcaseText('Action more-menu item click.', '操作栏更多菜单点击。') },
  { name: 'sort-change', type: '(key, order) => void', defaultValue: '-', description: showcaseText('Header sort change.', '表头排序变化。') },
  { name: 'pin-change', type: '(key, pinned) => void', defaultValue: '-', description: showcaseText('Header pin toggle.', '表头固定列切换。') },
];

export function syncDataGridColumnTypeDefaults(state: Record<string, unknown>) {
  for (let index = 1; index <= DATA_GRID_MAX_MIDDLE_COLUMNS; index += 1) {
    const type = parseDataGridColumnType(state[`columnType${index}`]);
    const meta = DATA_GRID_COLUMN_TYPE_META[type];
    const label = String(state[`columnLabel${index}`] ?? '').trim();
    if (isDataGridDefaultColumnLabel(label)) {
      state[`columnLabel${index}`] = meta.label;
    }
    const width = String(state[`columnWidth${index}`] ?? '').trim();
    if (!width || isDataGridKnownColumnWidth(width)) {
      state[`columnWidth${index}`] = String(meta.width);
    }
    state[`columnSortable${index}`] = defaultDataGridColumnSortable(type);
    if (state[`columnAlign${index}`] == null || state[`columnAlign${index}`] === '') {
      state[`columnAlign${index}`] = defaultDataGridColumnAlign(type);
    }
  }
}
