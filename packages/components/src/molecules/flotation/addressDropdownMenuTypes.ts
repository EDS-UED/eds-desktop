export type EgAddressDropdownMenuTab = {
  id: string;
  label: string;
  icon: string;
};

export type EgAddressDropdownMenuItemProps = {
  address: string;
  alias?: string;
  trailingLabel?: string;
  disabled?: boolean;
  focused?: boolean;
  showCheckbox?: boolean;
  checked?: boolean;
};