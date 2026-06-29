import React, { useState } from 'react';
import { Thermometer, MapPin, Clock, CheckCircle, Navigation, Phone } from 'lucide-react';
import { mockDeliveries } from '../../data/mockData';
import { BloodGroupBadge } from '../../components/ui/Cards';
import { useToast } from '../../hooks/useToast';

const timelineSteps = ['Assigned', 'En Route to Blood Bank', 'Blood Picked Up', 'In Transit', 'Delivered'];

export function ActiveDelivery() {
  const delivery = mockDeliveries.find(d => d.status === 'in_transit') || mockDeliveries[0];
  const [currentStep, setCurrentStep] = useState(3);
  const { show, ToastUI } = useToast();

  const handleNextStep = () => {
    if (currentStep < timelineSteps.length - 1) {
      setCurrentStep(prev => prev + 1);
      show('Status updated!', 'success');
    } else {
      show('Delivery completed!', 'success');
    }
  };

  return (
    <div className="space-y-5">
      <ToastUI />
      <div>
        <h1 className="page-title">Active Delivery</h1>
        <p className="section-subtitle">Manage your current delivery</p>
      </div>

      <div className="glass-card p-5">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
          <span className="font-bold text-amber-600 dark:text-amber-400 text-sm">LIVE DELIVERY — {delivery.id}</span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-900/20 text-center">
            <BloodGroupBadge group={delivery.bloodGroup} />
            <p className="text-xs text-slate-500 mt-1">{delivery.units} units</p>
          </div>
          <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-900/20 text-center">
            <Thermometer className="w-5 h-5 text-blue-500 mx-auto mb-1" />
            <p className="font-bold text-blue-600 dark:text-blue-400">{delivery.temperature}</p>
            <p className="text-xs text-slate-500">Temperature</p>
          </div>
          <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-900/20 text-center">
            <Clock className="w-5 h-5 text-amber-500 mx-auto mb-1" />
            <p className="font-bold text-amber-600 dark:text-amber-400">~8 min</p>
            <p className="text-xs text-slate-500">ETA</p>
          </div>
          <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 text-center">
            <Navigation className="w-5 h-5 text-emerald-500 mx-auto mb-1" />
            <p className="font-bold text-emerald-600 dark:text-emerald-400">{delivery.distance}</p>
            <p className="text-xs text-slate-500">Distance</p>
          </div>
        </div>

        {/* Route */}
        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700">
            <div className="flex items-center gap-2 mb-2"><MapPin className="w-4 h-4 text-rose-500" /><span className="text-xs font-bold text-slate-500 uppercase">Pickup</span></div>
            <p className="font-semibold text-slate-700 dark:text-slate-300">{delivery.from}</p>
            <button className="flex items-center gap-1 text-xs text-rose-500 mt-1 hover:text-rose-600"><Phone className="w-3 h-3" /> Call Blood Bank</button>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700">
            <div className="flex items-center gap-2 mb-2"><MapPin className="w-4 h-4 text-emerald-500" /><span className="text-xs font-bold text-slate-500 uppercase">Delivery</span></div>
            <p className="font-semibold text-slate-700 dark:text-slate-300">{delivery.to}</p>
            <button className="flex items-center gap-1 text-xs text-blue-500 mt-1 hover:text-blue-600"><Phone className="w-3 h-3" /> Call Hospital</button>
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-6">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Delivery Progress</p>
          <div className="space-y-3">
            {timelineSteps.map((step, i) => (
              <div key={step} className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${i < currentStep ? 'bg-emerald-500 text-white' : i === currentStep ? 'bg-amber-400 text-white animate-pulse' : 'bg-slate-200 dark:bg-slate-700 text-slate-400'}`}>
                  {i < currentStep ? <CheckCircle className="w-4 h-4" /> : i + 1}
                </div>
                <span className={`text-sm font-medium ${i <= currentStep ? 'text-slate-700 dark:text-slate-300' : 'text-slate-400'}`}>{step}</span>
                {i === currentStep && <span className="text-xs text-amber-500 font-semibold ml-auto">Current</span>}
              </div>
            ))}
          </div>
        </div>

        <button onClick={handleNextStep} className="btn-primary w-full py-3 flex items-center justify-center gap-2">
          {currentStep < timelineSteps.length - 1 ? 'Update Status' : 'Mark as Delivered'}
          {currentStep === timelineSteps.length - 1 && <CheckCircle className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
}
