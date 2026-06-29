import React from 'react';
import { motion } from 'framer-motion';
import { Truck, Thermometer, MapPin, Clock, CheckCircle } from 'lucide-react';
import { mockDeliveries } from '../../data/mockData';
import { StatusBadge, BloodGroupBadge } from '../../components/ui/Cards';

const timelineSteps = ['Order Placed', 'Blood Bank Confirmed', 'Packed', 'Picked Up', 'In Transit', 'Delivered'];

export function LiveTracking() {
  const activeDelivery = mockDeliveries.find(d => d.status === 'in_transit');
  const allDeliveries = mockDeliveries.filter(d => d.driverId === '5');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-title">Live Delivery Tracking</h1>
        <p className="section-subtitle">Track your blood deliveries in real-time</p>
      </div>

      {activeDelivery && (
        <div className="glass-card p-6 border-l-4 border-amber-400">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
            <span className="text-sm font-bold text-amber-600 dark:text-amber-400">LIVE — Delivery In Progress</span>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-900/20">
              <div className="flex items-center gap-2 mb-1">
                <BloodGroupBadge group={activeDelivery.bloodGroup} />
              </div>
              <p className="text-xs text-slate-500">{activeDelivery.units} units</p>
            </div>
            <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-900/20">
              <p className="text-xs text-slate-500 mb-1">Driver</p>
              <p className="font-semibold text-slate-700 dark:text-slate-300 text-sm">{activeDelivery.driverName}</p>
            </div>
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 flex items-center gap-2">
              <Thermometer className="w-4 h-4 text-blue-500" />
              <div>
                <p className="text-xs text-slate-500">Temperature</p>
                <p className="font-bold text-blue-600 dark:text-blue-400">{activeDelivery.temperature}</p>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-900/20 flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-500" />
              <div>
                <p className="text-xs text-slate-500">ETA</p>
                <p className="font-bold text-amber-600 dark:text-amber-400">~8 min</p>
              </div>
            </div>
          </div>

          {/* Route */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700">
              <div className="flex items-center gap-2 mb-1"><MapPin className="w-3.5 h-3.5 text-rose-500" /><span className="text-xs font-semibold text-slate-500">FROM</span></div>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{activeDelivery.from}</p>
            </div>
            <div className="text-slate-300 dark:text-slate-600 font-bold">→</div>
            <div className="flex-1 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700">
              <div className="flex items-center gap-2 mb-1"><MapPin className="w-3.5 h-3.5 text-emerald-500" /><span className="text-xs font-semibold text-slate-500">TO</span></div>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{activeDelivery.to}</p>
            </div>
          </div>

          {/* Timeline */}
          <div>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3 uppercase tracking-wider">Delivery Progress</p>
            <div className="flex items-center gap-0">
              {timelineSteps.map((step, i) => {
                const done = i <= 4;
                const current = i === 4;
                return (
                  <React.Fragment key={step}>
                    <div className="flex flex-col items-center">
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${done ? current ? 'bg-amber-400 text-white animate-pulse' : 'bg-emerald-500 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-400'}`}>
                        {done && !current ? <CheckCircle className="w-4 h-4" /> : i + 1}
                      </div>
                      <p className="text-xs text-center text-slate-500 dark:text-slate-400 mt-1 max-w-12 leading-tight">{step}</p>
                    </div>
                    {i < timelineSteps.length - 1 && (
                      <div className={`flex-1 h-0.5 mb-5 ${i < 4 ? 'bg-emerald-400' : 'bg-slate-200 dark:bg-slate-700'}`} />
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* All Deliveries */}
      <div className="glass-card p-5">
        <h3 className="font-semibold text-slate-700 dark:text-slate-300 mb-4">All Deliveries</h3>
        <div className="space-y-3">
          {allDeliveries.map(d => (
            <div key={d.id} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700">
              <div className="flex items-center gap-3">
                <Truck className={`w-5 h-5 ${d.status === 'in_transit' ? 'text-amber-500' : d.status === 'delivered' ? 'text-emerald-500' : 'text-slate-400'}`} />
                <div>
                  <p className="font-medium text-slate-700 dark:text-slate-300 text-sm">{d.id}</p>
                  <p className="text-xs text-slate-400">{d.from} → {d.to}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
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
