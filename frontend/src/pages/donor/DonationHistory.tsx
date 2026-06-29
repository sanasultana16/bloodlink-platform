import React from 'react';
import { mockDonationHistory } from '../../data/mockData';
import { BloodGroupBadge, StatusBadge } from '../../components/ui/Cards';
import { Award, Droplets } from 'lucide-react';

export function DonationHistory() {
  const totalUnits = mockDonationHistory.length;

  return (
    <div className="space-y-5">
      <div>
        <h1 className="page-title">Donation History</h1>
        <p className="section-subtitle">{totalUnits} total donations recorded</p>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { label: 'Total Donations', value: totalUnits, color: 'text-rose-600 dark:text-rose-400' },
          { label: 'Units Donated', value: `${totalUnits} units`, color: 'text-blue-600 dark:text-blue-400' },
          { label: 'Lives Potentially Saved', value: `${totalUnits * 3}+`, color: 'text-emerald-600 dark:text-emerald-400' },
        ].map(s => (
          <div key={s.label} className="glass-card p-4 text-center">
            <p className={`text-3xl font-extrabold ${s.color}`}>{s.value}</p>
            <p className="text-sm text-slate-500 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="glass-card p-5">
        <h3 className="font-semibold text-slate-700 dark:text-slate-300 mb-4">All Donations</h3>
        <div className="space-y-4">
          {mockDonationHistory.map((d, i) => (
            <div key={d.id} className="relative flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 bg-gradient-to-br from-rose-400 to-pink-500 rounded-full flex items-center justify-center text-white text-xs font-bold z-10">
                  <Droplets className="w-3.5 h-3.5" />
                </div>
                {i < mockDonationHistory.length - 1 && <div className="w-0.5 flex-1 bg-slate-200 dark:bg-slate-700 mt-1" />}
              </div>
              <div className="flex-1 pb-4">
                <div className="flex items-start justify-between glass-card p-4">
                  <div>
                    <p className="font-semibold text-slate-800 dark:text-slate-100">{d.bloodBank}</p>
                    <p className="text-sm text-slate-500 mt-0.5">{d.date}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <BloodGroupBadge group={d.bloodGroup} />
                      <span className="text-xs text-slate-500">{d.units} unit</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <StatusBadge status={d.status} />
                    {d.certificate && (
                      <div className="flex items-center gap-1 text-xs text-amber-500 font-medium">
                        <Award className="w-3.5 h-3.5" /> Certificate
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
