import React from 'react';
import { Droplets, Heart, Calendar, AlertTriangle, CheckCircle, Award } from 'lucide-react';
import { StatCard, BloodGroupBadge, StatusBadge } from '../../components/ui/Cards';
import { mockDonors, mockDonationHistory } from '../../data/mockData';
import { useAuth } from '../../context/AuthContext';

export function DonorDashboard() {
  const { user } = useAuth();
  const donor = mockDonors[0];

  const stats = [
    { title: 'Blood Group', value: donor.bloodGroup, icon: <Droplets className="w-5 h-5 text-rose-500" />, color: 'text-rose-600 dark:text-rose-400', bgColor: 'bg-rose-50 dark:bg-rose-900/20', change: 'Universal donor eligible' },
    { title: 'Total Donations', value: donor.totalDonations, icon: <Heart className="w-5 h-5 text-pink-500" />, color: 'text-pink-600 dark:text-pink-400', bgColor: 'bg-pink-50 dark:bg-pink-900/20', change: '8 units donated', changeType: 'up' as const },
    { title: 'Next Eligible', value: donor.nextEligible, icon: <Calendar className="w-5 h-5 text-blue-500" />, color: 'text-blue-600 dark:text-blue-400', bgColor: 'bg-blue-50 dark:bg-blue-900/20', change: '90 days cycle' },
    { title: 'Nearby Emergency', value: 2, icon: <AlertTriangle className="w-5 h-5 text-amber-500" />, color: 'text-amber-600 dark:text-amber-400', bgColor: 'bg-amber-50 dark:bg-amber-900/20', change: 'O+ needed nearby', changeType: 'down' as const },
  ];

  const badges = [
    { name: 'First Drop', desc: '1st Donation', earned: true, color: 'from-rose-400 to-pink-500' },
    { name: 'Regular Hero', desc: '5+ Donations', earned: true, color: 'from-blue-400 to-indigo-500' },
    { name: 'Life Saver', desc: '10+ Donations', earned: false, color: 'from-emerald-400 to-teal-500' },
    { name: 'Blood Champion', desc: '20+ Donations', earned: false, color: 'from-amber-400 to-orange-500' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-title">Donor Dashboard</h1>
        <p className="section-subtitle">Welcome back, {user?.name || donor.name}</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((s, i) => <StatCard key={s.title} {...s} delay={i * 0.08} />)}
      </div>

      <div className={`glass-card p-5 border-l-4 ${donor.status === 'eligible' ? 'border-emerald-400' : 'border-amber-400'}`}>
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-2xl ${donor.status === 'eligible' ? 'bg-emerald-100 dark:bg-emerald-900/30' : 'bg-amber-100 dark:bg-amber-900/30'} flex items-center justify-center`}>
              <CheckCircle className={`w-5 h-5 ${donor.status === 'eligible' ? 'text-emerald-500' : 'text-amber-500'}`} />
            </div>
            <div>
              <p className="font-bold text-slate-800 dark:text-slate-100">Donation Eligibility</p>
              <p className="text-sm text-slate-500">Last donation: {donor.lastDonation}</p>
            </div>
          </div>
          <StatusBadge status={donor.status} />
        </div>
      </div>

      <div className="glass-card p-5">
        <h3 className="font-semibold text-slate-700 dark:text-slate-300 mb-4">Recent Donations</h3>
        <div className="space-y-3">
          {mockDonationHistory.map(d => (
            <div key={d.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700">
              <div className="flex items-center gap-3">
                <BloodGroupBadge group={d.bloodGroup} />
                <div>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{d.bloodBank}</p>
                  <p className="text-xs text-slate-400">{d.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <StatusBadge status={d.status} />
                {d.certificate && <Award className="w-4 h-4 text-amber-500" />}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-card p-5">
        <h3 className="font-semibold text-slate-700 dark:text-slate-300 mb-4">Your Badges</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {badges.map(badge => (
            <div key={badge.name} className={`text-center p-4 rounded-2xl border ${badge.earned ? 'border-rose-100 dark:border-rose-900/30 bg-gradient-to-br from-rose-50 to-pink-50 dark:from-rose-900/10 dark:to-pink-900/10' : 'border-slate-100 dark:border-slate-800 opacity-50'}`}>
              <div className={`w-12 h-12 mx-auto rounded-full bg-gradient-to-br ${badge.color} flex items-center justify-center mb-2 ${!badge.earned ? 'grayscale' : ''}`}>
                <Award className="w-6 h-6 text-white" />
              </div>
              <p className="text-sm font-bold text-slate-700 dark:text-slate-300">{badge.name}</p>
              <p className="text-xs text-slate-400 mt-0.5">{badge.desc}</p>
              {!badge.earned && <p className="text-xs text-slate-400 mt-1">Locked</p>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
