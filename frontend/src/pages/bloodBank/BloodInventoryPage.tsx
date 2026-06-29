import React, { useState } from 'react';
import { Plus, Save } from 'lucide-react';
import { mockBloodInventory } from '../../data/mockData';
import { BloodGroupBadge, ProgressBar } from '../../components/ui/Cards';
import { useToast } from '../../hooks/useToast';

export function BloodInventoryPage() {
  const [inventory, setInventory] = useState(mockBloodInventory);
  const [editing, setEditing] = useState<string | null>(null);
  const [editVal, setEditVal] = useState('');
  const { show, ToastUI } = useToast();

  const handleSave = (group: string) => {
    setInventory(prev => prev.map(i => i.bloodGroup === group ? { ...i, units: parseInt(editVal) || i.units } : i));
    setEditing(null);
    show(`${group} inventory updated`, 'success');
  };

  return (
    <div className="space-y-5">
      <ToastUI />
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Blood Inventory</h1>
          <p className="section-subtitle">Manage blood stock levels and expiry</p>
        </div>
        <button onClick={() => show('Add units form coming soon', 'info')} className="btn-primary flex items-center gap-2 text-sm">
          <Plus className="w-4 h-4" /> Add Units
        </button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {inventory.map(item => (
          <div key={item.bloodGroup} className="glass-card p-5">
            <div className="flex items-center justify-between mb-3">
              <BloodGroupBadge group={item.bloodGroup} />
              {item.expiringSoon > 0 && (
                <span className="text-xs bg-amber-100 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 px-2 py-0.5 rounded-full font-medium">
                  {item.expiringSoon} expiring
                </span>
              )}
            </div>
            {editing === item.bloodGroup ? (
              <div className="flex gap-2">
                <input type="number" value={editVal} onChange={e => setEditVal(e.target.value)}
                  className="input-field text-sm h-9 flex-1" />
                <button onClick={() => handleSave(item.bloodGroup)} className="p-2 bg-rose-500 text-white rounded-lg hover:bg-rose-600">
                  <Save className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <div className="flex items-end justify-between mb-2">
                <div>
                  <p className="text-3xl font-extrabold text-slate-800 dark:text-slate-100">{item.units}</p>
                  <p className="text-xs text-slate-400 mt-0.5">units available</p>
                </div>
                <button onClick={() => { setEditing(item.bloodGroup); setEditVal(String(item.units)); }}
                  className="text-xs text-rose-500 hover:text-rose-600 font-medium">Edit</button>
              </div>
            )}
            <ProgressBar value={item.units} max={250} showLabel={false}
              color={item.units > 100 ? 'bg-emerald-500' : item.units > 50 ? 'bg-amber-500' : 'bg-rose-500'} />
            <p className="text-xs text-slate-400 mt-2">Updated: {item.lastUpdated}</p>
          </div>
        ))}
      </div>

      <div className="glass-card p-5">
        <h3 className="font-semibold text-slate-700 dark:text-slate-300 mb-4">Expiry Management</h3>
        <div className="space-y-2">
          {inventory.filter(i => i.expiringSoon > 0).map(item => (
            <div key={item.bloodGroup} className="flex items-center justify-between p-3 rounded-xl bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/30">
              <div className="flex items-center gap-3">
                <BloodGroupBadge group={item.bloodGroup} />
                <span className="text-sm text-amber-700 dark:text-amber-400 font-medium">{item.expiringSoon} units expire within 3 days</span>
              </div>
              <button onClick={() => show('Expiry alert sent to medical team', 'warning')} className="text-xs text-amber-600 hover:text-amber-700 font-medium border border-amber-300 dark:border-amber-700 px-3 py-1 rounded-lg">
                Alert Team
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
