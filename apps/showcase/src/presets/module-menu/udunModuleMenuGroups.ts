import type { ModuleMenuPresetGroup } from './cregisModuleMenuGroups';
import { moduleMenuComponentDefaultPresetGroups } from './moduleMenuComponentDefaultPreset';

export {
  getUdunModuleMenuGroups,
  udunModuleMenuByTitle,
} from '@eds/desktop-components';

/** 未配置模块回退：组件场景默认菜单（snippet 生成等；运行时 preset 见 components）。 */
export const udunDefaultModuleMenuGroups: ModuleMenuPresetGroup[] =
  moduleMenuComponentDefaultPresetGroups;