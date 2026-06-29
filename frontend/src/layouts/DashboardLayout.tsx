import React, { useState } from 'react';
import { useRouter } from '../utils/router';
import { DashboardNavbar } from '../components/layout/Navbar';
import { Sidebar } from '../components/layout/Sidebar';
import { Footer } from '../components/layout/Footer';

interface DashboardLayoutProps {
  sidebarItems: { label: string; href: string; icon: React.ReactNode }[];
  roleName: string;
  roleColor: string;
  children: React.ReactNode;
}

export function DashboardLayout({ sidebarItems, roleName, roleColor, children }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950">
      <Sidebar items={sidebarItems} open={sidebarOpen} onClose={() => setSidebarOpen(false)} roleName={roleName} roleColor={roleColor} />
      <div className="flex-1 flex flex-col min-w-0">
        <DashboardNavbar onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 p-4 lg:p-6 overflow-auto">
          {children}
        </main>
        <Footer />
      </div>
    </div>
  );
}
