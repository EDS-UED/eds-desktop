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
  dataGridStatusSourceOptions,
  isDataGridAddressTagColumn,
  isDataGridCustomColumn,
  isDataGridDefaultColumnLabel,
  isDataGridInitiatorColumn,
  isDataGridKnownColumnWidth,
  isDataGridStatusColumn,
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
  actionMode: 'dual',
  actionCount: 'more',
  freezeIndexColumn: true,
  freezeActionColumn: true,
  largeData: false,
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
        [`columnLeftTag${index}`, true],
        [`columnRightTag${index}`, false],
        [`columnInitiatorApi${index}`, false],
        [`columnStatusSource${index}`, 'follow'],
        [`columnCustomHeaderText${index}`, false],
        [`columnCustomSingleHeader${index}`, false],
        [`columnCustomDualHeader${index}`, false],
        [`columnCustomSecondaryLabel${index}`, 'b'],
        [`columnCustomAvatar${index}`, false],
        [`columnCustomIcon${index}`, false],
        [`columnCustomTag${index}`, false],
        [`columnCustomRightTag${index}`, false],
        [`columnCustomCopy${index}`, false],
        [`columnCustomSecondary${index}`, false],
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
  {
    kind: 'boolean',
    key: 'largeData',
    label: showcaseText('Large data', '大量数据'),
  },
];

const columnSettingIndexOptions = Array.from(
  { length: DATA_GRID_MAX_MIDDLE_COLUMNS },
  (_, offset) => {
    const index = offset + 1;
    return { value: String(index), label: String(index) };
  },
);

export const dataGridActionColumnControls: DocCustomizeControl[] = [
  {
    kind: 'select',
    key: 'actionMode',
    label: showcaseText('Type', '类型'),
    options: [
      { value: 'single', label: showcaseText('Single icon', '单个Icon') },
      { value: 'dual', label: showcaseText('Dual icon', '双Icon') },
      { value: 'slot', label: showcaseText('Slot', '插槽') },
    ],
    row: 0,
    visibleWhen: (state) => Boolean(state.showActionColumn),
  },
  {
    kind: 'select',
    key: 'actionCount',
    label: showcaseText('Action items', '操作项'),
    options: [
      { value: '2', label: '2' },
      { value: 'more', label: showcaseText('More', '更多') },
    ],
    row: 0,
    visibleWhen: (state) =>
      Boolean(state.showActionColumn) && String(state.actionMode ?? 'dual') === 'dual',
  },
];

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
        kind: 'boolean' as const,
        key: `columnCustomHeaderText${index}`,
        label: showcaseText('Header text', '表头文案'),
        row: 1,
        visibleWhen: (state: Record<string, unknown>) =>
          visibleWhen(state) && isDataGridCustomColumn(state[`columnType${index}`]),
      },
      {
        kind: 'boolean' as const,
        key: `columnCustomSingleHeader${index}`,
        label: showcaseText('Single header', '单表头'),
        row: 1,
        visibleWhen: (state: Record<string, unknown>) =>
          visibleWhen(state) && isDataGridCustomColumn(state[`columnType${index}`]),
      },
      {
        kind: 'boolean' as const,
        key: `columnCustomDualHeader${index}`,
        label: showcaseText('Dual header', '双表头'),
        row: 1,
        visibleWhen: (state: Record<string, unknown>) =>
          visibleWhen(state) && isDataGridCustomColumn(state[`columnType${index}`]),
      },
      {
        kind: 'text' as const,
        key: `columnLabel${index}`,
        label: showcaseText('Header', '表头'),
        row: 1,
        visibleWhen: (state: Record<string, unknown>) =>
          visibleWhen(state) &&
          (!isDataGridCustomColumn(state[`columnType${index}`]) ||
            Boolean(state[`columnCustomHeaderText${index}`])),
      },
      {
        kind: 'text' as const,
        key: `columnCustomSecondaryLabel${index}`,
        label: showcaseText('Header 2', '表头 2'),
        placeholder: 'b',
        row: 1,
        visibleWhen: (state: Record<string, unknown>) =>
          visibleWhen(state) &&
          isDataGridCustomColumn(state[`columnType${index}`]) &&
          Boolean(state[`columnCustomDualHeader${index}`]) &&
          Boolean(state[`columnCustomHeaderText${index}`]),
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
      {
        kind: 'boolean' as const,
        key: `columnLeftTag${index}`,
        label: showcaseText('Left Tag', '左Tag'),
        row: 3,
        visibleWhen: (state: Record<string, unknown>) =>
          visibleWhen(state) && isDataGridAddressTagColumn(state[`columnType${index}`]),
      },
      {
        kind: 'boolean' as const,
        key: `columnRightTag${index}`,
        label: showcaseText('Right Tag', '右Tag'),
        row: 3,
        visibleWhen: (state: Record<string, unknown>) =>
          visibleWhen(state) && isDataGridAddressTagColumn(state[`columnType${index}`]),
      },
      {
        kind: 'boolean' as const,
        key: `columnInitiatorApi${index}`,
        label: showcaseText('API initiated', 'API 发起'),
        row: 3,
        visibleWhen: (state: Record<string, unknown>) =>
          visibleWhen(state) && isDataGridInitiatorColumn(state[`columnType${index}`]),
      },
      {
        kind: 'select' as const,
        key: `columnStatusSource${index}`,
        label: showcaseText('Tag source', 'Tag 来源'),
        options: dataGridStatusSourceOptions,
        row: 3,
        visibleWhen: (state: Record<string, unknown>) =>
          visibleWhen(state) && isDataGridStatusColumn(state[`columnType${index}`]),
      },
      {
        kind: 'boolean' as const,
        key: `columnCustomAvatar${index}`,
        label: showcaseText('Leading avatar', '前面的头像'),
        row: 3,
        visibleWhen: (state: Record<string, unknown>) =>
          visibleWhen(state) && isDataGridCustomColumn(state[`columnType${index}`]),
      },
      {
        kind: 'boolean' as const,
        key: `columnCustomIcon${index}`,
        label: showcaseText('Icon', 'Icon'),
        row: 3,
        visibleWhen: (state: Record<string, unknown>) =>
          visibleWhen(state) && isDataGridCustomColumn(state[`columnType${index}`]),
      },
      {
        kind: 'boolean' as const,
        key: `columnCustomTag${index}`,
        label: showcaseText('Tag', 'Tag'),
        row: 4,
        visibleWhen: (state: Record<string, unknown>) =>
          visibleWhen(state) && isDataGridCustomColumn(state[`columnType${index}`]),
      },
      {
        kind: 'boolean' as const,
        key: `columnCustomRightTag${index}`,
        label: showcaseText('Trailing tag', '后面的 Tag'),
        row: 4,
        visibleWhen: (state: Record<string, unknown>) =>
          visibleWhen(state) && isDataGridCustomColumn(state[`columnType${index}`]),
      },
      {
        kind: 'boolean' as const,
        key: `columnCustomCopy${index}`,
        label: showcaseText('Copy', '复制'),
        row: 4,
        visibleWhen: (state: Record<string, unknown>) =>
          visibleWhen(state) && isDataGridCustomColumn(state[`columnType${index}`]),
      },
      {
        kind: 'boolean' as const,
        key: `columnCustomSecondary${index}`,
        label: showcaseText('Secondary text', '副文本'),
        row: 4,
        visibleWhen: (state: Record<string, unknown>) =>
          visibleWhen(state) && isDataGridCustomColumn(state[`columnType${index}`]),
      },
    ];
  }).flat(),
];

