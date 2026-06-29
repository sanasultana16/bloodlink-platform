import React from 'react';
import { useRouter } from '../../utils/router';
import { LayoutDashboard, Package, History, Bell, User, Settings, Navigation } from 'lucide-react';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import { DeliveryDashboard } from './DeliveryDashboard';
import { ActiveDelivery } from './ActiveDelivery';
import { DeliveryHistoryPage } from './DeliveryHistoryPage';
import { NotificationsPage } from '../common/NotificationsPage';
import { ProfilePage } from '../common/ProfilePage';
import { SettingsPage } from '../common/SettingsPage';

const items = [
  { label: 'Dashboard', href: '/delivery', icon: <LayoutDashboard className="w-4 h-4" /> },
  { label: 'Active Delivery', href: '/delivery/active', icon: <Navigation className="w-4 h-4" /> },
  { label: 'Pickup Details', href: '/delivery/pickup', icon: <Package className="w-4 h-4" /> },
  { label: 'Delivery History', href: '/delivery/history', icon: <History className="w-4 h-4" /> },
  { label: 'Notifications', href: '/delivery/notifications', icon: <Bell className="w-4 h-4" /> },
  { label: 'Profile', href: '/delivery/profile', icon: <User className="w-4 h-4" /> },
  { label: 'Settings', href: '/delivery/settings', icon: <Settings className="w-4 h-4" /> },
];

function DeliveryPage() {
  const { path } = useRouter();
  if (path === '/delivery/active' || path === '/delivery/pickup') return <ActiveDelivery />;
  if (path === '/delivery/history') return <DeliveryHistoryPage />;
  if (path === '/delivery/notifications') return <NotificationsPage />;
  if (path === '/delivery/profile') return <ProfilePage />;
  if (path === '/delivery/settings') return <SettingsPage />;
  return <DeliveryDashboard />;
}

export function DeliveryRouter() {
  return (
    <DashboardLayout sidebarItems={items} roleName="Delivery Partner" roleColor="text-amber-600 dark:text-amber-400">
      <DeliveryPage />
    </DashboardLayout>
  );
}
