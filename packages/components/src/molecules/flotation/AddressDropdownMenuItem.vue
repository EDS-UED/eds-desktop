<script setup lang="ts">
import { computed, onBeforeUnmount, ref, useAttrs } from 'vue';
import { EgIcon } from '../../atoms/icons';
import { EgIconButton } from '../icon-button';
import { EgTag, type TagSystemType } from '../tag';
import { EgTooltipOverflow } from '../tooltip';
import { COPYABLE_OVERFLOW_TOOLTIP_MAX_WIDTH } from '../tooltip/textOverflowTooltipConstants';
import { truncateAddressMiddle } from '../crypto-combo/cryptoAddressUtils';
import { copyToClipboard } from '../../utils/copyToClipboard';
import EgFlotationMenuItem from './FlotationMenuItem.vue';
import styles from './AddressDropdownMenu.module.css';

defineOptions({ inheritAttrs: false });

const attrs = useAttrs();

const props = withDefaults(
  defineProps<{
    address: string;
    alias?: string;
    trailingLabel?: string;
    disabled?: boolean;
    focused?: boolean;
    showCheckbox?: boolean;
    checked?: boolean;
    showCopy?: boolean;
    copyLabel?: string;
    inactiveTagLabel?: string;
    trustlineMissingTagLabel?: string;
    showInactiveTag?: boolean;
    showTrustlineMissingTag?: boolean;
    inactiveTagSystemType?: TagSystemType;
    /** 地址悬浮等窄面板；下拉地址默认完整展示（对齐 Wallet Send）。 */
    truncateAddress?: boolean;
  }>(),
  {
    disabled: false,
    focused: false,
    showCheckbox: false,
    checked: false,
    showCopy: false,
    copyLabel: 'Copy',
    showInactiveTag: false,
    showTrustlineMissingTag: false,
    inactiveTagSystemType: 'gray',
    truncateAddress: false,
  },
);

const emit = defineEmits<{
  click: [event: MouseEvent];
  'update:checked': [value: boolean];
}>();

const displayAddress = computed(() =>
  props.truncateAddress
    ? truncateAddressMiddle(props.address)
    : props.address,
);
const copied = ref(false);
let copiedResetTimer: ReturnType<typeof setTimeout> | undefined;

async function onCopy(event: MouseEvent) {
  event.stopPropagation();
  event.preventDefault();
  const copiedOk = await copyToClipboard(props.address);
  if (!copiedOk) return;
  copied.value = true;
  if (copiedResetTimer) clearTimeout(copiedResetTimer);
  copiedResetTimer = setTimeout(() => {
    copied.value = false;
  }, 2000);
}

function onClick(event: MouseEvent) {
  if (props.showCopy) {
    void onCopy(event);
    return;
  }
  emit('click', event);
}

onBeforeUnmount(() => {
  if (copiedResetTimer) clearTimeout(copiedResetTimer);
});
</script>

<template>
  <EgFlotationMenuItem
    v-bind="attrs"
    box-type="text"
    label-wrap
    :disabled="disabled"
    :focused="focused"
    :show-tag="false"
    :show-checkbox="showCheckbox"
    :checked="checked"
    @click="onClick"
    @update:checked="emit('update:checked', $event)"
  >
    <span :class="styles.rowMain">
      <EgTag
        v-if="alias?.trim()"
        family="system"
        system-type="solid-brand"
        size="sm"
      >
        {{ alias }}
      </EgTag>
      <EgTooltipOverflow
        :tooltip-text="address"
        :copy-value="address"
        :copy-label="copyLabel"
        :show-tooltip-copy="showCopy"
        :semantic-truncated="truncateAddress"
        :menu-alias="alias?.trim() || undefined"
        :measure-class="styles.rowAddress"
        :host-class="styles.rowAddressTooltipHost"
        host-flex
        defer-hover-target
        boundary-selector=".eds-crypto-address-tooltip-menu"
        :max-width="COPYABLE_OVERFLOW_TOOLTIP_MAX_WIDTH"
      >
        {{ displayAddress }}
      </EgTooltipOverflow>
      <EgTag
        v-if="showInactiveTag && inactiveTagLabel"
        family="system"
        :system-type="inactiveTagSystemType"
        size="sm"
      >
        {{ inactiveTagLabel }}
      </EgTag>
      <EgTag
        v-if="showTrustlineMissingTag && trustlineMissingTagLabel"
        family="system"
        system-type="gray"
        size="sm"
      >
        {{ trustlineMissingTagLabel }}
      </EgTag>
      <EgTag
        v-if="trailingLabel?.trim()"
        :class="styles.rowTrailingTag"
        family="system"
        system-type="stroke-subtle"
        size="sm"
      >
        {{ trailingLabel }}
      </EgTag>
      <span
        v-if="showCopy"
        :class="[styles.copyButton, copied && styles.copyButtonCopied]"
        @click.stop
      >
        <EgIconButton
          shape="square"
          size="xs"
          :label="copyLabel"
          @click="onCopy"
        >
          <EgIcon :name="copied ? 'eds-enable-fill' : 'eds-copy'" fit />
        </EgIconButton>
      </span>
    </span>
  </EgFlotationMenuItem>
</template>