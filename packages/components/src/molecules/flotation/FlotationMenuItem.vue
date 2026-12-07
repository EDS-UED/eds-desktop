<script setup lang="ts">
import { computed, inject, provide, ref, useSlots } from 'vue';
import {
  WALLET_BALANCE_MASK_CARD,
  WALLET_BALANCE_VISIBLE_KEY,
} from './walletBalanceVisibilityContext';
import { EgCrypto, type CryptoName } from '../../atoms/crypto';
import { EgIcon } from '../../atoms/icons';
import { EgCheckbox } from '../toggle';
import { EgMessage, EgReddot, type MessageType } from '../feedback';
import { MESSAGE_PARENT_FOCUSED_KEY } from '../feedback/messageFocusContext';
import { EgTag, type TagStatus } from '../tag';
import styles from './Flotation.module.css';

/**
 * Figma Box Type（2059:4167）
 * - text：文案行
 * - symbol-text：前置 EgIcon + 文案
 * - image-text：前置图像/币种图标 + 文案（可带 Message）
 */
export type FlotationBoxType = 'text' | 'symbol-text' | 'image-text' | 'wallet-card';

const props = withDefaults(
  defineProps<{
    /** 预置布局类型；#content 内可完全替换本组件。 */
    boxType?: FlotationBoxType;
    label?: string;
    disabled?: boolean;
    focused?: boolean;
    showCheckbox?: boolean;
    checked?: boolean;
    checkboxIndeterminate?: boolean;
    /** 文案使用 --text-danger-primary（Batch Bar 危险 Label 等）。 */
    danger?: boolean;
    showTag?: boolean;
    tagText?: string;
    /** 嵌套 EgTag family=status size=sm */
    tagStatus?: TagStatus;
    /** 模式 Tag（EgTag family=system stroke-subtle size=sm）。 */
    modeTag?: string;
    showReddot?: boolean;
    showCascader?: boolean;
    showMessage?: boolean;
    messageText?: string;
    messageType?: MessageType;
    /** Message 不随行聚焦态变化（计数 etc. 聚焦/未聚焦视觉一致时）。 */
    messageStatic?: boolean;
    symbolIcon?: string;
    /** 文案区允许多行换行（场景化地址等长文本）。 */
    labelWrap?: boolean;
    /** 行内嵌套 EgIconButton 等交互控件时用 div，避免 button 嵌套导致复制等点击失效。 */
    hostTag?: 'button' | 'div';
    walletSignatureTag?: string;
    walletShardActive?: boolean;
    walletBalance?: string;
    walletShardLabel?: string;
    /** 行尾注释（主文案右侧，13px / medium / 60% 主色）。 */
    remark?: string;
  }>(),
  {
    boxType: 'text',
    label: 'Label',
    disabled: false,
    focused: false,
    showCheckbox: false,
    checked: false,
    checkboxIndeterminate: false,
    danger: false,
    showTag: false,
    tagText: 'Tag',
    tagStatus: 'danger',
    modeTag: undefined,
    showReddot: false,
    showCascader: false,
    showMessage: false,
    messageText: '0',
    messageType: 'subtle',
    messageStatic: false,
    symbolIcon: 'eds-add',
    labelWrap: false,
    hostTag: 'button',
    walletSignatureTag: undefined,
    walletShardActive: true,
    walletBalance: undefined,
    walletShardLabel: 'Sharding',
  },
);

const isWalletCard = computed(() => props.boxType === 'wallet-card');

const walletBalanceVisible = inject(WALLET_BALANCE_VISIBLE_KEY, ref(true));
const walletBalanceDisplay = computed(() => {
  if (!props.walletBalance) return '';
  return walletBalanceVisible.value ? props.walletBalance : WALLET_BALANCE_MASK_CARD;
});

const emit = defineEmits<{
  click: [event: MouseEvent];
  'update:checked': [value: boolean];
}>();

const slots: ReturnType<typeof useSlots> = useSlots();

const showLeading = computed(
  () =>
    Boolean(slots.leading) ||
    props.boxType === 'symbol-text' ||
    props.boxType === 'image-text',
);

const showModeTag = computed(() => Boolean(props.modeTag?.trim()));

const showRemark = computed(() => Boolean(props.remark?.trim()));

const showTrailing = computed(
  () =>
    showRemark.value ||
    props.showReddot ||
    props.showCascader ||
    props.showMessage ||
    Boolean(slots.trailing) ||
    Boolean(slots.message),
);

const showTagGroup = computed(
  () => props.showTag || showModeTag.value || Boolean(slots.tag) || Boolean(slots.modeTag),
);

const leadingAsset = computed(() => props.symbolIcon);

const leadingCryptoName = computed(() => leadingAsset.value as CryptoName);

const itemClass = computed(() => [
  isWalletCard.value ? styles.walletCardRoot : styles.boxRoot,
  !isWalletCard.value && props.labelWrap && styles.boxRootLabelWrap,
  !isWalletCard.value && props.focused && styles.boxFocused,
  isWalletCard.value && props.focused && styles.walletCardFocused,
  props.disabled && styles.boxDisabled,
]);

