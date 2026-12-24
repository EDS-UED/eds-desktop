<script setup lang="ts">
import { computed } from 'vue';
import { EgIcon, getProcessedIcon } from '../../atoms/icons';
import styles from './NavBar.module.css';

const props = withDefaults(
  defineProps<{
    appIcon?: string;
    version?: string;
    label?: string;
  }>(),
  {
    appIcon: 'eds-application-15',
    version: 'v3.0.22',
    label: 'Application',
  },
);

const resolvedIcon = computed(() => {
  const name = props.appIcon.trim();
  if (getProcessedIcon(name)) return name;
  if (/^eds-application-\d+$/.test(name)) return name;
  return 'eds-application-15';
});
</script>

<template>
  <div class="eds-nav-bar-brand-footer" :class="styles.brandFooterHost" :aria-label="label">
    <EgIcon :name="resolvedIcon" fit :class="styles.brandFooterIcon" />
    <span v-if="String(version ?? '').trim()" :class="styles.brandFooterVersion">{{
      version
    }}</span>
  </div>
</template>