import React from 'react';
import { RequestsAreaChart, DonationsBarChart, BloodGroupPieChart, DeliveryLineChart, InventoryBarChart } from '../../components/charts/Charts';
import { mockAnalytics, mockBloodInventory } from '../../data/mockData';
import { TrendingUp, TrendingDown, Activity } from 'lucide-react';

export function AdminReports() {
  const { monthlyRequests, monthlyDonations, bloodGroupDistribution, weeklyDeliveries } = mockAnalytics;

  const summaryStats = [
    { label: 'Total Requests (6M)', value: monthlyRequests.reduce((a, b) => a + b.requests, 0), icon: TrendingUp, color: 'text-rose-600', bg: 'bg-rose-50 dark:bg-rose-900/20' },
    { label: 'Fulfillment Rate', value: '92%', icon: Activity, color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
    { label: 'Total Donations (6M)', value: monthlyDonations.reduce((a, b) => a + b.donations, 0), icon: TrendingUp, color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-900/20' },
    { label: 'Pending Requests', value: 4, icon: TrendingDown, color: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-title">Reports & Analytics</h1>
        <p className="section-subtitle">Platform performance overview</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryStats.map(s => (
          <div key={s.label} className="glass-card p-4">
            <div className={`w-9 h-9 ${s.bg} rounded-xl flex items-center justify-center mb-3`}>
              <s.icon className={`w-5 h-5 ${s.color}`} />
            </div>
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <RequestsAreaChart data={monthlyRequests} />
        <DonationsBarChart data={monthlyDonations} />
        <BloodGroupPieChart data={bloodGroupDistribution} />
        <DeliveryLineChart data={weeklyDeliveries} />
      </div>

      <div className="glass-card p-5">
        <h3 className="font-semibold text-slate-700 dark:text-slate-300 mb-4">Blood Inventory Summary</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {mockBloodInventory.map(item => (
            <div key={item.bloodGroup} className="text-center p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700">
              <div className="text-2xl font-extrabold text-rose-600 dark:text-rose-400">{item.bloodGroup}</div>
              <div className="text-xl font-bold text-slate-700 dark:text-slate-200 mt-1">{item.units}</div>
              <div className="text-xs text-slate-400 mt-0.5">units</div>
              {item.expiringSoon > 0 && (
                <div className="text-xs text-amber-500 font-medium mt-1">{item.expiringSoon} expiring</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
