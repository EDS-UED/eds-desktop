import type { CryptoAddressSideTags } from '../../molecules/crypto-combo/cryptoAddressTypes';
import type { FormSubmissionType } from '../../molecules/feedback/FormSubmission.vue';

export type DetailItemValueAddressSideFeedbackPlacement = 'inline' | 'tag-tooltip';

export type DetailItemValueAddressSideFeedback = {
  type?: FormSubmissionType;
  text: string;
  showLink?: boolean;
  /**
   * inline：Tag 下方 EgFormSubmission；
   * tag-tooltip（默认）：行内不展示，悬停 aml-danger / aml-suspicious 地址侧 Tag 时在 tooltip 内展示。
   */
  placement?: DetailItemValueAddressSideFeedbackPlacement;
};

export type DetailValueType = 'text' | 'crypto' | 'user';

export type DetailValueSymbolKind = 'crypto' | 'avatar';

export type DetailItemTagFamily = 'system' | 'status';

export type DetailItemTagStatus = 'danger' | 'warning' | 'success' | 'ready' | 'invalid';

export type DetailItemTagSystemType =
  | 'subtle'
  | 'solid-brand'
  | 'solid-red'
  | 'gray'
  | 'stroke-subtle'
  | 'stroke-solid';

/** Sender / Receiver — 单地址 · 多地址默认 · 多地址展开 · 数量 Orders（Figma 2267:11822 / 2267:11830） */
export type DetailAddressLayout =
  | 'single'
  | 'multi-collapsed'
  | 'multi-expanded'
  | 'multi-orders';

export type DetailPersonDeviceInfo = {
  deviceType: string;
  deviceId: string;
  ip: string;
};

export type DetailItemValueEntry = {
  value: string;
  tag?: string;
  tagFamily?: DetailItemTagFamily;
  tagStatus?: DetailItemTagStatus;
  tagSystemType?: DetailItemTagSystemType;
  tagBeforeValue?: boolean;
  /** 展开态下行尾虚线分隔（最后一行不加） */
  dashed?: boolean;
  /** Sender / Receiver 地址行内 Tag（与 EgCryptoAddress 对齐）。 */
  valueAddressSideTags?: CryptoAddressSideTags;
  /** 展示全部 Tag（不折叠 +N）。 */
  valueAddressSideTagsRevealAll?: boolean;
  /** Tag 置于别名/地址行下方。 */
  valueAddressSideTagsBelow?: boolean;
  /** 地址侧风险反馈（黑名单等）；默认悬停风险 Tag 的 tooltip，见 `placement`。 */
  valueAddressSideFeedback?: DetailItemValueAddressSideFeedback;
  /** 次要 value 文案（60% 字色，如钱包编号）。 */
  valueMuted?: boolean;
  /** 币种阈值行 leading 符号文案（如 BTC）。 */
  valueLeading?: string;
  /** 币种阈值行图标（eds-* crypto name）。 */
  valueIcon?: string;
};

export type DetailItemData = {
  key?: string;
  title: string;
  /** Title 区 leading 图标；Apply_Item 变体行请用 createDetailApplyItemRow，勿手改挂件。 */
  titleIcon?: string;
  showTitleIcon?: boolean;
  value: string;
  valueIcon?: string;
  valueType?: DetailValueType;
  tag?: string;
  /** Value 区 Tag 语义族（默认 system · stroke-subtle） */
  tagFamily?: DetailItemTagFamily;
  tagStatus?: DetailItemTagStatus;
  tagSystemType?: DetailItemTagSystemType;
  /** 仅渲染 Tag、不展示 value 文案（如 Status 行） */
  valueTagOnly?: boolean;
  /** Tag 在 value 文案之前（如 Sender / Receiver 品牌 pill） */
  tagBeforeValue?: boolean;
  /** Value 区 leading 符号（币种 / 头像） */
  showValueSymbol?: boolean;
  valueSymbolKind?: DetailValueSymbolKind;
  valueSymbolCrypto?: string;
  valueSymbolAvatarName?: string;
  /** Value 区 trailing：Link → Copy → AddressBook → AML → Browser */
  showValueLink?: boolean;
  valueLinkLabel?: string;
  showValueCopy?: boolean;
  showValueAddressBook?: boolean;
  showValueAmlSearch?: boolean;
  showValueBrowser?: boolean;
  /** Figma Popup Detail-Item · Dashed=Yes — 行下缩进分隔线 */
  dashed?: boolean;
  /** Sender / Receiver 地址展示形态；默认 single */
  addressLayout?: DetailAddressLayout;
  /** 多地址条目；首条与 value/tag 对齐，展开态渲染全部 */
  valueEntries?: DetailItemValueEntry[];
  /** 多地址默认态计数；省略时用 valueEntries.length */
  addressCount?: number;
  /** 多地址「查看更多 / 收起」链文案；有值时渲染 EgLinkButton。multi-expanded 全部展示后仍可传入收起文案。 */
  addressViewMoreLabel?: string;
  /** 同一行内连续展示多条 value 文案（如钱包名 + 编号）。 */
  inlineValueEntries?: boolean;
  /** 复制按钮写入剪贴板的文案；省略时用 entry.value。 */
  valueCopyText?: string;
  /** 人员类 value 次要文案（如脱敏邮箱）；有值时渲染为「名称｜次要文案」。 */
  valueSecondary?: string;
  /** 人员类 value 设备信息；有值时在名称/邮箱后渲染 info 触发器。 */
  valueDeviceInfo?: DetailPersonDeviceInfo;
};

export type DetailSectionData = {
  key?: string;
  title?: string;
  items: DetailItemData[];
  showCollapse?: boolean;
  collapseLabel?: string;
  showDivider?: boolean;
};

export function createDefaultDetailSections(sectionTitle = 'Section'): DetailSectionData[] {
  const sampleItem = (key: string): DetailItemData => ({
    key,
    title: 'Title',
    titleIcon: 'eds-add',
    value: 'Value',
    valueIcon: 'eds-zec-zcash',
    valueType: 'crypto',
    tag: 'Tag',
  });

  return [
    {
      key: 'section-a',
      title: sectionTitle,
      showDivider: true,
      showCollapse: true,
      items: [sampleItem('a1'), sampleItem('a2'), sampleItem('a3')],
    },
    {
      key: 'section-b',
      showCollapse: true,
      items: [sampleItem('b1'), sampleItem('b2'), sampleItem('b3')],
    },
  ];
}
