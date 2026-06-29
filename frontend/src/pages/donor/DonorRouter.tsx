import React from 'react';
import { useRouter } from '../../utils/router';
import { LayoutDashboard, User, Heart, Calendar, Award, Bell, Settings, AlertTriangle } from 'lucide-react';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import { DonorDashboard } from './DonorDashboard';
import { DonorProfile } from './DonorProfile';
import { DonationHistory } from './DonationHistory';
import { EligibilityStatus } from './EligibilityStatus';
import { EmergencyDonations } from './EmergencyDonations';
import { CertificatesPage } from './CertificatesPage';
import { NotificationsPage } from '../common/NotificationsPage';
import { SettingsPage } from '../common/SettingsPage';

const items = [
  { label: 'Dashboard', href: '/donor', icon: <LayoutDashboard className="w-4 h-4" /> },
  { label: 'My Profile', href: '/donor/profile', icon: <User className="w-4 h-4" /> },
  { label: 'Donation History', href: '/donor/history', icon: <Heart className="w-4 h-4" /> },
  { label: 'Eligibility Status', href: '/donor/eligibility', icon: <Calendar className="w-4 h-4" /> },
  { label: 'Emergency Requests', href: '/donor/emergency', icon: <AlertTriangle className="w-4 h-4" /> },
  { label: 'Certificates & Badges', href: '/donor/certificates', icon: <Award className="w-4 h-4" /> },
  { label: 'Notifications', href: '/donor/notifications', icon: <Bell className="w-4 h-4" /> },
  { label: 'Settings', href: '/donor/settings', icon: <Settings className="w-4 h-4" /> },
];

function DonorPage() {
  const { path } = useRouter();
  if (path === '/donor/profile') return <DonorProfile />;
  if (path === '/donor/history') return <DonationHistory />;
  if (path === '/donor/eligibility') return <EligibilityStatus />;
  if (path === '/donor/emergency') return <EmergencyDonations />;
  if (path === '/donor/certificates') return <CertificatesPage />;
  if (path === '/donor/notifications') return <NotificationsPage />;
  if (path === '/donor/settings') return <SettingsPage />;
  return <DonorDashboard />;
}

export function DonorRouter() {
  return (
    <DashboardLayout sidebarItems={items} roleName="Blood Donor" roleColor="text-emerald-600 dark:text-emerald-400">
      <DonorPage />
    </DashboardLayout>
  );
}
