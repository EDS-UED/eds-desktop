<script setup lang="ts">
import { computed } from 'vue';
import { MOTION_HOVER_ENTER_ONLY } from '../../atoms/motion-hover-enter';
import styles from './IconButton.module.css';

/** Figma Type */
export type IconButtonShape = 'rectangular' | 'square' | 'round';
export type IconButtonOutlineStyle = 'none' | 'bordered';
export type IconButtonSize = 'lg' | 'md' | 'sm' | 'xs';
export type IconButtonMotion = 'ease' | 'asym' | 'hover-enter-only' | 'none';
export type IconButtonTone = 'standard' | 'brand' | 'decor';

const props = withDefaults(
  defineProps<{
    shape?: IconButtonShape;
    /** 仅 rectangular：stroke-xs solid stroke-divider-page；hover / focus / active 时隐藏描边。 */
    outlineStyle?: IconButtonOutlineStyle;
    size?: IconButtonSize;
    /** 图标色：standard 现有描边色；brand 用 stroke-color-brand。decor 与 standard 同色。 */
    tone?: IconButtonTone;
    label: string;
    disabled?: boolean;
    type?: 'button' | 'submit' | 'reset';
    /** Motion semantic 场景；默认缓入缓出。 */
    motion?: IconButtonMotion;
    /**
     * Use `span` when nested inside another control (e.g. EgIconProButton)
     * to avoid invalid button-in-button markup.
     */
    as?: 'button' | 'span';
  }>(),
  {
    shape: 'rectangular',
    outlineStyle: 'none',
    size: 'lg',
    tone: 'standard',
    disabled: false,
    type: 'button',
    as: 'button',
    motion: 'ease',
  },
);

const motionClass = computed(() => {
  if (props.motion === 'hover-enter-only') {
    return MOTION_HOVER_ENTER_ONLY;
  }
  if (props.motion === 'asym') {
    return 'motion-ease is-asym';
  }
  if (props.motion === 'none') {
    return 'motion-none';
  }
  return 'motion-ease is-paint';
});
</script>

<template>
  <component
    :is="as === 'span' ? 'span' : 'button'"
    :class="[
      'eds-icon-button',
      styles.button,
      motionClass,
      styles[props.shape],
      props.shape === 'rectangular' &&
        props.outlineStyle === 'bordered' &&
        styles.outlineBordered,
      styles[props.size],
      props.tone === 'brand' && styles.toneBrand,
      as === 'span' && styles.decor,
      disabled && styles.isDisabled,
    ]"
    :disabled="as === 'button' ? disabled : undefined"
    :type="as === 'button' ? type : undefined"
    :aria-label="as === 'button' ? label : undefined"
    :aria-disabled="as === 'span' && disabled ? true : undefined"
    :aria-hidden="as === 'span' ? true : undefined"
    :data-tone="props.tone"
  >
    <span :class="[styles.symbol, motionClass]">
      <slot name="symbol">
        <slot />
      </slot>
    </span>
  </component>
</template>
