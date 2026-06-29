import React, { useState } from 'react';
import { NavLink, useNavigate, useRouter } from '../../utils/router';
import { X, Droplets, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface SidebarItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

interface SidebarProps {
  items: SidebarItem[];
  open: boolean;
  onClose: () => void;
  roleName: string;
  roleColor: string;
}

export function Sidebar({ items, open, onClose, roleName, roleColor }: SidebarProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { path } = useRouter();

  const handleLogout = () => { logout(); navigate('/login'); };

  const isActive = (href: string) => {
    const parts = href.split('/').filter(Boolean);
    const pathParts = path.split('/').filter(Boolean);
    if (parts.length === pathParts.length) return path === href;
    if (parts.length <= 2) return path === href;
    return path.startsWith(href);
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-slate-700">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-rose-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
            <Droplets className="w-4 h-4 text-white" />
          </div>
          <span className="text-lg font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">BloodLink</span>
        </div>
        <button onClick={onClose} className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="px-4 py-3 mx-3 mt-3 rounded-2xl bg-gradient-to-r from-rose-50 to-pink-50 dark:from-rose-900/20 dark:to-pink-900/20 border border-rose-100 dark:border-rose-800/30">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-gradient-to-br from-rose-400 to-pink-400 rounded-full flex items-center justify-center text-white text-sm font-bold">
            {user?.name?.charAt(0) || 'U'}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 truncate">{user?.name}</p>
            <p className={`text-xs font-medium ${roleColor}`}>{roleName}</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-3 space-y-0.5 overflow-y-auto">
        {items.map((item) => {
          const active = isActive(item.href);
          return (
            <button
              key={item.href}
              onClick={() => { navigate(item.href); onClose(); }}
              className={`sidebar-link w-full text-left ${active ? 'active' : ''}`}
            >
              {item.icon}
              <span className="text-sm">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="px-3 pb-4">
        <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-rose-50 dark:hover:bg-slate-700 hover:text-rose-600 transition-all font-medium text-sm">
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:flex flex-col w-64 h-screen bg-white dark:bg-slate-900 border-r border-slate-100 dark:border-slate-800 flex-shrink-0 sticky top-0">
        <SidebarContent />
      </aside>

      {open && (
        <>
          <div onClick={onClose} className="lg:hidden fixed inset-0 bg-black/40 backdrop-blur-sm z-40" />
          <aside className="lg:hidden fixed left-0 top-0 h-full w-64 bg-white dark:bg-slate-900 border-r border-slate-100 dark:border-slate-800 z-50 flex flex-col"
            style={{ animation: 'slideIn 0.25s ease' }}>
            <SidebarContent />
          </aside>
        </>
      )}
    </>
  );
}
