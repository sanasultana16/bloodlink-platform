import React from 'react';

const COLORS = ['#f43f5e', '#fb7185', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#06b6d4', '#ec4899'];

interface ChartCardProps { title: string; children: React.ReactNode; }
export function ChartCard({ title, children }: ChartCardProps) {
  return (
    <div className="glass-card p-5">
      <h3 className="text-sm font-semibold text-slate-600 dark:text-slate-300 mb-4">{title}</h3>
      {children}
    </div>
  );
}

export function RequestsAreaChart({ data }: { data: { month: string; requests: number; fulfilled: number }[] }) {
  const max = Math.max(...data.map(d => d.requests)) * 1.2;
  const w = 100 / data.length;
  return (
    <ChartCard title="Monthly Blood Requests vs Fulfilled">
      <div className="space-y-3">
        {data.map((d, i) => (
          <div key={d.month} className="flex items-center gap-3">
            <span className="text-xs text-slate-400 w-8 flex-shrink-0">{d.month}</span>
            <div className="flex-1 space-y-1">
              <div className="flex items-center gap-2">
                <div className="h-2 rounded-full bg-rose-400" style={{ width: `${(d.requests / max) * 100}%`, minWidth: 4, transition: 'width 0.8s ease' }} />
                <span className="text-xs text-slate-500">{d.requests}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 rounded-full bg-emerald-400" style={{ width: `${(d.fulfilled / max) * 100}%`, minWidth: 4, transition: 'width 0.8s ease' }} />
                <span className="text-xs text-slate-500">{d.fulfilled}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-4 mt-3 pt-3 border-t border-slate-100 dark:border-slate-700">
        <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-rose-400" /><span className="text-xs text-slate-500">Requests</span></div>
        <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-emerald-400" /><span className="text-xs text-slate-500">Fulfilled</span></div>
      </div>
    </ChartCard>
  );
}

export function DonationsBarChart({ data }: { data: { month: string; donations: number }[] }) {
  const max = Math.max(...data.map(d => d.donations)) * 1.1;
  return (
    <ChartCard title="Monthly Donations">
      <div className="flex items-end gap-2 h-40">
        {data.map((d, i) => (
          <div key={d.month} className="flex-1 flex flex-col items-center gap-1">
            <span className="text-xs text-slate-500">{d.donations}</span>
            <div
              className="w-full rounded-t-lg transition-all duration-700"
              style={{
                height: `${(d.donations / max) * 120}px`,
                background: i === data.length - 1 ? '#f43f5e' : '#fda4af',
              }}
            />
            <span className="text-xs text-slate-400">{d.month}</span>
          </div>
        ))}
      </div>
    </ChartCard>
  );
}

export function BloodGroupPieChart({ data }: { data: { group: string; value: number; percentage: number }[] }) {
  return (
    <ChartCard title="Blood Group Distribution">
      <div className="flex gap-4">
        <div className="flex-1 space-y-2">
          {data.map((d, i) => (
            <div key={d.group} className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: COLORS[i % COLORS.length] }} />
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400 w-8">{d.group}</span>
              <div className="flex-1 bg-slate-100 dark:bg-slate-700 rounded-full h-1.5">
                <div className="h-1.5 rounded-full transition-all duration-700"
                  style={{ width: `${d.percentage}%`, background: COLORS[i % COLORS.length] }} />
              </div>
              <span className="text-xs text-slate-400 w-8 text-right">{d.percentage}%</span>
            </div>
          ))}
        </div>
      </div>
    </ChartCard>
  );
}

export function DeliveryLineChart({ data }: { data: { day: string; deliveries: number }[] }) {
  const max = Math.max(...data.map(d => d.deliveries)) * 1.2;
  const points = data.map((d, i) => ({
    x: (i / (data.length - 1)) * 280 + 20,
    y: 100 - (d.deliveries / max) * 80,
  }));
  const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');

  return (
    <ChartCard title="Weekly Deliveries">
      <div className="relative">
        <svg viewBox="0 0 320 120" className="w-full h-32">
          <defs>
            <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0, 25, 50, 75, 100].map(y => (
            <line key={y} x1="20" y1={y} x2="300" y2={y} stroke="#f1f5f9" strokeWidth="1" />
          ))}
          <path d={`${pathD} L ${points[points.length-1].x} 105 L ${points[0].x} 105 Z`}
            fill="url(#lineGrad)" />
          <path d={pathD} fill="none" stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          {points.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r="4" fill="#3b82f6" />
          ))}
        </svg>
        <div className="flex justify-between px-5 -mt-1">
          {data.map(d => <span key={d.day} className="text-xs text-slate-400">{d.day}</span>)}
        </div>
      </div>
    </ChartCard>
  );
}

export function InventoryBarChart({ data }: { data: { bloodGroup: string; units: number }[] }) {
  const max = Math.max(...data.map(d => d.units)) * 1.1;
  return (
    <ChartCard title="Blood Inventory by Group">
      <div className="space-y-2">
        {data.map((d, i) => (
          <div key={d.bloodGroup} className="flex items-center gap-3">
            <span className="text-xs font-bold w-8 text-slate-600 dark:text-slate-400">{d.bloodGroup}</span>
            <div className="flex-1 bg-slate-100 dark:bg-slate-700 rounded-full h-2.5">
              <div className="h-2.5 rounded-full transition-all duration-700"
                style={{ width: `${(d.units / max) * 100}%`, background: COLORS[i % COLORS.length] }} />
            </div>
            <span className="text-xs text-slate-500 w-8 text-right">{d.units}</span>
          </div>
        ))}
      </div>
    </ChartCard>
  );
}
