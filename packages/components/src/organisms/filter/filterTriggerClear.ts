/** 筛选值编辑器：modelValue 有有效选中时展示触发器清除。 */
export function filterTriggerHasSelection(modelValue: string): boolean {
  const raw = modelValue.trim();
  if (!raw) return false;
  return raw.split(',').some((item) => item.trim());
}