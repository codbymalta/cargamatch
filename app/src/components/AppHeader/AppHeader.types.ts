export interface AppHeaderNavigationItem {
  id: string;
  label: string;
  active?: boolean;
  onClick?: () => void;
}

export interface AppHeaderPrimaryAction {
  label: string;
  onClick?: () => void;
}

export interface AppHeaderAccount {
  label: string;
  value: string;
}

export interface AppHeaderProps {
  brandIcon?: string;
  navigation?: AppHeaderNavigationItem[];
  primaryAction?: AppHeaderPrimaryAction;
  account?: AppHeaderAccount;
  onLogout?: () => void;
}
