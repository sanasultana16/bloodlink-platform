import React from 'react';
import { Truck, CheckCircle, Clock, Package } from 'lucide-react';
import { StatCard, StatusBadge, BloodGroupBadge } from '../../components/ui/Cards';
import { mockDeliveries } from '../../data/mockData';

export function DeliveryDashboard() {
  const myDeliveries = mockDeliveries;
  const assigned = myDeliveries.filter(d => d.status !== 'delivered').length;
  const completed = myDeliveries.filter(d => d.status === 'delivered').length;
  const pending = myDeliveries.filter(d => d.status === 'pending').length;

  const stats = [
    { title: 'Assigned Deliveries', value: assigned, icon: <Truck className="w-5 h-5 text-amber-500" />, color: 'text-amber-600 dark:text-amber-400', bgColor: 'bg-amber-50 dark:bg-amber-900/20', change: 'Active routes' },
    { title: 'Completed Deliveries', value: completed, icon: <CheckCircle className="w-5 h-5 text-emerald-500" />, color: 'text-emerald-600 dark:text-emerald-400', bgColor: 'bg-emerald-50 dark:bg-emerald-900/20', change: 'All time', changeType: 'up' as const },
    { title: 'Pending Deliveries', value: pending, icon: <Clock className="w-5 h-5 text-blue-500" />, color: 'text-blue-600 dark:text-blue-400', bgColor: 'bg-blue-50 dark:bg-blue-900/20', change: 'Awaiting dispatch' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-title">Delivery Dashboard</h1>
        <p className="section-subtitle">SpeedBio Medical Logistics — Arjun Patel</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((s, i) => <StatCard key={s.title} {...s} delay={i * 0.1} />)}
      </div>

      {/* Active Delivery */}
      {myDeliveries.filter(d => d.status === 'in_transit').map(d => (
        <div key={d.id} className="glass-card p-5 border-l-4 border-amber-400">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
            <span className="text-sm font-bold text-amber-600 dark:text-amber-400">ACTIVE DELIVERY</span>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <p className="text-xs text-slate-500">Delivery ID</p>
              <p className="font-mono font-semibold text-slate-700 dark:text-slate-300">{d.id}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Blood Type</p>
              <BloodGroupBadge group={d.bloodGroup} />
            </div>
            <div>
              <p className="text-xs text-slate-500">Temperature</p>
              <p className="font-bold text-blue-600 dark:text-blue-400">{d.temperature}</p>
            </div>
          </div>
          <div className="mt-4 flex gap-3 text-sm">
            <div className="flex-1 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
              <p className="text-xs text-slate-500">FROM</p>
              <p className="font-medium text-slate-700 dark:text-slate-300 text-xs">{d.from}</p>
            </div>
            <div className="flex-1 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
              <p className="text-xs text-slate-500">TO</p>
              <p className="font-medium text-slate-700 dark:text-slate-300 text-xs">{d.to}</p>
            </div>
          </div>
        </div>
      ))}

      <div className="glass-card p-5">
        <h3 className="font-semibold text-slate-700 dark:text-slate-300 mb-4">All Deliveries</h3>
        <div className="space-y-3">
          {myDeliveries.map(d => (
            <div key={d.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700">
              <div className="flex items-center gap-3">
                <Package className="w-4 h-4 text-slate-400" />
                <div>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{d.id}</p>
                  <p className="text-xs text-slate-400 truncate max-w-48">{d.from} → {d.to}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <BloodGroupBadge group={d.bloodGroup} />
                <StatusBadge status={d.status} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
