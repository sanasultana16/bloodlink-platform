import React, { useEffect, useRef, useState } from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
  change?: string;
  changeType?: 'up' | 'down' | 'neutral';
  delay?: number;
}

export function StatCard({ title, value, icon, color, bgColor, change, changeType = 'neutral', delay = 0 }: StatCardProps) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay * 1000);
    return () => clearTimeout(t);
  }, [delay]);

  return (
    <div className="stat-card" style={{
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(16px)',
      transition: `opacity 0.4s ease, transform 0.4s ease`,
    }}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">{title}</p>
          <p className={`text-2xl font-bold mt-1 ${color}`}>{value}</p>
          {change && (
            <p className={`text-xs mt-1 font-medium ${changeType === 'up' ? 'text-emerald-500' : changeType === 'down' ? 'text-rose-500' : 'text-slate-400'}`}>
              {changeType === 'up' ? '↑' : changeType === 'down' ? '↓' : ''} {change}
            </p>
          )}
        </div>
        <div className={`p-3 rounded-2xl ${bgColor}`}>{icon}</div>
      </div>
    </div>
  );
}

interface BadgeProps {
  label: string;
  type?: 'success' | 'warning' | 'error' | 'info' | 'default';
  size?: 'sm' | 'md';
}

const badgeColors = {
  success: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
  warning: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  error: 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400',
  info: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  default: 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300',
};

export function Badge({ label, type = 'default', size = 'sm' }: BadgeProps) {
  return (
    <span className={`inline-flex items-center rounded-full font-medium ${size === 'sm' ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-sm'} ${badgeColors[type]}`}>
      {label}
    </span>
  );
}

export function BloodGroupBadge({ group }: { group: string }) {
  const colors: Record<string, string> = {
    'A+': 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400',
    'A-': 'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400',
    'B+': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    'B-': 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400',
    'AB+': 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
    'AB-': 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400',
    'O+': 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
    'O-': 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${colors[group] || 'bg-slate-100 text-slate-600'}`}>
      {group}
    </span>
  );
}

export function PriorityBadge({ priority }: { priority: string }) {
  const map: Record<string, { label: string; type: 'error' | 'warning' | 'info' }> = {
    emergency: { label: 'Emergency', type: 'error' },
    urgent: { label: 'Urgent', type: 'warning' },
    normal: { label: 'Normal', type: 'info' },
  };
  const item = map[priority] || { label: priority, type: 'info' as const };
  return <Badge label={item.label} type={item.type} />;
}

export function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { label: string; type: 'success' | 'warning' | 'error' | 'info' | 'default' }> = {
    active: { label: 'Active', type: 'success' },
    inactive: { label: 'Inactive', type: 'default' },
    eligible: { label: 'Eligible', type: 'success' },
    ineligible: { label: 'Ineligible', type: 'error' },
    pending: { label: 'Pending', type: 'warning' },
    approved: { label: 'Approved', type: 'info' },
    processing: { label: 'Processing', type: 'info' },
    dispatched: { label: 'Dispatched', type: 'warning' },
    delivered: { label: 'Delivered', type: 'success' },
    cancelled: { label: 'Cancelled', type: 'error' },
    in_transit: { label: 'In Transit', type: 'warning' },
    completed: { label: 'Completed', type: 'success' },
  };
  const item = map[status] || { label: status, type: 'default' as const };
  return <Badge label={item.label} type={item.type} />;
}

interface ProgressBarProps {
  value: number;
  max: number;
  color?: string;
  showLabel?: boolean;
}

export function ProgressBar({ value, max, color = 'bg-rose-500', showLabel = true }: ProgressBarProps) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  const [width, setWidth] = useState(0);
  useEffect(() => { const t = setTimeout(() => setWidth(pct), 100); return () => clearTimeout(t); }, [pct]);

  return (
    <div className="w-full">
      {showLabel && (
        <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
          <span>{value} units</span>
          <span>{pct}%</span>
        </div>
      )}
      <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2">
        <div className={`h-2 rounded-full ${color}`} style={{ width: `${width}%`, transition: 'width 0.8s ease' }} />
      </div>
    </div>
  );
}

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="text-slate-300 dark:text-slate-600 mb-4">{icon}</div>
      <h3 className="text-lg font-semibold text-slate-600 dark:text-slate-400 mb-2">{title}</h3>
      {description && <p className="text-sm text-slate-400 dark:text-slate-500 max-w-xs mb-4">{description}</p>}
      {action}
    </div>
  );
}

export function LoadingSpinner({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizes = { sm: 'w-4 h-4', md: 'w-8 h-8', lg: 'w-12 h-12' };
  return (
    <div className="flex items-center justify-center p-8">
      <div className={`${sizes[size]} border-4 border-rose-200 border-t-rose-500 rounded-full animate-spin`} />
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div className="glass-card p-5 space-y-3">
      <div className="skeleton h-4 w-1/2 rounded-lg" />
      <div className="skeleton h-8 w-1/3 rounded-lg" />
      <div className="skeleton h-3 w-2/3 rounded-lg" />
    </div>
  );
}
