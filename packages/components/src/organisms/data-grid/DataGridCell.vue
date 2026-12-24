<script setup lang="ts">
import { computed } from 'vue';
import { EgCrypto } from '../../atoms/crypto';
import { EgCryptoAddressTags } from '../../molecules/crypto-combo';
import { EgListFieldOverflowText } from '../../molecules/list-field';
import { EgStatusTag, EgTag, type TagStatus } from '../../molecules/tag';
import { formatGroupedNumber } from '../../utils/formatGroupedNumber';
import { maskDisplayEmail } from '../../utils/maskDisplayEmail';
import DataGridCopyText from './DataGridCopyText.vue';
import styles from './DataGrid.module.css';
import type {
  DataGridAddressValue,
  DataGridAmountValue,
  DataGridColumn,
  DataGridItem,
  DataGridNetworkValue,
  DataGridStatusValue,
} from './types';

const ADDRESS_CELL_TYPES = new Set(['address', 'sender', 'receiver']);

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

const initiatorDisplay = computed(() => maskDisplayEmail(textValue.value));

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

const isAddressCell = computed(() => ADDRESS_CELL_TYPES.has(String(cellType.value ?? '')));

const STATUS_BY_LABEL: Record<string, TagStatus> = {
  success: 'success',
  completed: 'success',
  paid: 'success',
  transferred: 'success',
  standard: 'success',
  pending: 'warning',
  warning: 'warning',
  processing: 'ready',
  ready: 'ready',
  failed: 'danger',
  danger: 'danger',
  rejected: 'danger',
  cancelled: 'invalid',
  canceled: 'invalid',
  invalid: 'invalid',
  expired: 'invalid',
};

const statusValue = computed((): DataGridStatusValue | null => {
  const record = asRecord(rawValue.value);
  if (record && typeof record.label === 'string' && record.label) {
    const status = record.status;
    return {
      label: record.label,
      status:
        status === 'danger' ||
        status === 'warning' ||
        status === 'success' ||
        status === 'ready' ||
        status === 'invalid'
          ? status
          : 'success',
    };
  }
  const label = textValue.value;
  if (!label) return null;
  return {
    label,
    status: STATUS_BY_LABEL[label.trim().toLowerCase()] ?? 'success',
  };
});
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
    />
  </span>

  <span v-else-if="cellType === 'hash' && textValue" :class="styles.addressCell">
    <DataGridCopyText
      :text="textValue"
      middle-ellipsis
      :copy-label="`Copy ${textValue}`"
    />
  </span>

  <span v-else-if="cellType === 'amount' && amountDisplay" :class="styles.amountCell">
    <EgCrypto
      v-if="amountValue?.crypto"
      :name="amountValue.crypto"
      size="md"
      :label="amountValue.unit"
    />
    <span :class="styles.amountText">{{ amountDisplay }}</span>
    <EgTag
      v-if="amountValue?.network"
      family="system"
      system-type="stroke-subtle"
      size="sm"
    >
      {{ amountValue.network }}
    </EgTag>
  </span>

  <span
    v-else-if="cellType === 'fee' && feeDisplay"
    :class="[styles.textCell, styles.amountCell]"
  >
    {{ feeDisplay }}
  </span>

  <DataGridCopyText
    v-else-if="cellType === 'initiator' && textValue"
    :text="textValue"
    :display-text="initiatorDisplay"
    :copy-label="`Copy ${textValue}`"
  />

  <DataGridCopyText
    v-else-if="cellType === 'callback' && textValue"
    :text="textValue"
    :copy-label="`Copy ${textValue}`"
  />

  <span v-else-if="cellType === 'status' && statusValue" :class="styles.statusCell">
    <EgStatusTag :status="statusValue.status" size="lg">
      {{ statusValue.label }}
    </EgStatusTag>
  </span>

  <EgListFieldOverflowText
    v-else-if="textValue"
    :text="textValue"
    :tabular="cellType === 'time' || cellType === 'serial' || cellType === 'ip'"
    boundary-selector=".eds-data-grid"
  />

  <span v-else :class="[styles.textCell, styles.emptyValue]">--</span>
</template>
