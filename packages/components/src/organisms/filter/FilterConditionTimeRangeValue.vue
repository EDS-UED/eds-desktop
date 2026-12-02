<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import {
  FALLBACK_EDGE_INSET_PX,
  readCssTokenLength,
  SPACING_EDGE_INSET,
} from '../../shared/cssSpacingTokens';
import { EgDivider } from '../../atoms/divider';
import { EgIcon } from '../../atoms/icons';
import { EgButton } from '../../molecules/button';
import {
  EgFlotation,
  EgFlotationMenu,
  EgFlotationTrigger,
  type FlotationTriggerWidthMode,
} from '../../molecules/flotation';
import { EgTooltipOverflow } from '../../molecules/tooltip';
import { closeBarBlockingAnchoredTooltips } from '../../molecules/tooltip/anchoredTooltipManager';
import FilterCalendarPanel from './FilterCalendarPanel.vue';
import {
  FILTER_TIME_QUICK_PRESETS,
  formatFilterDateRangeDisplay,
  formatFilterDateRangeValue,
  normalizeFilterDateRange,
  parseFilterDateRangeValue,
  resolveFilterTimeQuickPresetRange,
  shiftFilterMonth,
  startOfTodayParts,
  type FilterDateParts,
  type FilterTimeQuickPresetId,
} from './filterDateUtils';
import type { TooltipAlign, TooltipTrigger } from '../../molecules/tooltip';
import { FILTER_TIME_RANGE_PLACEHOLDER } from './types';
import { useFilterPanelDropdownMutex } from './filterPanelDropdownMutex';
import { useFilterTranslate } from './filterTranslate';
import { filterTriggerHasSelection } from './filterTriggerClear';
import styles from './FilterConditionTimeRangeValue.module.css';

const t = useFilterTranslate();

const props = withDefaults(
  defineProps<{
    modelValue: string;
    placeholder?: string;
    disabled?: boolean;
    triggerWidthMode?: FlotationTriggerWidthMode;
    triggerWidth?: number;
    trigger?: TooltipTrigger;
    dropdownOpenId?: string;
    boundarySelector?: string;
    pickerAlign?: TooltipAlign;
  }>(),
  {
    placeholder: FILTER_TIME_RANGE_PLACEHOLDER,
    disabled: false,
    triggerWidthMode: 'adaptive',
    trigger: 'click',
    pickerAlign: 'end',
  },
);

const flotationWidthMode = computed(() =>
  props.triggerWidthMode === 'adaptive' ? 'adaptive' : 'trigger',
);

const emit = defineEmits<{
  'update:modelValue': [value: string];
}>();

const rootRef = ref<HTMLElement | null>(null);
const flotationRef = ref<{ close?: () => void } | null>(null);
const pickerCrossAxisOffset = ref<number | undefined>(undefined);
const { onDropdownOpen, onDropdownClose } = useFilterPanelDropdownMutex(
  () => props.dropdownOpenId,
  flotationRef,
);

const parsedRange = computed(() => parseFilterDateRangeValue(props.modelValue));

const todayParts = startOfTodayParts();
const leftViewYear = ref(todayParts.year);
const leftViewMonth = ref(todayParts.month);

const initialRightView = shiftFilterMonth(todayParts.year, todayParts.month, 1);
const rightViewYear = ref(initialRightView.year);
const rightViewMonth = ref(initialRightView.month);

const pendingRangeStart = ref<FilterDateParts | null>(null);
const rangeHoverEnd = ref<FilterDateParts | null>(null);
const panelFocusedDate = ref<FilterDateParts | null>(null);

const triggerLabel = computed(() => {
  const { start, end } = parsedRange.value;
  if (!start || !end) return t(props.placeholder);
  return t(formatFilterDateRangeDisplay(start, end));
});

const triggerTooltipText = computed(() => {
  const { start, end } = parsedRange.value;
  if (!start || !end) return '';
  return t(formatFilterDateRangeDisplay(start, end));
});

