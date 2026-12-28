<script setup lang="ts">
import { computed } from 'vue';
import { EgAvatar } from '../../atoms/avatar';
import { EgCrypto } from '../../atoms/crypto';
import { EgIcon } from '../../atoms/icons';
import type { IconName } from '../../atoms/icons';
import { EgCryptoAddressTags } from '../../molecules/crypto-combo';
import { EgListFieldOverflowText } from '../../molecules/list-field';
import { EgTooltipOverflow } from '../../molecules/tooltip';
import { EgStatusTag, EgTag, type TagStatus } from '../../molecules/tag';
import { formatGroupedNumber } from '../../utils/formatGroupedNumber';
import { looksLikeDisplayEmail, maskDisplayEmail } from '../../utils/maskDisplayEmail';
import DataGridCopyText from './DataGridCopyText.vue';
import styles from './DataGrid.module.css';
import type {
  DataGridAddressValue,
  DataGridAmountValue,
  DataGridColumn,
  DataGridCurrencyValue,
  DataGridCustomLayout,
  DataGridCustomValue,
  DataGridInitiatorValue,
  DataGridItem,
  DataGridNetworkValue,
  DataGridStatusValue,
} from './types';

const CUSTOM_SLOT_TEXT = '插槽内容';
const CUSTOM_DEFAULT_ICON = 'eds-information';

const ADDRESS_CELL_TYPES = new Set(['address', 'sender', 'receiver', 'hash']);

const props = defineProps<{
  column: DataGridColumn;
  row: DataGridItem;
  rowIndex: number;
}>();

const cellType = computed(() => props.column.type);

const rawValue = computed(() => props.row[props.column.key]);

function asRecord(value: unknown): Record<string, unknown> | null {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    return value as Record<string, unknown>;
  }
  return null;
}

const textValue = computed(() => {
  const value = rawValue.value;
  if (value == null) return '';
  if (typeof value === 'string' || typeof value === 'number') return String(value);
  const record = asRecord(value);
  if (!record) return '';
  if (typeof record.text === 'string') return record.text;
  if (typeof record.label === 'string') return record.label;
  if (record.value != null) return String(record.value);
  return '';
});

const networkValue = computed((): DataGridNetworkValue | null => {
  const record = asRecord(rawValue.value);
  if (!record) {
    const label = textValue.value;
    return label ? { name: label, label } : null;
  }
  const name = String(record.name ?? record.label ?? '');
  const label = String(record.label ?? record.name ?? '');
  if (!name && !label) return null;
  return { name, label };
});

const addressValue = computed((): DataGridAddressValue | null => {
  const record = asRecord(rawValue.value);
  if (record && typeof record.text === 'string') {
    return {
      text: record.text,
      tags: record.tags as DataGridAddressValue['tags'],
      rightTags: record.rightTags as DataGridAddressValue['rightTags'],
    };
  }
  const text = textValue.value;
  return text ? { text } : null;
});

const amountValue = computed((): DataGridAmountValue | null => {
  const record = asRecord(rawValue.value);
  if (record && record.value != null) {
    return {
      value: record.value as string | number,
      unit: typeof record.unit === 'string' ? record.unit : undefined,
      crypto: typeof record.crypto === 'string' ? record.crypto : undefined,
      network: typeof record.network === 'string' ? record.network : undefined,
    };
  }
  const text = textValue.value;
  return text ? { value: text } : null;
});

const amountDisplay = computed(() => {
  if (!amountValue.value) return '';
  const grouped = formatGroupedNumber(amountValue.value.value);
  return amountValue.value.unit ? `${grouped} ${amountValue.value.unit}` : grouped;
});

const feeDisplay = computed(() => {
  if (!amountValue.value) return '';
  const grouped = formatGroupedNumber(amountValue.value.value);
  return amountValue.value.unit ? `${grouped} ${amountValue.value.unit}` : grouped;
});

