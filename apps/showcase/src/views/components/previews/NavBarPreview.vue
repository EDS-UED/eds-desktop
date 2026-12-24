<script setup lang="ts">
import { computed, watch } from 'vue';
import { useShowcaseDisplayText } from '@/composables/useShowcaseDisplayText';
import { useShowcaseLocale } from '@/composables/useShowcaseLocale';
import { showcaseText } from '@/data/showcasePropLabels';
import { EgCregisNavBar, EgNavBar, EgUDunNavBar } from '@eds/desktop-components';
import ComponentDocLayout from '@/views/shared/componentDoc/ComponentDocLayout.vue';
import { createDocCustomizeState } from '@/views/shared/componentDoc/customizeState';
import CustomizePanel from '@/views/shared/componentDoc/CustomizePanel.vue';
import { buildVueSelfClosingSnippet } from '@/views/shared/componentDoc/buildUsageSnippet';
import docStyles from '@/views/shared/componentDoc/ComponentDocLayout.module.css';
import styles from './InputPreview.module.css';
import organismStyles from './OrganismPreview.module.css';
import NavBarPreviewNest from './NavBarPreviewNest.vue';
import { createUdunModuleMenuShowcaseTranslate } from '@/presets/module-menu/udunModuleMenuShowcaseTranslate';
import {
  buildCregisNavBarCustomizeDefaults,
  buildUDunNavBarCustomizeDefaults,
  buildNavBarDeclarativePropsFromCustomize,
  healNavBarCustomizeState,
} from './navBarPreviewCustomize';
import {
  ORGANISM_IMPORT,
  cregisNavBarPropRows,
  isNavBarShowModuleLabelsCustomize,
  isNavBarWideCustomize,
  navBarAppEntryLabelCustomizeControls,
  navBarCustomizeControls,
  navBarCustomizeDefaults,
  navBarModuleLabelCustomizeControls,
  navBarPropRows,
  navBarSlotRows,
  type NavBarScenario,
} from './organismTemplateDocData';

const props = withDefaults(
  defineProps<{
    initialScenario?: NavBarScenario;
    pageTitle?: string;
  }>(),
  {},
);

const lockedScenario = computed(() => props.initialScenario);

const { locale } = useShowcaseLocale();
const { display } = useShowcaseDisplayText();

const moduleNamePanelTitle = showcaseText('Module name', '模块名称');
const appEntryNamePanelTitle = showcaseText('App entry name', '应用入口名称');

const resolvedModuleNamePanelTitle = computed(() => {
  void locale.value;
  return display(moduleNamePanelTitle);
});

const resolvedAppEntryNamePanelTitle = computed(() => {
  void locale.value;
  return display(appEntryNamePanelTitle);
});

const customizeDefaults = computed(() => {
  if (lockedScenario.value === 'cregis') return buildCregisNavBarCustomizeDefaults();
  if (lockedScenario.value === 'udun') return buildUDunNavBarCustomizeDefaults();
  return navBarCustomizeDefaults;
});

const customize = createDocCustomizeState<typeof navBarCustomizeDefaults>(
  customizeDefaults.value,
  props.initialScenario ? { scenario: props.initialScenario } : undefined,
);
healNavBarCustomizeState(customize, customizeDefaults.value as Record<string, unknown>);

watch(
  () => customize.appEntryCount,
  () => healNavBarCustomizeState(customize, customizeDefaults.value as Record<string, unknown>),
);

const isNavBarScenario = computed(
  () => (lockedScenario.value ?? customize.scenario) === 'nav-bar',
);

const docAnchorId = computed(() => {
  if (lockedScenario.value === 'cregis') return 'nav-bar-scene-cregis';
  if (lockedScenario.value === 'udun') return 'nav-bar-scene-udun';
  return 'nav-bar';
});

const docTitle = computed(() => props.pageTitle ?? 'NavBar');

const docComponentTag = computed(() => {
  if (lockedScenario.value === 'cregis') return 'EgCregisNavBar';
  if (lockedScenario.value === 'udun') return 'EgUDunNavBar';
  return 'EgNavBar';
});

