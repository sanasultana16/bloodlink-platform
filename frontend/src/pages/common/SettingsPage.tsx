import React, { useState } from 'react';
import { Bell, Moon, Globe, Shield, Eye } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useToast } from '../../hooks/useToast';

export function SettingsPage() {
  const { isDark, toggle } = useTheme();
  const { show, ToastUI } = useToast();
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    emergencyAlerts: true,
    weeklyReport: false,
    language: 'en',
    twoFactor: false,
    showEmail: false,
  });

  const toggle2 = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
    show('Setting updated', 'success');
  };

  const ToggleRow = ({ label, desc, settingKey }: { label: string; desc: string; settingKey: keyof typeof settings }) => (
    <div className="flex items-center justify-between py-4 border-b border-slate-100 dark:border-slate-700 last:border-0">
      <div>
        <p className="font-medium text-slate-700 dark:text-slate-300 text-sm">{label}</p>
        <p className="text-xs text-slate-400 mt-0.5">{desc}</p>
      </div>
      <button onClick={() => toggle2(settingKey)}
        className={`w-11 h-6 rounded-full transition-all duration-300 relative ${settings[settingKey] ? 'bg-rose-500' : 'bg-slate-300 dark:bg-slate-600'}`}>
        <div className={`w-4 h-4 bg-white rounded-full shadow transition-transform absolute top-1 ${settings[settingKey] ? 'translate-x-6' : 'translate-x-1'}`} />
      </button>
    </div>
  );

  return (
    <div className="space-y-5 max-w-xl">
      <ToastUI />
      <div>
        <h1 className="page-title">Settings</h1>
        <p className="section-subtitle">Manage your preferences</p>
      </div>

      {/* Appearance */}
      <div className="glass-card p-5">
        <h3 className="font-semibold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-2"><Moon className="w-4 h-4 text-rose-500" /> Appearance</h3>
        <div className="flex items-center justify-between py-4">
          <div>
            <p className="font-medium text-slate-700 dark:text-slate-300 text-sm">Dark Mode</p>
            <p className="text-xs text-slate-400">Use dark theme across the platform</p>
          </div>
          <button onClick={toggle}
            className={`w-11 h-6 rounded-full transition-all duration-300 relative ${isDark ? 'bg-rose-500' : 'bg-slate-300 dark:bg-slate-600'}`}>
            <div className={`w-4 h-4 bg-white rounded-full shadow transition-transform absolute top-1 ${isDark ? 'translate-x-6' : 'translate-x-1'}`} />
          </button>
        </div>
      </div>

      {/* Notifications */}
      <div className="glass-card p-5">
        <h3 className="font-semibold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-2"><Bell className="w-4 h-4 text-rose-500" /> Notifications</h3>
        <ToggleRow label="Email Notifications" desc="Receive updates via email" settingKey="emailNotifications" />
        <ToggleRow label="Push Notifications" desc="In-app push notifications" settingKey="pushNotifications" />
        <ToggleRow label="Emergency Alerts" desc="Urgent blood request alerts" settingKey="emergencyAlerts" />
        <ToggleRow label="Weekly Report" desc="Weekly summary email" settingKey="weeklyReport" />
      </div>

      {/* Privacy */}
      <div className="glass-card p-5">
        <h3 className="font-semibold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-2"><Shield className="w-4 h-4 text-rose-500" /> Privacy & Security</h3>
        <ToggleRow label="Two-Factor Authentication" desc="Extra security for your account" settingKey="twoFactor" />
        <ToggleRow label="Show Email Publicly" desc="Allow hospitals to see your email" settingKey="showEmail" />
      </div>

      <button onClick={() => show('Settings saved!', 'success')} className="btn-primary w-full py-3">Save All Settings</button>
    </div>
  );
}
