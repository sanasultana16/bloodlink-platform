import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useRouter } from '../../utils/router';
import { Menu, X, Moon, Sun, Bell, ChevronDown, Droplets, LogOut, User, Settings } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useNotifications } from '../../context/NotificationContext';
import { AnimatePresence } from '../../utils/motion';

const navLinks = [
  { label: 'Home', sectionId: 'home' },
  { label: 'Features', sectionId: 'features' },
  { label: 'About', sectionId: 'about' },
  { label: 'How It Works', sectionId: 'how-it-works' },
  { label: 'Contact', sectionId: 'contact' },
];

function scrollToSection(id: string) {
  if (id === 'home') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  const el = document.getElementById(id);
  if (el) {
    const offset = 72; // navbar height
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  }
}

export function PublicNavbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isDark, toggle } = useTheme();
  const navigate = useNavigate();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl shadow-soft border-b border-slate-100 dark:border-slate-800' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-rose-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
              <Droplets className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">BloodLink</span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.sectionId)}
                className="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-slate-800 transition-all duration-200"
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button onClick={toggle} className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button onClick={() => navigate('/login')} className="hidden sm:block btn-ghost text-sm">Login</button>
            <button onClick={() => navigate('/register')} className="btn-primary text-sm hidden sm:block px-4 py-2">Get Started</button>
            <button onClick={() => setOpen(!open)} className="md:hidden p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 px-4 py-4 space-y-1">
          {navLinks.map(link => (
            <button
              key={link.label}
              onClick={() => { scrollToSection(link.sectionId); setOpen(false); }}
              className="w-full text-left block px-4 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-rose-50 dark:hover:bg-slate-800 hover:text-rose-600 transition-colors"
            >
              {link.label}
            </button>
          ))}
          <div className="pt-2 flex flex-col gap-2">
            <button onClick={() => { navigate('/login'); setOpen(false); }} className="btn-secondary text-sm text-center">Login</button>
            <button onClick={() => { navigate('/register'); setOpen(false); }} className="btn-primary text-sm text-center">Get Started</button>
          </div>
        </div>
      )}
    </nav>
  );
}

export function DashboardNavbar({ onMenuClick }: { onMenuClick: () => void }) {
  const { user, logout } = useAuth();
  const { isDark, toggle } = useTheme();
  const { notifications, unreadCount, markAllRead } = useNotifications();
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const navigate = useNavigate();
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) setProfileOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const roleDashboard = () => {
    const map: Record<string, string> = { admin: '/admin', hospital: '/hospital', bloodbank: '/blood-bank', donor: '/donor', delivery: '/delivery' };
    return map[user?.role || ''] || '/';
  };

  const handleLogout = () => { logout(); navigate('/login'); };
  const recentNotifs = notifications.slice(0, 5);

  return (
    <header className="h-16 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-100 dark:border-slate-800 flex items-center justify-between px-4 lg:px-6 sticky top-0 z-40">
      <button onClick={onMenuClick} className="lg:hidden p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">
        <Menu className="w-5 h-5" />
      </button>

      <button onClick={() => navigate(roleDashboard())} className="flex items-center gap-2 lg:hidden">
        <div className="w-7 h-7 bg-gradient-to-br from-rose-500 to-pink-500 rounded-lg flex items-center justify-center">
          <Droplets className="w-3.5 h-3.5 text-white" />
        </div>
        <span className="font-bold text-rose-600">BloodLink</span>
      </button>

      <div className="hidden lg:block">
        <p className="text-sm text-slate-400 dark:text-slate-500">
          Welcome back, <span className="font-semibold text-slate-700 dark:text-slate-200">{user?.name}</span>
        </p>
      </div>

      <div className="flex items-center gap-2">
        <button onClick={toggle} className="p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800">
          {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>

        <div className="relative" ref={notifRef}>
          <button onClick={() => setNotifOpen(!notifOpen)} className="relative p-2 rounded-xl text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800">
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-rose-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>
          {notifOpen && (
            <div className="absolute right-0 top-full mt-2 w-80 glass-card shadow-xl rounded-2xl overflow-hidden z-50">
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 dark:border-slate-700">
                <h3 className="font-semibold text-slate-800 dark:text-slate-200">Notifications</h3>
                <button onClick={markAllRead} className="text-xs text-rose-500 hover:text-rose-600 font-medium">Mark all read</button>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {recentNotifs.map(n => (
                  <div key={n.id} className={`px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-700/50 cursor-pointer transition-colors ${!n.read ? 'bg-rose-50/50 dark:bg-rose-900/10' : ''}`}>
                    <div className="flex items-start gap-3">
                      <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${!n.read ? 'bg-rose-500' : 'bg-slate-300'}`} />
                      <div>
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{n.title}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{n.message}</p>
                        <p className="text-xs text-slate-400 mt-1">{n.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="px-4 py-2 border-t border-slate-100 dark:border-slate-700">
                <button onClick={() => { navigate(`${roleDashboard()}/notifications`); setNotifOpen(false); }}
                  className="w-full text-center text-sm text-rose-500 hover:text-rose-600 font-medium py-1">View all</button>
              </div>
            </div>
          )}
        </div>

        <div className="relative" ref={profileRef}>
          <button onClick={() => setProfileOpen(!profileOpen)} className="flex items-center gap-2 px-3 py-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
            <div className="w-7 h-7 bg-gradient-to-br from-rose-400 to-pink-400 rounded-full flex items-center justify-center text-white text-xs font-bold">
              {user?.name?.charAt(0) || 'U'}
            </div>
            <span className="hidden sm:block text-sm font-medium text-slate-700 dark:text-slate-200 max-w-24 truncate">{user?.name}</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>
          {profileOpen && (
            <div className="absolute right-0 top-full mt-2 w-48 glass-card shadow-xl rounded-2xl overflow-hidden z-50">
              <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-700">
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 truncate">{user?.name}</p>
                <p className="text-xs text-slate-500 capitalize">{user?.role}</p>
              </div>
              <div className="p-1">
                <button onClick={() => { navigate(`${roleDashboard()}/profile`); setProfileOpen(false); }}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-600 dark:text-slate-300 hover:bg-rose-50 dark:hover:bg-slate-700 rounded-lg">
                  <User className="w-4 h-4" /> Profile
                </button>
                <button onClick={() => { navigate(`${roleDashboard()}/settings`); setProfileOpen(false); }}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-600 dark:text-slate-300 hover:bg-rose-50 dark:hover:bg-slate-700 rounded-lg">
                  <Settings className="w-4 h-4" /> Settings
                </button>
                <button onClick={handleLogout}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-rose-600 hover:bg-rose-50 dark:hover:bg-slate-700 rounded-lg">
                  <LogOut className="w-4 h-4" /> Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
