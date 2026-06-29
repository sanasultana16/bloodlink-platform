import React from 'react';
import { useRouter } from '../utils/router';
import { useAuth } from '../context/AuthContext';
import { Navigate } from '../utils/router';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRole: string;
}

export function ProtectedRoute({ children, allowedRole }: ProtectedRouteProps) {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) return <Navigate to="/login" />;
  if (user?.role !== allowedRole) {
    const roleRoutes: Record<string, string> = {
      admin: '/admin', hospital: '/hospital', bloodbank: '/blood-bank',
      donor: '/donor', delivery: '/delivery',
    };
    return <Navigate to={roleRoutes[user?.role || ''] || '/'} />;
  }

  return <>{children}</>;
}