const MAINNET_NETWORKS: Record<string, readonly string[]> = {
  BTC: ['bitcoin', 'btc'],
  ETH: ['ethereum', 'eth'],
  TRX: ['tron', 'trx'],
  XLM: ['stellar', 'xlm'],
  BNB: ['bnb smart chain', 'bsc', 'bnb'],
  SOL: ['solana', 'sol'],
  LTC: ['litecoin', 'ltc'],
  DOGE: ['dogecoin', 'doge'],
  XRP: ['ripple', 'xrp', 'xrp ledger'],
  ADA: ['cardano', 'ada'],
  DOT: ['polkadot', 'dot'],
  AVAX: ['avalanche', 'avax'],
  TON: ['ton'],
};

function isMainnetCurrency(unit: string, network?: string) {
  const natives = MAINNET_NETWORKS[unit.trim().toUpperCase()];
  if (!natives) return !network?.trim();
  const chain = network?.trim().toLowerCase() ?? '';
  if (!chain) return true;
  return natives.includes(chain);
}

const currencyValue = computed((): DataGridCurrencyValue | null => {
  const record = asRecord(rawValue.value);
  if (record) {
    const unit = typeof record.unit === 'string' ? record.unit.trim() : '';
    const crypto = typeof record.crypto === 'string' ? record.crypto : undefined;
    const network = typeof record.network === 'string' ? record.network : undefined;
    if (unit || crypto) {
      return { unit: unit || textValue.value, crypto, network };
    }
  }
  const text = textValue.value;
  return text ? { unit: text } : null;
});

const currencyNetwork = computed(() => {
  const value = currencyValue.value;
  if (!value?.network?.trim()) return '';
  if (isMainnetCurrency(value.unit, value.network)) return '';
  return value.network.trim();
});

const isAddressCell = computed(() => ADDRESS_CELL_TYPES.has(String(cellType.value ?? '')));

const STATUS_BY_LABEL: Record<string, TagStatus> = {
  success: 'success',
  completed: 'success',
  paid: 'success',
  transferred: 'success',
  standard: 'success',
  成功: 'success',
  完成: 'success',
  pending: 'warning',
  warning: 'warning',
  警告: 'warning',
  待处理: 'warning',
  processing: 'ready',
  ready: 'ready',
  处理中: 'ready',
  就绪: 'ready',
  failed: 'danger',
  danger: 'danger',
  rejected: 'danger',
  失败: 'danger',
  cancelled: 'invalid',
  canceled: 'invalid',
  invalid: 'invalid',
  expired: 'invalid',
  无效: 'invalid',
  取消: 'invalid',
};

function resolveStatusToken(raw: unknown, label: string): TagStatus {
  if (
    raw === 'danger' ||
    raw === 'warning' ||
    raw === 'success' ||
    raw === 'ready' ||
    raw === 'invalid'
  ) {
    return raw;
  }
  return STATUS_BY_LABEL[label.trim().toLowerCase()] ?? STATUS_BY_LABEL[label.trim()] ?? 'success';
}

const statusValue = computed((): DataGridStatusValue | null => {
  const record = asRecord(rawValue.value);
  if (record && typeof record.label === 'string' && record.label) {
    return {
      label: record.label,
      status: resolveStatusToken(record.status, record.label),
    };
  }
  const label = textValue.value;
  if (!label) return null;
  return {
    label,
    status: resolveStatusToken(undefined, label),
  };
});

const initiatorValue = computed((): DataGridInitiatorValue | null => {
  const record = asRecord(rawValue.value);
  if (record) {
    const api = Boolean(record.api);
    const name = typeof record.name === 'string' ? record.name : '';
    const email = typeof record.email === 'string' ? record.email : '';
    const projectName = typeof record.projectName === 'string' ? record.projectName : '';
    const projectId = typeof record.projectId === 'string' ? record.projectId : '';
    if (api || name || email || projectName || projectId) {
      return { api, name, email, projectName, projectId };
    }
  }
  const text = textValue.value;
  if (!text) return null;
  if (text.includes('@')) return { email: text };
  return { name: text };
});

