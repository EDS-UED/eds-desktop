import { computed, type ComputedRef, type MaybeRefOrGetter, toValue } from 'vue';
import { ADDRESS_DROPDOWN_MENU_MAX_WIDTH } from '@eds/desktop-components';
import {
  isFlotationBoxSceneAddressKind,
  parseFlotationMaxHeight,
  parseFlotationMenuWidth,
} from './flotationDocCustomize';
import {
  parseSceneAddressMaxHeight,
  parseSceneAddressMaxWidth,
} from './flotationBoxSceneAddressCustomize';

/** `/components/flotation` · `/components/flotation-box` — 地址场景菜单外壳（对齐 Wallet Send）。 */
export function resolveFlotationBoxMenuShellProps(customize: Record<string, unknown>): {
  menuClass: string;
  widthMode: 'fixed' | 'adaptive';
  width: number | undefined;
  maxWidth: number | undefined;
  maxHeight: number | undefined;
  showAdd: boolean;
  listScroll: boolean;
  sceneAddressMenu: boolean;
} {
  const isScene = isFlotationBoxSceneAddressKind(customize);
  const menuWidth = isScene ? undefined : parseFlotationMenuWidth(customize);
  const sceneMaxWidth =
    parseSceneAddressMaxWidth(customize) ?? ADDRESS_DROPDOWN_MENU_MAX_WIDTH;

  return {
    menuClass: isScene ? '' : 'eds-flotation-menu--box-doc',
    widthMode: isScene ? 'fixed' : menuWidth != null ? 'fixed' : 'adaptive',
    width: isScene ? sceneMaxWidth : menuWidth,
    maxWidth: isScene ? sceneMaxWidth : undefined,
    maxHeight: isScene
      ? parseSceneAddressMaxHeight(customize)
      : parseFlotationMaxHeight(customize),
    showAdd: isScene ? false : Boolean(customize.showAdd),
    listScroll: isScene,
    sceneAddressMenu: isScene,
  };
}

export type FlotationBoxMenuShellProps = ReturnType<typeof resolveFlotationBoxMenuShellProps>;

export function useFlotationBoxMenuShellProps(
  customize: MaybeRefOrGetter<Record<string, unknown>>,
): ComputedRef<FlotationBoxMenuShellProps> {
  return computed(() => resolveFlotationBoxMenuShellProps(toValue(customize)));
}