import React, { useState } from 'react';
import { AlertTriangle, CheckCircle } from 'lucide-react';
import { BloodGroupBadge } from '../../components/ui/Cards';
import { useToast } from '../../hooks/useToast';

const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export function EmergencyRequest() {
  const [form, setForm] = useState({ bloodGroup: '', units: '', priority: 'emergency', reason: '', requiredBy: '', contactName: '', contactPhone: '' });
  const [submitted, setSubmitted] = useState(false);
  const { show, ToastUI } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    show('Emergency request submitted! Blood bank notified.', 'success');
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
        <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center">
          <CheckCircle className="w-10 h-10 text-emerald-500" />
        </div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Request Submitted!</h2>
        <p className="text-slate-500 max-w-sm">Your emergency request for <strong>{form.units} units of {form.bloodGroup}</strong> has been sent to all nearby blood banks. You'll receive a confirmation shortly.</p>
        <p className="text-xs text-slate-400 font-mono">REQ-{Date.now().toString().slice(-6)}</p>
        <button onClick={() => setSubmitted(false)} className="btn-secondary mt-4">Submit Another</button>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <ToastUI />
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-rose-100 dark:bg-rose-900/30 rounded-2xl flex items-center justify-center">
          <AlertTriangle className="w-5 h-5 text-rose-600" />
        </div>
        <div>
          <h1 className="page-title">Emergency Blood Request</h1>
          <p className="section-subtitle">Submit an urgent request to nearby blood banks</p>
        </div>
      </div>

      <div className="glass-card p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Blood Group Required *</label>
              <select value={form.bloodGroup} onChange={e => setForm({ ...form, bloodGroup: e.target.value })} required className="input-field text-sm">
                <option value="">Select blood group</option>
                {bloodGroups.map(g => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Units Required *</label>
              <input type="number" min="1" max="20" value={form.units} onChange={e => setForm({ ...form, units: e.target.value })} required
                className="input-field text-sm" placeholder="e.g. 4" />
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Priority Level</label>
              <select value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value })} className="input-field text-sm">
                <option value="emergency">Emergency (Critical)</option>
                <option value="urgent">Urgent (Within 4 hours)</option>
                <option value="normal">Normal (Planned)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Required By *</label>
              <input type="datetime-local" value={form.requiredBy} onChange={e => setForm({ ...form, requiredBy: e.target.value })} required className="input-field text-sm" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Medical Reason / Notes</label>
            <textarea rows={3} value={form.reason} onChange={e => setForm({ ...form, reason: e.target.value })}
              className="input-field text-sm resize-none" placeholder="e.g. Emergency surgery, trauma case..." />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Contact Name</label>
              <input type="text" value={form.contactName} onChange={e => setForm({ ...form, contactName: e.target.value })}
                className="input-field text-sm" placeholder="Dr. Name" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Contact Phone</label>
              <input type="tel" value={form.contactPhone} onChange={e => setForm({ ...form, contactPhone: e.target.value })}
                className="input-field text-sm" placeholder="+91-XXXXXXXXXX" />
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 text-sm text-amber-700 dark:text-amber-400">
            <strong>Note:</strong> Emergency requests are immediately broadcast to all nearby blood banks. A coordinator will confirm availability within 15 minutes.
          </div>

          <button type="submit" className="btn-primary w-full py-3 flex items-center justify-center gap-2">
            <AlertTriangle className="w-4 h-4" /> Submit Emergency Request
          </button>
        </form>
      </div>
    </div>
  );
}