const isMessageFocused = computed(() => !props.messageStatic && props.focused);
provide(MESSAGE_PARENT_FOCUSED_KEY, isMessageFocused);

function onClick(event: MouseEvent) {
  if (props.disabled) return;
  emit('click', event);
}

function onKeydown(event: KeyboardEvent) {
  if (props.disabled) return;
  if (event.key !== 'Enter' && event.key !== ' ') return;
  event.preventDefault();
  emit('click', event as unknown as MouseEvent);
}
</script>

<template>
  <component
    :is="hostTag"
    :type="hostTag === 'button' ? 'button' : undefined"
    class="eds-flotation-menu-item"
    :class="itemClass"
    :disabled="hostTag === 'button' ? disabled : undefined"
    :aria-disabled="hostTag === 'div' && disabled ? true : undefined"
    :role="hostTag === 'div' ? 'menuitem' : undefined"
    :tabindex="hostTag === 'div' && !disabled ? 0 : undefined"
    :aria-pressed="hostTag === 'button' && (focused || undefined)"
    @click="onClick"
    @keydown="hostTag === 'div' ? onKeydown : undefined"
  >
    <template v-if="isWalletCard">
      <div :class="styles.walletCardInner">
        <div :class="styles.walletCardTopRow">
          <span :class="styles.walletCardTitleRow">
            <span :class="['typography-body-small', styles.walletCardTitle]">{{ label }}</span>
            <span v-if="walletSignatureTag?.trim()" :class="styles.walletCardTag">
              <EgTag family="system" system-type="stroke-subtle" size="sm">
                {{ walletSignatureTag }}
              </EgTag>
            </span>
          </span>
        </div>
        <div :class="styles.walletCardMetaRow">
          <span
            :class="[
              styles.walletCardShard,
              walletShardActive ? styles.walletCardShardActive : styles.walletCardShardInactive,
            ]"
          >
            <span class="typography-footnote">{{ walletShardLabel }}</span>
            <span :class="styles.walletCardShardIcon">
              <EgIcon
                :name="walletShardActive ? 'eds-enable-fill' : 'eds-close-circle-fill'"
                size="sm"
                fit
              />
            </span>
          </span>
        </div>
        <p
          v-if="walletBalance"
          :class="['typography-body-medium-strong', styles.walletCardBalance]"
        >
          {{ walletBalanceDisplay }}
        </p>
      </div>
    </template>
    <template v-else>
    <span
      v-if="showCheckbox || slots.checkbox"
      :class="styles.boxCheckbox"
      @click.stop
    >
      <slot name="checkbox">
        <EgCheckbox
          :model-value="checked"
          :indeterminate="checkboxIndeterminate"
          :disabled="disabled"
          @update:model-value="emit('update:checked', $event)"
        />
      </slot>
    </span>

    <span
      v-if="showLeading"
      :class="[styles.boxLeading, boxType === 'image-text' && styles.boxLeadingImage]"
    >
      <slot name="leading">
        <EgCrypto
          v-if="boxType === 'image-text'"
          :name="leadingCryptoName"
          size="md"
          fit
        />
        <EgIcon v-else :name="leadingAsset" size="sm" fit />
      </slot>
    </span>

    <span
      :class="[
        styles.boxMain,
        showTrailing && styles.boxMainGrow,
        labelWrap && styles.boxMainLabelWrap,
      ]"
    >
      <span
        :class="[
          styles.boxLabel,
          danger && styles.boxLabelDanger,
          labelWrap && styles.boxLabelWrap,
        ]"
      >
        <slot>{{ label }}</slot>
      </span>
      <span v-if="showTagGroup" :class="styles.boxTagGroup">
        <span v-if="showModeTag || slots.modeTag" :class="styles.boxTag">
          <slot name="modeTag">
            <EgTag family="system" system-type="stroke-subtle" size="sm">
              {{ modeTag }}
            </EgTag>
          </slot>
        </span>
        <span v-if="showTag || slots.tag" :class="styles.boxTag">
          <slot name="tag">
            <EgTag family="status" size="sm" :status="tagStatus">{{ tagText }}</EgTag>
          </slot>
        </span>
      </span>
    </span>

    <span v-if="showTrailing" :class="styles.boxTrailing">
      <slot name="trailing">
        <span v-if="showRemark" :class="styles.boxRemark">{{ remark }}</span>
        <span v-if="showMessage || slots.message" :class="styles.boxMessage">
          <slot name="message">
            <EgMessage
              :type="messageType"
              :text="messageText"
              :focused="messageStatic ? false : undefined"
              :focus-background="messageType === 'subtle' ? 'same-white' : 'inherit'"
            />
          </slot>
        </span>
        <EgReddot v-if="showReddot" />
        <span v-if="showCascader" :class="styles.boxCascader" aria-hidden="true">
          <EgIcon name="eds-arrow-right-mini-ios" size="sm" fit />
        </span>
      </slot>
    </span>
    </template>
  </component>
</template>
