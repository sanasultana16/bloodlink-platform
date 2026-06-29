import React, { useState } from 'react';
import { mockBloodRequests } from '../../data/mockData';
import { PriorityBadge, StatusBadge, BloodGroupBadge } from '../../components/ui/Cards';
import { useToast } from '../../hooks/useToast';

export function IncomingRequests() {
  const [requests, setRequests] = useState(mockBloodRequests);
  const { show, ToastUI } = useToast();

  const handleApprove = (id: string) => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status: 'approved', assignedBank: 'LifeBlood Bank' } : r));
    show('Request approved!', 'success');
  };

  const handleReject = (id: string) => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status: 'cancelled' } : r));
    show('Request declined', 'error');
  };

  return (
    <div className="space-y-5">
      <ToastUI />
      <div>
        <h1 className="page-title">Incoming Hospital Requests</h1>
        <p className="section-subtitle">Review and process blood requests from hospitals</p>
      </div>

      <div className="space-y-4">
        {requests.map(req => (
          <div key={req.id} className={`glass-card p-5 border-l-4 ${req.priority === 'emergency' ? 'border-rose-500' : req.priority === 'urgent' ? 'border-amber-500' : 'border-blue-400'}`}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-4">
                <BloodGroupBadge group={req.bloodGroup} />
                <div>
                  <p className="font-bold text-slate-800 dark:text-slate-100">{req.hospitalName}</p>
                  <p className="text-sm text-slate-500 mt-0.5">{req.units} units required</p>
                  <p className="text-xs text-slate-400">Required by: {req.requiredBy}</p>
                  <p className="text-xs text-slate-400 font-mono mt-0.5">{req.id}</p>
                </div>
              </div>
              <div className="flex flex-col sm:items-end gap-2">
                <div className="flex items-center gap-2">
                  <PriorityBadge priority={req.priority} />
                  <StatusBadge status={req.status} />
                </div>
                {req.status === 'pending' && (
                  <div className="flex gap-2">
                    <button onClick={() => handleApprove(req.id)} className="btn-primary text-xs px-4 py-1.5">Approve</button>
                    <button onClick={() => handleReject(req.id)} className="btn-secondary text-xs px-4 py-1.5 text-slate-600 dark:text-slate-400 border-slate-200">Decline</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
