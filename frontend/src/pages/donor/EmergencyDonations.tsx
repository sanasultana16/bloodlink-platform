import React, { useState } from 'react';
import { AlertTriangle, MapPin, Clock } from 'lucide-react';
import { BloodGroupBadge, PriorityBadge } from '../../components/ui/Cards';
import { useToast } from '../../hooks/useToast';

const emergencyRequests = [
  { id: 'ER001', bloodGroup: 'O+', hospital: 'Apollo Hospital', distance: '2.3 km', urgency: 'emergency', timePosted: '10 min ago', unitsNeeded: 3 },
  { id: 'ER002', bloodGroup: 'O+', hospital: 'Kokilaben Hospital', distance: '5.1 km', urgency: 'urgent', timePosted: '25 min ago', unitsNeeded: 2 },
  { id: 'ER003', bloodGroup: 'A+', hospital: 'Lilavati Hospital', distance: '7.8 km', urgency: 'urgent', timePosted: '1 hr ago', unitsNeeded: 4 },
];

export function EmergencyDonations() {
  const [responded, setResponded] = useState<string[]>([]);
  const { show, ToastUI } = useToast();

  const handleRespond = (id: string) => {
    setResponded(prev => [...prev, id]);
    show('You have responded! Blood bank will contact you shortly.', 'success');
  };

  return (
    <div className="space-y-5">
      <ToastUI />
      <div>
        <h1 className="page-title">Emergency Donation Requests</h1>
        <p className="section-subtitle">Urgent requests near your location</p>
      </div>

      <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-800 flex items-center gap-3">
        <AlertTriangle className="w-5 h-5 text-rose-500 flex-shrink-0" />
        <p className="text-sm text-rose-700 dark:text-rose-400 font-medium">
          {emergencyRequests.length} emergency requests near Mumbai. Your O+ blood group is needed!
        </p>
      </div>

      <div className="space-y-4">
        {emergencyRequests.map(req => {
          const hasResponded = responded.includes(req.id);
          return (
            <div key={req.id} className={`glass-card p-5 border-l-4 ${req.urgency === 'emergency' ? 'border-rose-500' : 'border-amber-500'}`}>
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <BloodGroupBadge group={req.bloodGroup} />
                  <div>
                    <p className="font-bold text-slate-800 dark:text-slate-100">{req.hospital}</p>
                    <div className="flex items-center gap-3 mt-1 text-xs text-slate-500">
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {req.distance}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {req.timePosted}</span>
                    </div>
                    <p className="text-sm text-slate-500 mt-1">{req.unitsNeeded} units needed</p>
                  </div>
                </div>
                <PriorityBadge priority={req.urgency} />
              </div>
              <div className="mt-4">
                {hasResponded ? (
                  <div className="text-sm text-emerald-600 dark:text-emerald-400 font-semibold">You responded! Awaiting confirmation.</div>
                ) : (
                  <button onClick={() => handleRespond(req.id)} className="btn-primary text-sm px-5 py-2">Respond to Request</button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
