import React from 'react';
import { useRouter } from '../../utils/router';
import { LayoutDashboard, Search, FileText, Truck, Bell, User, Settings, AlertTriangle } from 'lucide-react';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import { HospitalDashboard } from './HospitalDashboard';
import { SearchBlood } from './SearchBlood';
import { BloodRequests } from './BloodRequests';
import { EmergencyRequest } from './EmergencyRequest';
import { LiveTracking } from './LiveTracking';
import { NotificationsPage } from '../common/NotificationsPage';
import { ProfilePage } from '../common/ProfilePage';
import { SettingsPage } from '../common/SettingsPage';

const items = [
  { label: 'Dashboard', href: '/hospital', icon: <LayoutDashboard className="w-4 h-4" /> },
  { label: 'Search Blood', href: '/hospital/search', icon: <Search className="w-4 h-4" /> },
  { label: 'Emergency Request', href: '/hospital/emergency', icon: <AlertTriangle className="w-4 h-4" /> },
  { label: 'Request History', href: '/hospital/requests', icon: <FileText className="w-4 h-4" /> },
  { label: 'Live Tracking', href: '/hospital/tracking', icon: <Truck className="w-4 h-4" /> },
  { label: 'Notifications', href: '/hospital/notifications', icon: <Bell className="w-4 h-4" /> },
  { label: 'Profile', href: '/hospital/profile', icon: <User className="w-4 h-4" /> },
  { label: 'Settings', href: '/hospital/settings', icon: <Settings className="w-4 h-4" /> },
];

function HospitalPage() {
  const { path } = useRouter();
  if (path === '/hospital/search') return <SearchBlood />;
  if (path === '/hospital/emergency') return <EmergencyRequest />;
  if (path === '/hospital/requests') return <BloodRequests />;
  if (path === '/hospital/tracking') return <LiveTracking />;
  if (path === '/hospital/notifications') return <NotificationsPage />;
  if (path === '/hospital/profile') return <ProfilePage />;
  if (path === '/hospital/settings') return <SettingsPage />;
  return <HospitalDashboard />;
}

export function HospitalRouter() {
  return (
    <DashboardLayout sidebarItems={items} roleName="Hospital" roleColor="text-blue-600 dark:text-blue-400">
      <HospitalPage />
    </DashboardLayout>
  );
}