const initiatorPrimary = computed(() => {
  const value = initiatorValue.value;
  if (!value) return '';
  if (value.api) return value.projectName || value.name || '';
  return value.name || '';
});

const initiatorSecondary = computed(() => {
  const value = initiatorValue.value;
  if (!value) return '';
  if (value.api) return value.projectId || '';
  return value.email ? maskDisplayEmail(value.email) : '';
});

const initiatorCopyText = computed(() => {
  const value = initiatorValue.value;
  if (!value) return '';
  if (value.api) return value.projectId || value.projectName || '';
  return value.email || value.name || '';
});

/** 悬浮：名称 (掩码邮箱)，与 consumer 发起列 tooltip 一致。 */
const initiatorHoverText = computed(() => {
  const primary = initiatorPrimary.value;
  const secondary = initiatorSecondary.value;
  if (primary && secondary) return `${primary} (${secondary})`;
  return primary || secondary;
});

const customLayout = computed((): DataGridCustomLayout => props.column.custom ?? {});

const customValue = computed((): DataGridCustomValue => {
  const record = asRecord(rawValue.value);
  if (record) {
    return {
      text: typeof record.text === 'string' ? record.text : undefined,
      secondary: typeof record.secondary === 'string' ? record.secondary : undefined,
      avatar: typeof record.avatar === 'string' ? record.avatar : undefined,
      icon: typeof record.icon === 'string' ? record.icon : undefined,
      tag: typeof record.tag === 'string' ? record.tag : undefined,
      rightTag: typeof record.rightTag === 'string' ? record.rightTag : undefined,
    };
  }
  const text = textValue.value;
  return text ? { text } : {};
});

const customText = computed(() => customValue.value.text?.trim() || CUSTOM_SLOT_TEXT);

const customSecondary = computed(() => {
  if (!customLayout.value.secondary) return '';
  const raw = customValue.value.secondary?.trim() ?? '';
  if (!raw) return '';
  return looksLikeDisplayEmail(raw) ? maskDisplayEmail(raw) : raw;
});

const customAvatarName = computed(
  () => customValue.value.avatar?.trim() || customText.value,
);

const customIconName = computed(
  () => (customValue.value.icon?.trim() || CUSTOM_DEFAULT_ICON) as IconName,
);

const customTag = computed(() => customValue.value.tag?.trim() || 'Tag');

const customRightTag = computed(() => customValue.value.rightTag?.trim() || 'Tag');

const customCopyText = computed(() => customText.value);
</script>

