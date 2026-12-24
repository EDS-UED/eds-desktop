<script setup lang="ts">
import { computed, useAttrs, useSlots } from 'vue';
import { EgIcon, getProcessedIcon } from '../../atoms/icons';
import EgNavBar from './NavBar.vue';
import NavBarBottomIcon from './NavBarBottomIcon.vue';
import NavBarBrandFooter from './NavBarBrandFooter.vue';
import { udunNavBarBottomUtilities } from './navBarBottomUtilities';
import { buildUDunNavBarDeclarativeAttrs } from './udunNavBarPreset';

const props = withDefaults(
  defineProps<{
    /** 模块 / 应用入口 label 的本地化入口；未传时按原文渲染。 */
    translate?: (text: string) => string;
    corporationLabel?: string;
    corporationTitle?: string;
    corporationSubtitle?: string;
    avatarInitials?: string;
    brandAppIcon?: string;
    brandVersion?: string;
    brandLabel?: string;
  }>(),
  {
    translate: undefined,
    corporationLabel: 'G',
    corporationTitle: '',
    corporationSubtitle: '',
    avatarInitials: 'U',
    brandAppIcon: 'eds-application-15',
    brandVersion: 'v3.0.22',
    brandLabel: 'UDun',
  },
);

defineOptions({ inheritAttrs: false });

const attrs = useAttrs();
const slots = useSlots();

const reservedSlots = new Set(['utilities', 'avatar']);

const forwardSlotNames = computed(() =>
  Object.keys(slots).filter((name) => !reservedSlots.has(name)),
);

function resolveIcon(name: string): string {
  const trimmed = name.trim();
  if (!trimmed) return 'eds-gear';
  if (getProcessedIcon(trimmed)) return trimmed;
  if (/^eds-(application|business)-\d+$/.test(trimmed)) return trimmed;
  return 'eds-gear';
}

const bottomUtilities = computed(() =>
  udunNavBarBottomUtilities.map((utility) => ({
    ...utility,
    label: props.translate ? props.translate(utility.label) : utility.label,
  })),
);

const navBarAttrs = computed(() => ({
  ...buildUDunNavBarDeclarativeAttrs(props.translate),
  corporationLabel: props.corporationLabel,
  corporationTitle: props.corporationTitle,
  corporationSubtitle: props.corporationSubtitle,
  ...attrs,
}));
</script>

<template>
  <EgNavBar class="eds-nav-bar--udun" v-bind="navBarAttrs">
    <template #utilities>
      <slot name="utilities">
        <NavBarBottomIcon
          v-for="(utility, index) in bottomUtilities"
          :key="`udun-utility-${index}`"
          :label="utility.label"
        >
          <EgIcon :name="resolveIcon(utility.icon)" size="sm" fit />
          <template #focusIcon>
            <EgIcon :name="resolveIcon(utility.focusIcon)" size="sm" fit />
          </template>
        </NavBarBottomIcon>
      </slot>
    </template>

    <template #avatar>
      <slot name="avatar">
        <NavBarBrandFooter
          :app-icon="brandAppIcon"
          :version="brandVersion"
          :label="brandLabel"
        />
      </slot>
    </template>

    <template
      v-for="slotName in forwardSlotNames"
      :key="slotName"
      #[slotName]="slotData"
    >
      <slot :name="slotName" v-bind="slotData ?? {}" />
    </template>
  </EgNavBar>
</template>