import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { BloodGroupBadge } from '../../components/ui/Cards';
import { Mail, Phone, MapPin, Calendar } from 'lucide-react';

export function ProfilePage() {
  const { user } = useAuth();
  if (!user) return null;

  const fields = [
    { label: 'Full Name', value: user.name, icon: null },
    { label: 'Email', value: user.email, icon: <Mail className="w-4 h-4 text-rose-500" /> },
    { label: 'Phone', value: (user.phone as string) || '—', icon: <Phone className="w-4 h-4 text-blue-500" /> },
    { label: 'Role', value: user.role, icon: null },
    { label: 'Member Since', value: (user.joinDate as string) || '—', icon: <Calendar className="w-4 h-4 text-emerald-500" /> },
    ...(user.city ? [{ label: 'City', value: user.city as string, icon: <MapPin className="w-4 h-4 text-amber-500" /> }] : []),
  ];

  return (
    <div className="space-y-5 max-w-xl">
      <div>
        <h1 className="page-title">My Profile</h1>
        <p className="section-subtitle">Your account information</p>
      </div>

      <div className="glass-card p-6">
        <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-100 dark:border-slate-700">
          <div className="w-16 h-16 bg-gradient-to-br from-rose-400 to-pink-500 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg">
            {user.name.charAt(0)}
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">{user.name}</h2>
            <p className="text-slate-500 text-sm capitalize mt-0.5">{user.role}</p>
            {user.bloodGroup && <div className="mt-1"><BloodGroupBadge group={user.bloodGroup as string} /></div>}
          </div>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {fields.map(f => (
            <div key={f.label} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
              <div className="flex items-center gap-2 mb-1">
                {f.icon}
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{f.label}</p>
              </div>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300 capitalize">{String(f.value)}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
