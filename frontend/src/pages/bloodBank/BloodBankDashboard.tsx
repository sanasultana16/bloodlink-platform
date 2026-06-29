import React from 'react';
import { Droplets, Users, ClipboardList, AlertTriangle } from 'lucide-react';
import { StatCard, BloodGroupBadge, PriorityBadge, StatusBadge, ProgressBar } from '../../components/ui/Cards';
import { mockBloodInventory, mockBloodRequests, mockAnalytics } from '../../data/mockData';
import { InventoryBarChart, BloodGroupPieChart } from '../../components/charts/Charts';

export function BloodBankDashboard() {
  const totalUnits = mockBloodInventory.reduce((a, b) => a + b.units, 0);
  const expiringSoon = mockBloodInventory.reduce((a, b) => a + b.expiringSoon, 0);
  const pendingReqs = mockBloodRequests.filter(r => r.status === 'pending').length;

  const stats = [
    { title: 'Total Blood Units', value: totalUnits, icon: <Droplets className="w-5 h-5 text-rose-500" />, color: 'text-rose-600 dark:text-rose-400', bgColor: 'bg-rose-50 dark:bg-rose-900/20', change: 'Across all groups' },
    { title: "Today's Donations", value: 4, icon: <Users className="w-5 h-5 text-emerald-500" />, color: 'text-emerald-600 dark:text-emerald-400', bgColor: 'bg-emerald-50 dark:bg-emerald-900/20', change: '+2 from yesterday', changeType: 'up' as const },
    { title: 'Pending Requests', value: pendingReqs, icon: <ClipboardList className="w-5 h-5 text-amber-500" />, color: 'text-amber-600 dark:text-amber-400', bgColor: 'bg-amber-50 dark:bg-amber-900/20', change: 'Awaiting approval', changeType: 'down' as const },
    { title: 'Expiry Alerts', value: expiringSoon, icon: <AlertTriangle className="w-5 h-5 text-orange-500" />, color: 'text-orange-600 dark:text-orange-400', bgColor: 'bg-orange-50 dark:bg-orange-900/20', change: 'Within 3 days', changeType: 'down' as const },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-title">Blood Bank Dashboard</h1>
        <p className="section-subtitle">LifeBlood Regional Blood Bank — Mumbai</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((s, i) => <StatCard key={s.title} {...s} delay={i * 0.08} />)}
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        <InventoryBarChart data={mockBloodInventory.map(i => ({ bloodGroup: i.bloodGroup, units: i.units }))} />
        <BloodGroupPieChart data={mockAnalytics.bloodGroupDistribution} />
      </div>

      <div className="glass-card p-5">
        <h3 className="font-semibold text-slate-700 dark:text-slate-300 mb-4">Blood Stock Overview</h3>
        <div className="space-y-4">
          {mockBloodInventory.map(item => (
            <div key={item.bloodGroup} className="flex items-center gap-4">
              <BloodGroupBadge group={item.bloodGroup} />
              <div className="flex-1">
                <ProgressBar value={item.units} max={250}
                  color={item.units > 100 ? 'bg-emerald-500' : item.units > 50 ? 'bg-amber-500' : 'bg-rose-500'} />
              </div>
              {item.expiringSoon > 0 && (
                <span className="text-xs text-amber-500 font-medium whitespace-nowrap">{item.expiringSoon} expiring</span>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="glass-card p-5">
        <h3 className="font-semibold text-slate-700 dark:text-slate-300 mb-4">Incoming Requests</h3>
        <div className="space-y-3">
          {mockBloodRequests.filter(r => ['pending', 'processing'].includes(r.status)).map(req => (
            <div key={req.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700">
              <div className="flex items-center gap-3">
                <BloodGroupBadge group={req.bloodGroup} />
                <div>
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">{req.hospitalName}</p>
                  <p className="text-xs text-slate-400">{req.units} units — Due: {req.requiredBy}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <PriorityBadge priority={req.priority} />
                <StatusBadge status={req.status} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
