import React, { useState } from 'react';
import { mockDonors } from '../../data/mockData';
import { BloodGroupBadge, StatusBadge } from '../../components/ui/Cards';
import { useToast } from '../../hooks/useToast';

export function DonorProfile() {
  const donor = mockDonors[0];
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ ...donor });
  const { show, ToastUI } = useToast();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setEditing(false);
    show('Profile updated successfully', 'success');
  };

  return (
    <div className="space-y-5 max-w-2xl">
      <ToastUI />
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">My Profile</h1>
          <p className="section-subtitle">Manage your donor information</p>
        </div>
        <button onClick={() => setEditing(!editing)} className={editing ? 'btn-secondary text-sm' : 'btn-primary text-sm'}>
          {editing ? 'Cancel' : 'Edit Profile'}
        </button>
      </div>

      <div className="glass-card p-6">
        <div className="flex items-center gap-4 mb-6 pb-6 border-b border-slate-100 dark:border-slate-700">
          <div className="w-16 h-16 bg-gradient-to-br from-rose-400 to-pink-500 rounded-2xl flex items-center justify-center text-white text-2xl font-bold">
            {donor.name.charAt(0)}
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">{donor.name}</h2>
            <div className="flex items-center gap-2 mt-1">
              <BloodGroupBadge group={donor.bloodGroup} />
              <StatusBadge status={donor.status} />
            </div>
          </div>
        </div>

        {editing ? (
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { label: 'Full Name', key: 'name' },
                { label: 'Phone', key: 'phone' },
                { label: 'City', key: 'city' },
                { label: 'Address', key: 'address' },
              ].map(f => (
                <div key={f.key}>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">{f.label}</label>
                  <input type="text" value={(form as Record<string, string>)[f.key] || ''} onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                    className="input-field text-sm" />
                </div>
              ))}
            </div>
            <button type="submit" className="btn-primary w-full py-3">Save Changes</button>
          </form>
        ) : (
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { label: 'Blood Group', value: donor.bloodGroup },
              { label: 'Gender', value: donor.gender },
              { label: 'Date of Birth', value: donor.dob },
              { label: 'City', value: donor.city },
              { label: 'Phone', value: donor.phone },
              { label: 'Email', value: donor.email },
              { label: 'Last Donation', value: donor.lastDonation },
              { label: 'Next Eligible', value: donor.nextEligible },
              { label: 'Total Donations', value: String(donor.totalDonations) },
              { label: 'Medical Status', value: donor.medicalStatus },
            ].map(item => (
              <div key={item.label} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{item.label}</p>
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mt-0.5">{item.value}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