const docImportCode = computed(() => {
  if (lockedScenario.value === 'cregis') {
    return `import { EgCregisNavBar } from '@eds/desktop-components';`;
  }
  if (lockedScenario.value === 'udun') {
    return `import { EgUDunNavBar } from '@eds/desktop-components';`;
  }
  return ORGANISM_IMPORT;
});

const presetNavBarComponent = computed(() => {
  if (lockedScenario.value === 'udun') return EgUDunNavBar;
  return EgCregisNavBar;
});

const docPropRows = computed(() => (isNavBarScenario.value ? navBarPropRows : cregisNavBarPropRows));

const docSlotRows = computed(() => (isNavBarScenario.value ? navBarSlotRows : []));

const isNavBarWide = computed(() => isNavBarWideCustomize(customize));

const navBarDeclarativePreviewProps = computed(() =>
  buildNavBarDeclarativePropsFromCustomize(customize, {
    wide: isNavBarWide.value,
  }),
);

const udunNavBarTranslate = computed(() => createUdunModuleMenuShowcaseTranslate(locale.value));

const docUsageSnippet = computed(() => {
  const defaults = customizeDefaults.value as Record<string, unknown>;
  const declarativeDefaults = buildNavBarDeclarativePropsFromCustomize(defaults, { wide: false });

  if (!isNavBarScenario.value) {
    const tag = lockedScenario.value === 'udun' ? 'EgUDunNavBar' : 'EgCregisNavBar';
    return buildVueSelfClosingSnippet(tag, navBarDeclarativePreviewProps.value, {
      defaults: declarativeDefaults,
      omitKeys: ['scenario', 'navBarStyle', 'navBarWidth'],
    });
  }

  return buildVueSelfClosingSnippet(
    'EgNavBar',
    {
      ...customize,
      wide: isNavBarWide.value,
      showModuleLabels: isNavBarShowModuleLabelsCustomize(customize),
    },
    {
      defaults: { ...navBarCustomizeDefaults, wide: false },
      omitKeys: ['scenario', 'navBarStyle', 'navBarWidth'],
    },
  );
});

function resetNavBarCustomize() {
  const defaults = customizeDefaults.value as Record<string, unknown>;
  Object.keys(customize).forEach((key) => {
    delete customize[key];
  });
  Object.assign(customize, defaults);
  healNavBarCustomizeState(customize, defaults);
}
</script>

<template>
  <div :class="styles.previewPage">
    <ComponentDocLayout
      v-model:customize-state="customize"
      :anchor-id="docAnchorId"
      :title="docTitle"
      :show-doc-title="false"
      :component-tag="docComponentTag"
      :import-code="docImportCode"
      :customize-controls="navBarCustomizeControls"
      :customize-defaults="customizeDefaults"
      :usage-snippet-override="docUsageSnippet"
      :prop-rows="docPropRows"
      :slot-rows="docSlotRows"
          props-section-id="nav-bar-props"
          @reset-preview="resetNavBarCustomize"
        >
      <template #preview>
        <div
          class="desktopTokens"
          :class="[
            docStyles.previewEffectPanelHost,
            organismStyles.previewOrganismNavHost,
          ]"
        >
          <NavBarPreviewNest v-if="isNavBarScenario" :customize="customize" />
          <component
            :is="presetNavBarComponent"
            v-else
            v-bind="navBarDeclarativePreviewProps"
            :translate="lockedScenario === 'udun' ? udunNavBarTranslate : undefined"
          />
        </div>
      </template>

      <template #customize-extra>
        <div :class="docStyles.customizeExtraStack">
          <CustomizePanel
            v-model="customize"
            :title="resolvedModuleNamePanelTitle"
            nested
            embedded
            sequential
            :controls="navBarModuleLabelCustomizeControls"
          />
          <CustomizePanel
            v-model="customize"
            :title="resolvedAppEntryNamePanelTitle"
            nested
            embedded
            sequential
            :controls="navBarAppEntryLabelCustomizeControls"
          />
        </div>
      </template>
    </ComponentDocLayout>
  </div>
</template>
