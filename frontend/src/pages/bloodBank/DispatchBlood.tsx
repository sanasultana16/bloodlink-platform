import React, { useState } from 'react';
import { Truck, CheckCircle } from 'lucide-react';
import { mockBloodRequests, mockDeliveries } from '../../data/mockData';
import { BloodGroupBadge, StatusBadge } from '../../components/ui/Cards';
import { useToast } from '../../hooks/useToast';

export function DispatchBlood() {
  const [dispatched, setDispatched] = useState<string[]>([]);
  const { show, ToastUI } = useToast();

  const readyToDispatch = mockBloodRequests.filter(r => r.status === 'approved');

  const handleDispatch = (id: string) => {
    setDispatched(prev => [...prev, id]);
    show('Blood dispatched! Delivery partner assigned.', 'success');
  };

  return (
    <div className="space-y-5">
      <ToastUI />
      <div>
        <h1 className="page-title">Dispatch Blood</h1>
        <p className="section-subtitle">Manage outgoing blood deliveries</p>
      </div>

      <div className="space-y-4">
        <h3 className="font-semibold text-slate-700 dark:text-slate-300">Ready to Dispatch</h3>
        {readyToDispatch.length === 0 && (
          <div className="glass-card p-8 text-center text-slate-400">No requests ready for dispatch</div>
        )}
        {readyToDispatch.map(req => {
          const isDispatched = dispatched.includes(req.id);
          return (
            <div key={req.id} className="glass-card p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <BloodGroupBadge group={req.bloodGroup} />
                  <div>
                    <p className="font-bold text-slate-800 dark:text-slate-100">{req.hospitalName}</p>
                    <p className="text-sm text-slate-500">{req.units} units · Required by {req.requiredBy}</p>
                  </div>
                </div>
                {isDispatched ? (
                  <div className="flex items-center gap-2 text-emerald-500 text-sm font-semibold">
                    <CheckCircle className="w-5 h-5" /> Dispatched
                  </div>
                ) : (
                  <button onClick={() => handleDispatch(req.id)} className="btn-primary text-sm flex items-center gap-2">
                    <Truck className="w-4 h-4" /> Dispatch
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="glass-card p-5">
        <h3 className="font-semibold text-slate-700 dark:text-slate-300 mb-4">Active Deliveries</h3>
        <div className="space-y-3">
          {mockDeliveries.map(d => (
            <div key={d.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700">
              <div className="flex items-center gap-3">
                <Truck className={`w-4 h-4 ${d.status === 'in_transit' ? 'text-amber-500' : 'text-emerald-500'}`} />
                <div>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{d.to}</p>
                  <p className="text-xs text-slate-400">{d.driverName} · {d.vehicle}</p>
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
