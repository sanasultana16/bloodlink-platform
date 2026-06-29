import React from 'react';
import { useRouter } from '../../utils/router';
import { LayoutDashboard, Users, Building2, Heart, Truck, BarChart3, Bell, User, Settings } from 'lucide-react';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import { AdminDashboard } from './AdminDashboard';
import { ManageUsers } from './ManageUsers';
import { ManageHospitals } from './ManageHospitals';
import { ManageBloodBanks } from './ManageBloodBanks';
import { ManageDonors } from './ManageDonors';
import { ManageDelivery } from './ManageDelivery';
import { AdminReports } from './AdminReports';
import { NotificationsPage } from '../common/NotificationsPage';
import { ProfilePage } from '../common/ProfilePage';
import { SettingsPage } from '../common/SettingsPage';

const items = [
  { label: 'Dashboard', href: '/admin', icon: <LayoutDashboard className="w-4 h-4" /> },
  { label: 'Manage Users', href: '/admin/users', icon: <Users className="w-4 h-4" /> },
  { label: 'Hospitals', href: '/admin/hospitals', icon: <Building2 className="w-4 h-4" /> },
  { label: 'Blood Banks', href: '/admin/blood-banks', icon: <Heart className="w-4 h-4" /> },
  { label: 'Donors', href: '/admin/donors', icon: <Users className="w-4 h-4" /> },
  { label: 'Delivery Partners', href: '/admin/delivery', icon: <Truck className="w-4 h-4" /> },
  { label: 'Reports & Analytics', href: '/admin/reports', icon: <BarChart3 className="w-4 h-4" /> },
  { label: 'Notifications', href: '/admin/notifications', icon: <Bell className="w-4 h-4" /> },
  { label: 'Profile', href: '/admin/profile', icon: <User className="w-4 h-4" /> },
  { label: 'Settings', href: '/admin/settings', icon: <Settings className="w-4 h-4" /> },
];

function AdminPage() {
  const { path } = useRouter();
  if (path === '/admin/users') return <ManageUsers />;
  if (path === '/admin/hospitals') return <ManageHospitals />;
  if (path === '/admin/blood-banks') return <ManageBloodBanks />;
  if (path === '/admin/donors') return <ManageDonors />;
  if (path === '/admin/delivery') return <ManageDelivery />;
  if (path === '/admin/reports') return <AdminReports />;
  if (path === '/admin/notifications') return <NotificationsPage />;
  if (path === '/admin/profile') return <ProfilePage />;
  if (path === '/admin/settings') return <SettingsPage />;
  return <AdminDashboard />;
}

export function AdminRouter() {
  return (
    <DashboardLayout sidebarItems={items} roleName="Administrator" roleColor="text-violet-600 dark:text-violet-400">
      <AdminPage />
    </DashboardLayout>
  );
}
