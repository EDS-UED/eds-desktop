import { computed, type ComputedRef, inject, type InjectionKey } from 'vue';

export const NAV_BAR_SHOW_MODULE_LABELS_KEY: InjectionKey<ComputedRef<boolean>> = Symbol(
  'navBarShowModuleLabels',
);

export function useNavBarShowModuleLabels(): ComputedRef<boolean> {
  const injected = inject(NAV_BAR_SHOW_MODULE_LABELS_KEY, undefined);
  return injected ?? computed(() => true);
}