import React from 'react';
import { HashRouter, useRouter } from './utils/router';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { NotificationProvider } from './context/NotificationContext';
import { PublicLayout } from './layouts/PublicLayout';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { AdminRouter } from './pages/admin/AdminRouter';
import { HospitalRouter } from './pages/hospital/HospitalRouter';
import { BloodBankRouter } from './pages/bloodBank/BloodBankRouter';
import { DonorRouter } from './pages/donor/DonorRouter';
import { DeliveryRouter } from './pages/delivery/DeliveryRouter';
import { NotFoundPage } from './pages/common/NotFoundPage';

function AppRoutes() {
  const { path } = useRouter();
  const { user, isAuthenticated } = useAuth();

  // Dashboard routes
  if (path.startsWith('/admin')) {
    if (!isAuthenticated) { window.location.hash = '/login'; return null; }
    if (user?.role !== 'admin') { window.location.hash = getHome(user?.role); return null; }
    return <AdminRouter />;
  }
  if (path.startsWith('/hospital')) {
    if (!isAuthenticated) { window.location.hash = '/login'; return null; }
    if (user?.role !== 'hospital') { window.location.hash = getHome(user?.role); return null; }
    return <HospitalRouter />;
  }
  if (path.startsWith('/blood-bank')) {
    if (!isAuthenticated) { window.location.hash = '/login'; return null; }
    if (user?.role !== 'bloodbank') { window.location.hash = getHome(user?.role); return null; }
    return <BloodBankRouter />;
  }
  if (path.startsWith('/donor')) {
    if (!isAuthenticated) { window.location.hash = '/login'; return null; }
    if (user?.role !== 'donor') { window.location.hash = getHome(user?.role); return null; }
    return <DonorRouter />;
  }
  if (path.startsWith('/delivery')) {
    if (!isAuthenticated) { window.location.hash = '/login'; return null; }
    if (user?.role !== 'delivery') { window.location.hash = getHome(user?.role); return null; }
    return <DeliveryRouter />;
  }

  // Public routes
  return (
    <PublicLayout>
      {path === '/login' ? <LoginPage /> :
       path === '/register' ? <RegisterPage /> :
       path === '/' ? <LandingPage /> :
       <NotFoundPage />}
    </PublicLayout>
  );
}

function getHome(role?: string) {
  const map: Record<string, string> = { admin: '/admin', hospital: '/hospital', bloodbank: '/blood-bank', donor: '/donor', delivery: '/delivery' };
  return map[role || ''] || '/';
}

export default function App() {
  return (
    <HashRouter>
      <ThemeProvider>
        <AuthProvider>
          <NotificationProvider>
            <AppRoutes />
          </NotificationProvider>
        </AuthProvider>
      </ThemeProvider>
    </HashRouter>
  );
}
