import React from 'react';
import { Award, Download } from 'lucide-react';
import { mockDonationHistory } from '../../data/mockData';
import { useToast } from '../../hooks/useToast';

const badges = [
  { name: 'First Drop', desc: 'Made your first donation', earned: true, color: 'from-rose-400 to-pink-500', donations: 1 },
  { name: 'Regular Hero', desc: '5+ donations completed', earned: true, color: 'from-blue-400 to-indigo-500', donations: 5 },
  { name: 'Life Saver', desc: '10+ donations completed', earned: false, color: 'from-emerald-400 to-teal-500', donations: 10 },
  { name: 'Blood Champion', desc: '20+ donations completed', earned: false, color: 'from-amber-400 to-orange-500', donations: 20 },
  { name: 'Emergency Responder', desc: 'Responded to emergency request', earned: false, color: 'from-red-400 to-rose-600', donations: 0 },
  { name: 'Platinum Donor', desc: '50+ lifetime donations', earned: false, color: 'from-slate-400 to-slate-600', donations: 50 },
];

export function CertificatesPage() {
  const { show, ToastUI } = useToast();
  const certDonations = mockDonationHistory.filter(d => d.certificate);

  return (
    <div className="space-y-6">
      <ToastUI />
      <div>
        <h1 className="page-title">Certificates & Badges</h1>
        <p className="section-subtitle">Your achievements and recognition</p>
      </div>

      {/* Badges */}
      <div className="glass-card p-5">
        <h3 className="font-semibold text-slate-700 dark:text-slate-300 mb-4">Achievement Badges</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {badges.map(badge => (
            <div key={badge.name} className={`text-center p-4 rounded-2xl border transition-all ${badge.earned ? 'border-rose-100 dark:border-rose-900/30 bg-gradient-to-br from-rose-50 to-pink-50 dark:from-rose-900/10 dark:to-pink-900/10' : 'border-slate-100 dark:border-slate-800 opacity-50'}`}>
              <div className={`w-14 h-14 mx-auto rounded-full bg-gradient-to-br ${badge.color} flex items-center justify-center mb-3 shadow-lg ${!badge.earned ? 'grayscale' : 'shadow-rose-200 dark:shadow-rose-900/30'}`}>
                <Award className="w-7 h-7 text-white" />
              </div>
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300 leading-tight">{badge.name}</p>
              <p className="text-xs text-slate-400 mt-1">{badge.desc}</p>
              {badge.earned ? (
                <p className="text-xs text-emerald-500 font-medium mt-1">Earned!</p>
              ) : (
                <p className="text-xs text-slate-400 mt-1">{badge.donations ? `${badge.donations} donations` : 'Special'}</p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Certificates */}
      <div className="glass-card p-5">
        <h3 className="font-semibold text-slate-700 dark:text-slate-300 mb-4">Donation Certificates</h3>
        <div className="space-y-3">
          {certDonations.map(d => (
            <div key={d.id} className="flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-rose-50 to-pink-50 dark:from-rose-900/10 dark:to-pink-900/10 border border-rose-100 dark:border-rose-900/30">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-rose-400 to-pink-500 rounded-xl flex items-center justify-center">
                  <Award className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-slate-800 dark:text-slate-100">Donation Certificate #{d.id}</p>
                  <p className="text-xs text-slate-500">{d.date} · {d.bloodBank}</p>
                </div>
              </div>
              <button onClick={() => show('Certificate download started', 'success')} className="flex items-center gap-1.5 text-sm text-rose-600 dark:text-rose-400 hover:text-rose-700 font-medium">
                <Download className="w-4 h-4" /> Download
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
