import type { InjectionKey, Ref } from 'vue';

/** Layout Skid 动效 — DS 内部用 recipe shift duration + `--motion-recipe-shift` 属性子集。 */
export const SKID_PUSH_TRANSITION_MS = 300;

/**
 * Skid 是否仍影响主内容区（尾列隐藏、操作区隐藏等）。
 * 关闭 Skid 时在推动动效结束后再变为 false。
 */
export const SKID_AFFECTING_MAIN_KEY: InjectionKey<Ref<boolean>> = Symbol('edsLayoutSkidAffectingMain');

/**
 * Skid 开合的即时状态 + 面板宽度。主区内按像素排版的组件（EgDataList）据此在推动开始的同一帧
 * 直接算出终态布局；仅靠 ResizeObserver 时只能在推动结束后才拿到新宽度，列宽会与主区脱节。
 */
export type SkidShiftContext = {
  open: Readonly<Ref<boolean>>;
  panelWidthPx: () => number;
};

export const SKID_SHIFT_KEY: InjectionKey<SkidShiftContext> = Symbol('edsLayoutSkidShift');

/** EgLayout 注入：EgSkid 关闭按钮会调用以触发 v-model:show-skid。 */
export const SKID_REQUEST_CLOSE_KEY: InjectionKey<() => void> = Symbol('edsLayoutSkidRequestClose');
