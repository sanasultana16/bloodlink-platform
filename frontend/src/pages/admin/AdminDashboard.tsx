import React from 'react';
import { Building2, Heart, Users, Truck, AlertTriangle, Droplets } from 'lucide-react';
import { StatCard, BloodGroupBadge, PriorityBadge, StatusBadge } from '../../components/ui/Cards';
import { RequestsAreaChart, DonationsBarChart, BloodGroupPieChart, DeliveryLineChart } from '../../components/charts/Charts';
import { mockAnalytics, mockBloodRequests } from '../../data/mockData';

export function AdminDashboard() {
  const { stats, monthlyRequests, monthlyDonations, bloodGroupDistribution, weeklyDeliveries } = mockAnalytics;

  const statCards = [
    { title: 'Total Hospitals', value: stats.totalHospitals, icon: <Building2 className="w-5 h-5 text-blue-500" />, color: 'text-blue-600 dark:text-blue-400', bgColor: 'bg-blue-50 dark:bg-blue-900/20', change: '+2 this month', changeType: 'up' as const },
    { title: 'Total Blood Banks', value: stats.totalBloodBanks, icon: <Heart className="w-5 h-5 text-rose-500" />, color: 'text-rose-600 dark:text-rose-400', bgColor: 'bg-rose-50 dark:bg-rose-900/20', change: '+1 this month', changeType: 'up' as const },
    { title: 'Registered Donors', value: stats.registeredDonors.toLocaleString(), icon: <Users className="w-5 h-5 text-emerald-500" />, color: 'text-emerald-600 dark:text-emerald-400', bgColor: 'bg-emerald-50 dark:bg-emerald-900/20', change: '+47 this month', changeType: 'up' as const },
    { title: 'Active Deliveries', value: stats.activeDeliveries, icon: <Truck className="w-5 h-5 text-amber-500" />, color: 'text-amber-600 dark:text-amber-400', bgColor: 'bg-amber-50 dark:bg-amber-900/20', change: 'Live now' },
    { title: 'Emergency Requests', value: stats.emergencyRequests, icon: <AlertTriangle className="w-5 h-5 text-red-500" />, color: 'text-red-600 dark:text-red-400', bgColor: 'bg-red-50 dark:bg-red-900/20', change: 'Urgent', changeType: 'down' as const },
    { title: 'Total Blood Units', value: stats.totalBloodUnits.toLocaleString(), icon: <Droplets className="w-5 h-5 text-pink-500" />, color: 'text-pink-600 dark:text-pink-400', bgColor: 'bg-pink-50 dark:bg-pink-900/20', change: 'Across all banks' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-title">Admin Dashboard</h1>
        <p className="section-subtitle">Platform overview and key metrics</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {statCards.map((card, i) => <StatCard key={card.title} {...card} delay={i * 0.08} />)}
      </div>
      <div className="grid lg:grid-cols-2 gap-4">
        <RequestsAreaChart data={monthlyRequests} />
        <DonationsBarChart data={monthlyDonations} />
        <BloodGroupPieChart data={bloodGroupDistribution} />
        <DeliveryLineChart data={weeklyDeliveries} />
      </div>
      <div className="glass-card p-5">
        <h3 className="font-semibold text-slate-700 dark:text-slate-300 mb-4">Recent Blood Requests</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700">
                {['Request ID', 'Hospital', 'Blood Group', 'Units', 'Priority', 'Status'].map(h => (
                  <th key={h} className="text-left px-3 py-2 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {mockBloodRequests.map(req => (
                <tr key={req.id} className="border-b border-slate-50 dark:border-slate-800 hover:bg-rose-50/30 dark:hover:bg-slate-800/30">
                  <td className="px-3 py-3 font-mono text-xs text-slate-500">{req.id}</td>
                  <td className="px-3 py-3 font-medium text-slate-700 dark:text-slate-300">{req.hospitalName}</td>
                  <td className="px-3 py-3"><BloodGroupBadge group={req.bloodGroup} /></td>
                  <td className="px-3 py-3 text-slate-600 dark:text-slate-400">{req.units} units</td>
                  <td className="px-3 py-3"><PriorityBadge priority={req.priority} /></td>
                  <td className="px-3 py-3"><StatusBadge status={req.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
