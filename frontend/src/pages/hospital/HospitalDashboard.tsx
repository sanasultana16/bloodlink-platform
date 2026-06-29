import React from 'react';
import { Building2, FileText, Droplets, Truck } from 'lucide-react';
import { StatCard, BloodGroupBadge, PriorityBadge, StatusBadge } from '../../components/ui/Cards';
import { mockBloodRequests, mockBloodInventory, mockBloodBanks } from '../../data/mockData';
import { InventoryBarChart } from '../../components/charts/Charts';

export function HospitalDashboard() {
  const myRequests = mockBloodRequests.filter(r => r.hospitalId === 'H1');
  const activeReqs = myRequests.filter(r => !['delivered', 'cancelled'].includes(r.status));

  const stats = [
    { title: 'Nearby Blood Banks', value: mockBloodBanks.length, icon: <Building2 className="w-5 h-5 text-blue-500" />, color: 'text-blue-600 dark:text-blue-400', bgColor: 'bg-blue-50 dark:bg-blue-900/20', change: 'In your city' },
    { title: 'Active Requests', value: activeReqs.length, icon: <FileText className="w-5 h-5 text-amber-500" />, color: 'text-amber-600 dark:text-amber-400', bgColor: 'bg-amber-50 dark:bg-amber-900/20', change: 'Being processed', changeType: 'neutral' as const },
    { title: 'Total Blood Units Reserved', value: myRequests.filter(r => r.status === 'approved').reduce((a, b) => a + b.units, 0), icon: <Droplets className="w-5 h-5 text-rose-500" />, color: 'text-rose-600 dark:text-rose-400', bgColor: 'bg-rose-50 dark:bg-rose-900/20' },
    { title: 'Deliveries in Progress', value: myRequests.filter(r => r.status === 'dispatched').length, icon: <Truck className="w-5 h-5 text-emerald-500" />, color: 'text-emerald-600 dark:text-emerald-400', bgColor: 'bg-emerald-50 dark:bg-emerald-900/20', change: 'En route', changeType: 'up' as const },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-title">Hospital Dashboard</h1>
        <p className="section-subtitle">Apollo Multi-Specialty Hospital — Mumbai</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((s, i) => <StatCard key={s.title} {...s} delay={i * 0.08} />)}
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        <div className="glass-card p-5">
          <h3 className="font-semibold text-slate-700 dark:text-slate-300 mb-4">My Recent Requests</h3>
          <div className="space-y-3">
            {myRequests.map(req => (
              <div key={req.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700">
                <div className="flex items-center gap-3">
                  <BloodGroupBadge group={req.bloodGroup} />
                  <div>
                    <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">{req.units} units</p>
                    <p className="text-xs text-slate-400">{req.requestDate}</p>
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

        <div className="glass-card p-5">
          <h3 className="font-semibold text-slate-700 dark:text-slate-300 mb-4">Nearby Blood Banks</h3>
          <div className="space-y-3">
            {mockBloodBanks.slice(0, 4).map(bb => (
              <div key={bb.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700">
                <div>
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">{bb.name}</p>
                  <p className="text-xs text-slate-400">{bb.city}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-rose-600 dark:text-rose-400">{bb.units}</p>
                  <p className="text-xs text-slate-400">units</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <InventoryBarChart data={mockBloodInventory.map(i => ({ bloodGroup: i.bloodGroup, units: i.units }))} />
    </div>
  );
}