export const dataGridPropRows: DocPropRow[] = [
  { name: 'columns', type: 'DataGridColumn[]', defaultValue: '[]', description: showcaseText('Column definitions.', '列定义。') },
  { name: 'rows', type: 'DataGridItem[]', defaultValue: '[]', description: showcaseText('Row data.', '行数据。') },
  { name: 'headerHeight', type: 'number', defaultValue: '32', description: showcaseText('Header height (px).', '表头高度（px）。') },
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
    if (state[`columnLeftTag${index}`] == null) state[`columnLeftTag${index}`] = true;
    if (state[`columnRightTag${index}`] == null) state[`columnRightTag${index}`] = false;
    if (state[`columnInitiatorApi${index}`] == null) state[`columnInitiatorApi${index}`] = false;
    if (state[`columnStatusSource${index}`] == null) state[`columnStatusSource${index}`] = 'follow';
    if (state[`columnCustomHeaderText${index}`] == null) state[`columnCustomHeaderText${index}`] = false;
    if (state[`columnCustomSingleHeader${index}`] == null) {
      state[`columnCustomSingleHeader${index}`] = false;
    }
    if (state[`columnCustomDualHeader${index}`] == null) state[`columnCustomDualHeader${index}`] = false;
    if (state[`columnCustomSecondaryLabel${index}`] == null) {
      state[`columnCustomSecondaryLabel${index}`] = 'b';
    }
    if (state[`columnCustomAvatar${index}`] == null) state[`columnCustomAvatar${index}`] = false;
    if (state[`columnCustomIcon${index}`] == null) state[`columnCustomIcon${index}`] = false;
    if (state[`columnCustomTag${index}`] == null) state[`columnCustomTag${index}`] = false;
    if (state[`columnCustomRightTag${index}`] == null) state[`columnCustomRightTag${index}`] = false;
    if (state[`columnCustomCopy${index}`] == null) state[`columnCustomCopy${index}`] = false;
    if (state[`columnCustomSecondary${index}`] == null) state[`columnCustomSecondary${index}`] = false;
  }
}

export function resetDataGridCustomColumnFlags(state: Record<string, unknown>, index: number) {
  state[`columnCustomHeaderText${index}`] = false;
  state[`columnCustomSingleHeader${index}`] = false;
  state[`columnCustomDualHeader${index}`] = false;
  state[`columnCustomSecondaryLabel${index}`] = 'b';
  state[`columnCustomAvatar${index}`] = false;
  state[`columnCustomIcon${index}`] = false;
  state[`columnCustomTag${index}`] = false;
  state[`columnCustomRightTag${index}`] = false;
  state[`columnCustomCopy${index}`] = false;
  state[`columnCustomSecondary${index}`] = false;
}
