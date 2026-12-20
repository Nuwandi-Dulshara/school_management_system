import type { LucideIcon } from 'lucide-react';

export interface PublicNavItem {
  key: string;
  labelKey: string;
  path: string;
  isImplemented: boolean;
}

export interface DashboardNavItem {
  id: string;
  labelKey: string;
  path: string;
  icon: LucideIcon;
  plannedPhase: string;
}

export interface DashboardNavGroup {
  groupKey: string;
  groupLabelKey: string;
  items: DashboardNavItem[];
}

