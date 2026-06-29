import React from 'react';
import { Bell, CheckCheck } from 'lucide-react';
import { useNotifications } from '../../context/NotificationContext';

const typeIcons: Record<string, string> = {
  emergency: '🚨', delivery: '🚚', expiry: '⏰', donation: '🩸', request: '📋',
};

export function NotificationsPage() {
  const { notifications, markAllRead, markRead } = useNotifications();

  return (
    <div className="space-y-5 max-w-2xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Notifications</h1>
          <p className="section-subtitle">{notifications.filter(n => !n.read).length} unread</p>
        </div>
        <button onClick={markAllRead} className="flex items-center gap-2 text-sm text-rose-500 hover:text-rose-600 font-medium">
          <CheckCheck className="w-4 h-4" /> Mark all read
        </button>
      </div>

      <div className="space-y-2">
        {notifications.map((n, i) => (
          <div key={n.id} onClick={() => markRead(n.id)}
            className={`glass-card p-4 cursor-pointer hover:shadow-card transition-all ${!n.read ? 'border-l-4 border-rose-400' : ''}`}
            style={{ animation: `fadeInUp 0.3s ease ${i * 0.04}s both` }}>
            <div className="flex items-start gap-3">
              <span className="text-lg flex-shrink-0">{typeIcons[n.type] || '🔔'}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p className={`text-sm font-semibold truncate ${!n.read ? 'text-slate-800 dark:text-slate-100' : 'text-slate-600 dark:text-slate-400'}`}>{n.title}</p>
                  <span className="text-xs text-slate-400 whitespace-nowrap flex-shrink-0">{n.time}</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{n.message}</p>
              </div>
              {!n.read && <div className="w-2 h-2 bg-rose-500 rounded-full mt-1 flex-shrink-0" />}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
