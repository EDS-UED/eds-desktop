<script setup lang="ts">
import { computed, ref } from 'vue';
import {
  EgAddressDropdownMenuBody,
  EgAddressDropdownMenuItem,
  EgAddressDropdownMenuWalletGroup,
} from '@eds/desktop-components';
import { useShowcaseI18n } from '@/composables/useShowcaseI18n';
import { useShowcaseLocale } from '@/composables/useShowcaseLocale';
import {
  getSceneAddressDropdownRows,
  getSceneAddressFilterTabs,
  getSceneAddressInternalGroups,
} from './flotationBoxSceneAddressPreviewData';
import {
  parseSceneAddressItemCount,
  parseSceneAddressSelectionMode,
  sceneAddressItemKey,
} from './flotationBoxSceneAddressCustomize';

const props = withDefaults(
  defineProps<{
    /** 场景化-下拉地址显示顶部分段；地址悬浮不显示。 */
    showFilterTabs?: boolean;
  }>(),
  { showFilterTabs: true },
);

const customize = defineModel<Record<string, unknown>>('customize', { required: true });

const { locale } = useShowcaseLocale();
const i18n = useShowcaseI18n();

const activeTabIndex = ref(0);

const filterTabs = computed(() => {
  void locale.value;
  return getSceneAddressFilterTabs(i18n);
});

const activeTabId = computed(
  () => filterTabs.value[activeTabIndex.value]?.id ?? 'address-book',
);

const rows = computed(() => {
  void locale.value;
  const state = customize.value;
  return getSceneAddressDropdownRows(
    activeTabId.value,
    parseSceneAddressItemCount(state),
    state,
    i18n,
  );
});

const internalGroups = computed(() => {
  void locale.value;
  return getSceneAddressInternalGroups(parseSceneAddressItemCount(customize.value));
});

const copyButtonLabel = computed(() => {
  void locale.value;
  return i18n.name('demo:scene-address-copy', 'Copy');
});

const showCheckbox = computed(
  () =>
    props.showFilterTabs && parseSceneAddressSelectionMode(customize.value) === 'multiple',
);

const showCopyButton = computed(() => !props.showFilterTabs);

function rowKey(row: { id: string }, index: number) {
  return `${row.id}-${index}`;
}

function onRowClick(index: number) {
  if (!props.showFilterTabs) return;

  const n = index + 1;
  const mode = parseSceneAddressSelectionMode(customize.value);

  if (mode === 'multiple') return;

  const count = parseSceneAddressItemCount(customize.value);
  for (let i = 1; i <= count; i += 1) {
    customize.value[sceneAddressItemKey('Checked', i)] = i === n;
  }
}

function onCheckboxUpdate(index: number, checked: boolean) {
  customize.value[sceneAddressItemKey('Checked', index + 1)] = checked;
}

function onMenuItemClick(index: number) {
  onRowClick(index);
}
</script>

<template>
  <EgAddressDropdownMenuBody
    :tabs="filterTabs"
    v-model:active-tab-index="activeTabIndex"
    :show-filter-tabs="showFilterTabs"
  >
    <template v-if="showFilterTabs && activeTabId === 'internal'">
      <EgAddressDropdownMenuWalletGroup
        v-for="(group, groupIndex) in internalGroups"
        :key="group.id"
        :wallet-label="group.walletLabel"
        :show-divider="groupIndex < internalGroups.length - 1"
      >
        <EgAddressDropdownMenuItem
          v-for="row in group.rows"
          :key="row.id"
          :address="row.address"
          :alias="row.alias"
          @click="onMenuItemClick(0)"
        />
      </EgAddressDropdownMenuWalletGroup>
    </template>
    <template v-else>
      <EgAddressDropdownMenuItem
        v-for="(row, index) in rows"
        :key="rowKey(row, index)"
        :address="row.address"
        :alias="row.alias"
        :trailing-label="row.trailingLabel"
        :disabled="row.disabled"
        :focused="showFilterTabs && row.focused"
        :show-checkbox="showCheckbox"
        :checked="row.checked"
        :show-copy="showCopyButton"
        :truncate-address="showCopyButton"
        :copy-label="copyButtonLabel"
        @click="onMenuItemClick(index)"
        @update:checked="onCheckboxUpdate(index, $event)"
      />
    </template>
  </EgAddressDropdownMenuBody>
</template>