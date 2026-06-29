import React from 'react';
import { CheckCircle, XCircle, Calendar, Clock } from 'lucide-react';
import { mockDonors } from '../../data/mockData';

export function EligibilityStatus() {
  const donor = mockDonors[0];
  const isEligible = donor.status === 'eligible';

  const criteria = [
    { label: 'Age between 18-65', met: true },
    { label: 'Weight above 45 kg', met: true },
    { label: 'No recent illness', met: true },
    { label: '90-day donation interval', met: isEligible },
    { label: 'No recent medication', met: true },
    { label: 'Hemoglobin level > 12.5 g/dL', met: true },
  ];

  return (
    <div className="space-y-5 max-w-xl">
      <div>
        <h1 className="page-title">Eligibility Status</h1>
        <p className="section-subtitle">Your current donation eligibility</p>
      </div>

      <div className={`glass-card p-6 border-2 ${isEligible ? 'border-emerald-300 dark:border-emerald-700' : 'border-amber-300 dark:border-amber-700'}`}>
        <div className="flex items-center gap-4 mb-4">
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${isEligible ? 'bg-emerald-100 dark:bg-emerald-900/30' : 'bg-amber-100 dark:bg-amber-900/30'}`}>
            {isEligible ? <CheckCircle className="w-7 h-7 text-emerald-500" /> : <Clock className="w-7 h-7 text-amber-500" />}
          </div>
          <div>
            <h2 className={`text-xl font-bold ${isEligible ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`}>
              {isEligible ? 'Eligible to Donate' : 'Not Yet Eligible'}
            </h2>
            <p className="text-slate-500 text-sm">{isEligible ? 'You can schedule a donation today' : `Next eligible: ${donor.nextEligible}`}</p>
          </div>
        </div>
        <div className="flex items-center gap-4 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
          <Calendar className="w-4 h-4 text-rose-500" />
          <div className="text-sm">
            <span className="text-slate-500">Last donation: </span>
            <span className="font-semibold text-slate-700 dark:text-slate-300">{donor.lastDonation}</span>
          </div>
        </div>
      </div>

      <div className="glass-card p-5">
        <h3 className="font-semibold text-slate-700 dark:text-slate-300 mb-4">Eligibility Checklist</h3>
        <div className="space-y-3">
          {criteria.map((c, i) => (
            <div key={i} className="flex items-center gap-3">
              {c.met ? <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" /> : <XCircle className="w-5 h-5 text-amber-500 flex-shrink-0" />}
              <span className={`text-sm ${c.met ? 'text-slate-700 dark:text-slate-300' : 'text-amber-600 dark:text-amber-400'}`}>{c.label}</span>
            </div>
          ))}
        </div>
      </div>

      {isEligible && (
        <div className="glass-card p-5 bg-gradient-to-r from-rose-50 to-pink-50 dark:from-rose-900/10 dark:to-pink-900/10 border border-rose-100 dark:border-rose-900/30">
          <h3 className="font-semibold text-rose-700 dark:text-rose-400 mb-2">Ready to Save a Life?</h3>
          <p className="text-sm text-rose-600/70 dark:text-rose-400/70 mb-3">Schedule your donation appointment at a nearby blood bank.</p>
          <button className="btn-primary text-sm">Schedule Appointment</button>
        </div>
      )}
    </div>
  );
}