function syncViewsFromValue() {
  const { start, end } = parsedRange.value;
  const today = startOfTodayParts();

  if (start) {
    leftViewYear.value = start.year;
    leftViewMonth.value = start.month;
  } else if (end) {
    leftViewYear.value = end.year;
    leftViewMonth.value = end.month;
  } else {
    leftViewYear.value = today.year;
    leftViewMonth.value = today.month;
  }

  if (end) {
    rightViewYear.value = end.year;
    rightViewMonth.value = end.month;
  } else if (start) {
    const next = shiftFilterMonth(start.year, start.month, 1);
    rightViewYear.value = next.year;
    rightViewMonth.value = next.month;
  } else {
    const next = shiftFilterMonth(today.year, today.month, 1);
    rightViewYear.value = next.year;
    rightViewMonth.value = next.month;
  }
}

watch(
  () => props.modelValue,
  () => {
    syncViewsFromValue();
  },
  { immediate: true },
);

function emitRange(start: FilterDateParts, end: FilterDateParts) {
  const normalized = normalizeFilterDateRange(start, end);
  emit('update:modelValue', formatFilterDateRangeValue(normalized.start, normalized.end));
}

function onDayClick(parts: FilterDateParts, close: () => void) {
  panelFocusedDate.value = null;
  rangeHoverEnd.value = null;

  if (!pendingRangeStart.value) {
    pendingRangeStart.value = parts;
    return;
  }

  emitRange(pendingRangeStart.value, parts);
  pendingRangeStart.value = null;
  close();
}

function onDayHover(parts: FilterDateParts | null) {
  if (!pendingRangeStart.value) {
    rangeHoverEnd.value = null;
    return;
  }
  rangeHoverEnd.value = parts;
}

function onPresetClick(presetId: FilterTimeQuickPresetId, close: () => void) {
  const { start, end } = resolveFilterTimeQuickPresetRange(presetId);
  pendingRangeStart.value = null;
  rangeHoverEnd.value = null;
  panelFocusedDate.value = null;
  emitRange(start, end);
  syncViewsFromValue();
  close();
}

function onPickerOpen() {
  onDropdownOpen();
  closeBarBlockingAnchoredTooltips();
  pendingRangeStart.value = null;
  rangeHoverEnd.value = null;
  const { start, end } = parsedRange.value;
  panelFocusedDate.value = !start && !end ? startOfTodayParts() : null;
  syncViewsFromValue();
}

function onPickerClose() {
  onDropdownClose();
  pendingRangeStart.value = null;
  rangeHoverEnd.value = null;
  panelFocusedDate.value = null;
}

function shiftLeftViewMonth(offset: number) {
  const next = shiftFilterMonth(leftViewYear.value, leftViewMonth.value, offset);
  leftViewYear.value = next.year;
  leftViewMonth.value = next.month;
}

function shiftLeftViewYear(offset: number) {
  leftViewYear.value += offset;
}

function shiftRightViewMonth(offset: number) {
  const next = shiftFilterMonth(rightViewYear.value, rightViewMonth.value, offset);
  rightViewYear.value = next.year;
  rightViewMonth.value = next.month;
}

function shiftRightViewYear(offset: number) {
  rightViewYear.value += offset;
}

onMounted(() => {
  const el = rootRef.value;
  if (!el) return;
  const edgeInset = readCssTokenLength(el, SPACING_EDGE_INSET, FALLBACK_EDGE_INSET_PX);
  const extraShift = readCssTokenLength(el, '--spacing-7', 28);
  pickerCrossAxisOffset.value = edgeInset + extraShift;
});

const showTriggerClear = computed(
  () => !props.disabled && filterTriggerHasSelection(props.modelValue),
);

function onTriggerClear() {
  if (props.disabled) return;
  emit('update:modelValue', '');
  pendingRangeStart.value = null;
  rangeHoverEnd.value = null;
  panelFocusedDate.value = null;
  syncViewsFromValue();
  flotationRef.value?.close?.();
}
</script>

