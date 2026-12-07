<script setup lang="ts">
import { computed } from 'vue';
import type {
  FlotationTriggerStyle,
  FlotationTriggerWidthMode,
  FlotationWidthMode,
} from '../../molecules/flotation';
import type { TooltipAlign, TooltipTrigger } from '../../molecules/tooltip';
import FilterConditionCurrencyValue from './FilterConditionCurrencyValue.vue';
import { FILTER_NETWORK_TOOLTIP_OPTIONS } from './filterNetworkTooltipPresets';
import type {
  EgFilterCascadePlacement,
  EgFilterFieldCurrencyOption,
  EgFilterFieldSelectionMode,
} from './types';

const props = withDefaults(
  defineProps<{
    modelValue: string;
    placeholder?: string;
    disabled?: boolean;
    selectionMode?: EgFilterFieldSelectionMode;
    triggerWidthMode?: FlotationTriggerWidthMode;
    triggerWidth?: number;
    trigger?: TooltipTrigger;
    cascadePlacement?: EgFilterCascadePlacement;
    dropdownOpenId?: string;
    boundarySelector?: string;
    pickerAlign?: TooltipAlign;
    networkOptions?: readonly EgFilterFieldCurrencyOption[];
    moduleMenuTitle?: boolean;
    triggerStyle?: FlotationTriggerStyle;
    closeOnScroll?: boolean;
    menuWidthMode?: FlotationWidthMode;
    menuWidth?: number;
    menuHeightMode?: 'fixed' | 'adaptive';
    /** 行尾展示 option.chainNativeSymbol 注释（主网原生币种）。 */
    showRemark?: boolean;
  }>(),
  {
    disabled: false,
    selectionMode: 'single',
    triggerWidthMode: 'adaptive',
    trigger: 'click',
    cascadePlacement: 'auto',
    pickerAlign: 'end',
    moduleMenuTitle: false,
    triggerStyle: 'subtle',
    closeOnScroll: false,
    showRemark: false,
  },
);

const emit = defineEmits<{
  'update:modelValue': [value: string];
}>();

const resolvedNetworkOptions = computed(
  () => props.networkOptions ?? FILTER_NETWORK_TOOLTIP_OPTIONS,
);
</script>

<template>
  <FilterConditionCurrencyValue
    :model-value="modelValue"
    :placeholder="placeholder"
    :disabled="disabled"
    :selection-mode="selectionMode"
    :trigger-width-mode="triggerWidthMode"
    :trigger-width="triggerWidth"
    :trigger="trigger"
    :cascade-placement="cascadePlacement"
    :dropdown-open-id="dropdownOpenId"
    :boundary-selector="boundarySelector"
    :picker-align="pickerAlign"
    :currency-options="resolvedNetworkOptions"
    :module-menu-title="moduleMenuTitle"
    :trigger-style="triggerStyle"
    :close-on-scroll="closeOnScroll"
    :menu-width-mode="menuWidthMode"
    :menu-width="menuWidth"
    :menu-height-mode="menuHeightMode"
    :show-option-remark="showRemark"
    @update:model-value="emit('update:modelValue', $event)"
  />
</template>