import React from 'react';
import { useRouter } from '../../utils/router';
import { LayoutDashboard, Droplets, AlertTriangle, ClipboardList, Truck, Users, Bell, User, Settings } from 'lucide-react';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import { BloodBankDashboard } from './BloodBankDashboard';
import { BloodInventoryPage } from './BloodInventoryPage';
import { BloodBankDonors } from './BloodBankDonors';
import { IncomingRequests } from './IncomingRequests';
import { DispatchBlood } from './DispatchBlood';
import { NotificationsPage } from '../common/NotificationsPage';
import { ProfilePage } from '../common/ProfilePage';
import { SettingsPage } from '../common/SettingsPage';

const items = [
  { label: 'Dashboard', href: '/blood-bank', icon: <LayoutDashboard className="w-4 h-4" /> },
  { label: 'Blood Inventory', href: '/blood-bank/inventory', icon: <Droplets className="w-4 h-4" /> },
  { label: 'Incoming Requests', href: '/blood-bank/requests', icon: <ClipboardList className="w-4 h-4" /> },
  { label: 'Dispatch Blood', href: '/blood-bank/dispatch', icon: <Truck className="w-4 h-4" /> },
  { label: 'Donor Management', href: '/blood-bank/donors', icon: <Users className="w-4 h-4" /> },
  { label: 'Expiry Alerts', href: '/blood-bank/expiry', icon: <AlertTriangle className="w-4 h-4" /> },
  { label: 'Notifications', href: '/blood-bank/notifications', icon: <Bell className="w-4 h-4" /> },
  { label: 'Profile', href: '/blood-bank/profile', icon: <User className="w-4 h-4" /> },
  { label: 'Settings', href: '/blood-bank/settings', icon: <Settings className="w-4 h-4" /> },
];

function BloodBankPage() {
  const { path } = useRouter();
  if (path === '/blood-bank/inventory') return <BloodInventoryPage />;
  if (path === '/blood-bank/expiry') return <BloodInventoryPage />;
  if (path === '/blood-bank/requests') return <IncomingRequests />;
  if (path === '/blood-bank/dispatch') return <DispatchBlood />;
  if (path === '/blood-bank/donors') return <BloodBankDonors />;
  if (path === '/blood-bank/notifications') return <NotificationsPage />;
  if (path === '/blood-bank/profile') return <ProfilePage />;
  if (path === '/blood-bank/settings') return <SettingsPage />;
  return <BloodBankDashboard />;
}

export function BloodBankRouter() {
  return (
    <DashboardLayout sidebarItems={items} roleName="Blood Bank" roleColor="text-rose-600 dark:text-rose-400">
      <BloodBankPage />
    </DashboardLayout>
  );
}