<template>
  <span v-if="cellType === 'index'" :class="styles.indexCell">
    {{ rowIndex + 1 }}
  </span>

  <span v-else-if="cellType === 'network' && networkValue" :class="styles.networkCell">
    <EgCrypto :name="networkValue.name" size="md" :label="networkValue.label" />
    <EgListFieldOverflowText
      :text="networkValue.label"
      boundary-selector=".eds-data-grid"
    />
  </span>

  <span v-else-if="isAddressCell && addressValue" :class="styles.addressCell">
    <EgCryptoAddressTags
      v-if="addressValue.tags"
      :tags="addressValue.tags"
      reveal-all
    />
    <DataGridCopyText
      :text="addressValue.text"
      middle-ellipsis
      :copy-label="`Copy ${addressValue.text}`"
    >
      <EgCryptoAddressTags
        v-if="addressValue.rightTags"
        :tags="addressValue.rightTags"
        reveal-all
      />
    </DataGridCopyText>
  </span>

  <span v-else-if="cellType === 'amount' && amountDisplay" :class="styles.amountCell">
    <EgCrypto
      v-if="amountValue?.crypto"
      :class="styles.amountCrypto"
      :name="amountValue.crypto"
      size="md"
      :label="amountValue.unit"
    />
    <EgListFieldOverflowText
      :text="amountDisplay"
      tabular
      boundary-selector=".eds-data-grid"
    />
    <EgTag
      v-if="amountValue?.network"
      family="system"
      system-type="stroke-subtle"
      size="sm"
    >
      {{ amountValue.network }}
    </EgTag>
  </span>

  <span v-else-if="cellType === 'currency' && currencyValue" :class="styles.amountCell">
    <EgCrypto
      v-if="currencyValue.crypto"
      :class="styles.amountCrypto"
      :name="currencyValue.crypto"
      size="md"
      :label="currencyValue.unit"
    />
    <EgListFieldOverflowText
      :text="currencyValue.unit"
      boundary-selector=".eds-data-grid"
    />
    <EgTag
      v-if="currencyNetwork"
      family="system"
      system-type="stroke-subtle"
      size="sm"
    >
      {{ currencyNetwork }}
    </EgTag>
  </span>

  <EgListFieldOverflowText
    v-else-if="cellType === 'fee' && feeDisplay"
    :text="feeDisplay"
    tabular
    boundary-selector=".eds-data-grid"
  />

  <span
    v-else-if="cellType === 'initiator' && initiatorPrimary"
    :class="styles.initiatorCell"
  >
    <EgTooltipOverflow
      :tooltip-text="initiatorHoverText"
      menu-copy-inline
      show-tooltip-copy
      :copy-value="initiatorCopyText"
      :copy-label="`Copy ${initiatorCopyText}`"
      semantic-truncated
      boundary-selector=".eds-data-grid"
      host-flex
    >
      <span :class="styles.initiatorBody">
        <EgIcon
          v-if="initiatorValue?.api"
          name="eds-api-box"
          size="sm"
          :class="styles.initiatorApiIcon"
        />
        <span :class="styles.initiatorName">{{ initiatorPrimary }}</span>
      </span>
    </EgTooltipOverflow>
  </span>

  <DataGridCopyText
    v-else-if="cellType === 'callback' && textValue"
    :text="textValue"
    :copy-label="`Copy ${textValue}`"
  />

  <span v-else-if="cellType === 'status' && statusValue" :class="styles.statusCell">
    <EgStatusTag :status="statusValue.status" size="lg" truncate>
      {{ statusValue.label }}
    </EgStatusTag>
  </span>

  <span v-else-if="cellType === 'custom'" :class="styles.customCell">
    <EgAvatar
      v-if="customLayout.avatar"
      :class="styles.customAvatar"
      size="sm"
      :name="customAvatarName"
    />
    <EgIcon
      v-if="customLayout.icon"
      :class="styles.customIcon"
      :name="customIconName"
      size="sm"
    />
    <EgTag
      v-if="customLayout.tag"
      family="system"
      system-type="stroke-subtle"
      size="sm"
    >
      {{ customTag }}
    </EgTag>
    <DataGridCopyText
      v-if="customLayout.copy"
      :text="customCopyText"
      :copy-label="`Copy ${customCopyText}`"
    >
      <template #text>
        <span :class="styles.customBody">
          <EgListFieldOverflowText
            :text="customText"
            boundary-selector=".eds-data-grid"
          />
          <span v-if="customSecondary" :class="styles.customSecondary">{{ customSecondary }}</span>
        </span>
      </template>
      <EgTag
        v-if="customLayout.rightTag"
        family="system"
        system-type="stroke-subtle"
        size="sm"
      >
        {{ customRightTag }}
      </EgTag>
    </DataGridCopyText>
    <template v-else>
      <span :class="styles.customBody">
        <EgListFieldOverflowText
          :text="customText"
          boundary-selector=".eds-data-grid"
        />
        <span v-if="customSecondary" :class="styles.customSecondary">{{ customSecondary }}</span>
      </span>
      <EgTag
        v-if="customLayout.rightTag"
        family="system"
        system-type="stroke-subtle"
        size="sm"
      >
        {{ customRightTag }}
      </EgTag>
    </template>
  </span>

  <EgListFieldOverflowText
    v-else-if="textValue"
    :text="textValue"
    :tabular="cellType === 'time' || cellType === 'serial' || cellType === 'ip'"
    boundary-selector=".eds-data-grid"
  />

  <span v-else :class="[styles.textCell, styles.emptyValue]">--</span>
</template>