<template>
  <div ref="rootRef" :class="styles.root">
    <EgFlotation
      ref="flotationRef"
      :disabled="disabled"
      :trigger="trigger"
      placement="bottom"
      :align="pickerAlign"
      :cross-axis-offset="pickerCrossAxisOffset"
      :width-mode="flotationWidthMode"
      :show-add="false"
      :show-menu-divider="false"
      :boundary-selector="boundarySelector"
      flip
      @open="onPickerOpen"
      @close="onPickerClose"
    >
      <template #trigger="{ expanded }">
        <EgFlotationTrigger
          trigger-style="subtle"
          size="sm"
          :width-mode="triggerWidthMode"
          :width="triggerWidth"
          :expanded="expanded"
          :disabled="disabled"
          :show-clear="showTriggerClear"
          :clear-label="t('清除')"
          @clear="onTriggerClear"
        >
          <EgTooltipOverflow
            v-if="triggerTooltipText"
            :tooltip-text="triggerTooltipText"
            :disabled="disabled || expanded"
            target-tone="inherit"
            defer-hover-target
            host-flex
            :host-class="styles.triggerOverflowHost"
            :measure-class="styles.triggerOverflowText"
            :typography-class="styles.triggerOverflowText"
            :panel-scope-class="styles.triggerOverflowTooltip"
          >
            {{ triggerLabel }}
          </EgTooltipOverflow>
          <span
            v-else
            :class="[styles.triggerValueText, styles.triggerPlaceholder]"
          >
            {{ triggerLabel }}
          </span>
          <template #symbol>
            <span :class="styles.triggerCalendarSymbol">
              <EgIcon name="eds-calendar" size="sm" />
            </span>
          </template>
        </EgFlotationTrigger>
      </template>

      <template #content="{ close }">
        <EgFlotationMenu
          :class="styles.menu"
          data-no-corner-smoothing
          panel-flush
          panel-radius="radius-md"
          width-mode="adaptive"
          height-mode="adaptive"
          :show-add="false"
          :show-divider="false"
          :scrollable="false"
        >
          <div :class="styles.panelBody">
            <div :class="styles.presetChrome">
              <div :class="styles.presetRow">
                <div :class="styles.presetGroup">
                  <EgButton
                    v-for="preset in FILTER_TIME_QUICK_PRESETS"
                    :key="preset.id"
                    tone="subtle"
                    variant="text"
                    size="xs"
                    :disabled="disabled"
                    @click="onPresetClick(preset.id, close)"
                  >
                    {{ t(preset.label) }}
                  </EgButton>
                </div>
              </div>
              <EgDivider type="module" direction="horizontal" :class="styles.presetDivider" />
            </div>

            <div :class="styles.calendars">
              <div :class="styles.calendarPane">
                <FilterCalendarPanel
                  v-model:view-year="leftViewYear"
                  v-model:view-month="leftViewMonth"
                  header-mode="nav"
                  selection-mode="range"
                  header-action="hidden"
                  :range-start="parsedRange.start"
                  :range-end="parsedRange.end"
                  :range-pending-start="pendingRangeStart"
                  :range-hover-end="rangeHoverEnd"
                  :focused-date="panelFocusedDate"
                  :disabled="disabled"
                  @day-click="(parts) => onDayClick(parts, close)"
                  @day-hover="onDayHover"
                  @prev-month="shiftLeftViewMonth(-1)"
                  @next-month="shiftLeftViewMonth(1)"
                  @prev-year="shiftLeftViewYear(-1)"
                  @next-year="shiftLeftViewYear(1)"
                />
              </div>

              <span :class="styles.calendarDivider" aria-hidden="true" />

              <div :class="styles.calendarPane">
                <FilterCalendarPanel
                  v-model:view-year="rightViewYear"
                  v-model:view-month="rightViewMonth"
                  header-mode="nav"
                  selection-mode="range"
                  header-action="hidden"
                  :range-start="parsedRange.start"
                  :range-end="parsedRange.end"
                  :range-pending-start="pendingRangeStart"
                  :range-hover-end="rangeHoverEnd"
                  :disabled="disabled"
                  @day-click="(parts) => onDayClick(parts, close)"
                  @day-hover="onDayHover"
                  @prev-month="shiftRightViewMonth(-1)"
                  @next-month="shiftRightViewMonth(1)"
                  @prev-year="shiftRightViewYear(-1)"
                  @next-year="shiftRightViewYear(1)"
                />
              </div>
            </div>
          </div>
        </EgFlotationMenu>
      </template>
    </EgFlotation>
  </div>
</template>
