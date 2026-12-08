
import {
  LayoutDashboard,
  ChartColumn,
  History,
  Settings
} from 'lucide-react';

// Pages displayed in the sidebar and bottom navigation
export const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'analytics', label: 'Analytics', icon: ChartColumn },
  { id: 'history', label: 'History', icon: History },
  { id: 'settings', label: 'Settings', icon: Settings }
];

// All valid application routes, including authentication pages
export const VIEWS = [
  ...NAV_ITEMS.map((item) => item.id),
  'login',
  'signup',
  'forgot',
  'profile'
];
