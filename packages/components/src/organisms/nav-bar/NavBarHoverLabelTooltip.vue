<script setup lang="ts">
import { computed } from 'vue';
import { EgTooltip } from '../../molecules/tooltip';
import styles from './NavBar.module.css';
import { useNavBarShowModuleLabels } from './navBarShowModuleLabels';
import { useNavBarWide } from './navBarWide';

const props = withDefaults(
  defineProps<{
    label?: string;
    /** 底栏工具等无文案项：窄栏时始终展示 hover 名称。 */
    forceWhenNarrow?: boolean;
  }>(),
  {
    label: '',
    forceWhenNarrow: false,
  },
);

const wide = useNavBarWide();
const showModuleLabels = useNavBarShowModuleLabels();

const enabled = computed(() => {
  if (wide.value) return false;
  if (props.forceWhenNarrow) return Boolean(String(props.label ?? '').trim());
  return !showModuleLabels.value && Boolean(String(props.label ?? '').trim());
});
</script>

<template>
  <EgTooltip
    v-if="enabled"
    trigger="hover"
    placement="right"
    align="center"
    width-mode="adaptive"
    height-mode="adaptive"
    :scrollable="false"
    token-scope-class="eds-nav-bar-hover-label-tooltip desktopTokens"
    :open-delay="120"
    :close-delay="80"
  >
    <slot />
    <template #content>
      <span :class="styles.navBarHoverTooltipLabel">{{ label }}</span>
    </template>
  </EgTooltip>
  <slot v-else />
</template>