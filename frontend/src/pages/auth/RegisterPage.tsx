import React, { useState } from 'react';
import { useNavigate } from '../../utils/router';
import {
  Droplets, User, Mail, Lock, Phone, Eye, EyeOff, AlertCircle,
  ShieldCheck, Building2, Heart, Truck, Users, CheckCircle, ChevronLeft
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const roles = [
  { id: 'admin', label: 'Admin', icon: ShieldCheck, desc: 'Platform administrator with full access to manage all users and operations.', color: 'from-violet-400 to-violet-600' },
  { id: 'hospital', label: 'Hospital', icon: Building2, desc: 'Hospital staff who can search blood, place requests, and track deliveries.', color: 'from-blue-400 to-blue-600' },
  { id: 'bloodbank', label: 'Blood Bank', icon: Heart, desc: 'Blood bank operators managing inventory, donors, and fulfilling requests.', color: 'from-rose-400 to-rose-600' },
  { id: 'delivery', label: 'Delivery Partner', icon: Truck, desc: 'Certified drivers responsible for cold-chain blood transport and delivery.', color: 'from-amber-400 to-amber-600' },
  { id: 'donor', label: 'Donor', icon: Users, desc: 'Registered blood donors who can schedule donations and respond to emergency calls.', color: 'from-emerald-400 to-emerald-600' },
];

const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

function RoleFields({ role, data, onChange }: { role: string; data: Record<string, string>; onChange: (k: string, v: string) => void }) {
  const field = (label: string, key: string, type = 'text', placeholder = '') => (
    <div key={key}>
      <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">{label}</label>
      <input type={type} value={data[key] || ''} onChange={e => onChange(key, e.target.value)} required className="input-field text-sm" placeholder={placeholder} />
    </div>
  );
  const select = (label: string, key: string, options: string[]) => (
    <div key={key}>
      <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">{label}</label>
      <select value={data[key] || ''} onChange={e => onChange(key, e.target.value)} required className="input-field text-sm">
        <option value="">Select {label}</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
  if (role === 'admin') return <div className="space-y-4">{field('Organization Name', 'organizationName', 'text', 'BloodLink HQ')}{field('Employee ID', 'employeeId', 'text', 'BL-ADMIN-001')}</div>;
  if (role === 'hospital') return <div className="space-y-4">{field('Hospital Name', 'hospitalName', 'text', 'Apollo Hospital')}{field('License Number', 'licenseNumber', 'text', 'HOSP-MH-2024-001')}{field('Hospital Address', 'address', 'text', '15 Juhu Road')}{field('City', 'city', 'text', 'Mumbai')}</div>;
  if (role === 'bloodbank') return <div className="space-y-4">{field('Blood Bank Name', 'bloodBankName', 'text', 'LifeBlood Bank')}{field('License Number', 'licenseNumber', 'text', 'BB-MH-2024-001')}{field('Address', 'address', 'text', '42, Medical Colony')}{field('City', 'city', 'text', 'Mumbai')}</div>;
  if (role === 'delivery') return <div className="space-y-4">{field('Company Name', 'companyName', 'text', 'SpeedBio Logistics')}{field('Driver Name', 'driverName', 'text', 'Arjun Patel')}{select('Vehicle Type', 'vehicleType', ['Refrigerated Van', 'Motorcycle', 'SUV', 'Ambulance Van'])}{field('Driver ID', 'driverId', 'text', 'DRV-MH-0087')}</div>;
  if (role === 'donor') return <div className="space-y-4">{select('Blood Group', 'bloodGroup', bloodGroups)}{select('Gender', 'gender', ['Male', 'Female', 'Other'])}{field('Date of Birth', 'dob', 'date')}{field('Address', 'address', 'text', '78 Green Park Colony')}{field('City', 'city', 'text', 'Mumbai')}{field('Last Donation Date', 'lastDonation', 'date')}{select('Medical Eligibility', 'medicalStatus', ['eligible', 'ineligible', 'under_evaluation'])}</div>;
  return null;
}

export function RegisterPage() {
  const [step, setStep] = useState<'base' | 'role' | 'details'>('base');
  const [selectedRole, setSelectedRole] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [baseData, setBaseData] = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
  const [roleData, setRoleData] = useState<Record<string, string>>({});
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleBaseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (baseData.password !== baseData.confirm) { setError('Passwords do not match'); return; }
    if (baseData.password.length < 6) { setError('Password must be at least 6 characters'); return; }
    setError(''); setStep('role');
  };

  const handleFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    const result = register({ name: baseData.name, email: baseData.email, phone: baseData.phone, password: baseData.password, role: selectedRole, ...roleData });
    setLoading(false);
    if (result.success) navigate('/login');
    else setError(result.error || 'Registration failed');
  };

  const selectedRoleObj = roles.find(r => r.id === selectedRole);

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-rose-50 via-pink-50/30 to-blue-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 pt-16">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-rose-200/30 dark:bg-rose-900/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-blue-200/20 dark:bg-blue-900/10 rounded-full blur-3xl" />
      </div>
      <div className="relative w-full max-w-2xl mx-auto px-4 py-8">
        {/* Progress */}
        <div className="flex items-center justify-center gap-2 mb-6">
          {['Account', 'Role', 'Details'].map((s, i) => {
            const done = (i === 0 && step !== 'base') || (i === 1 && step === 'details');
            const current = (i === 0 && step === 'base') || (i === 1 && step === 'role') || (i === 2 && step === 'details');
            return (
              <React.Fragment key={s}>
                <div className="flex items-center gap-1.5">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${done ? 'bg-rose-500 text-white' : current ? 'border-2 border-rose-500 text-rose-500' : 'border-2 border-slate-300 dark:border-slate-600 text-slate-400'}`}>
                    {done ? <CheckCircle className="w-3.5 h-3.5" /> : i + 1}
                  </div>
                  <span className={`text-xs font-medium hidden sm:block ${current || done ? 'text-rose-500' : 'text-slate-400'}`}>{s}</span>
                </div>
                {i < 2 && <div className="w-8 h-0.5 bg-slate-200 dark:bg-slate-700" />}
              </React.Fragment>
            );
          })}
        </div>

        {/* Step 1 */}
        {step === 'base' && (
          <div className="glass-card p-8">
            <div className="text-center mb-6">
              <div className="inline-flex w-12 h-12 bg-gradient-to-br from-rose-500 to-pink-500 rounded-2xl items-center justify-center shadow-lg mb-3">
                <Droplets className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Create Account</h1>
              <p className="text-sm text-slate-500 mt-1">Join the BloodLink network</p>
            </div>
            {error && (
              <div className="flex items-center gap-2 p-3 bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-800 rounded-xl mb-4 text-rose-600 text-sm">
                <AlertCircle className="w-4 h-4 flex-shrink-0" /> {error}
              </div>
            )}
            <form onSubmit={handleBaseSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Full Name</label>
                  <div className="relative"><User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input type="text" required value={baseData.name} onChange={e => setBaseData({ ...baseData, name: e.target.value })} className="input-field pl-9 text-sm" placeholder="Rahul Sharma" /></div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Mobile Number</label>
                  <div className="relative"><Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input type="tel" required value={baseData.phone} onChange={e => setBaseData({ ...baseData, phone: e.target.value })} className="input-field pl-9 text-sm" placeholder="+91-9876543210" /></div>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Email Address</label>
                <div className="relative"><Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input type="email" required value={baseData.email} onChange={e => setBaseData({ ...baseData, email: e.target.value })} className="input-field pl-9 text-sm" placeholder="your@email.com" /></div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Password</label>
                  <div className="relative"><Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input type={showPass ? 'text' : 'password'} required value={baseData.password} onChange={e => setBaseData({ ...baseData, password: e.target.value })} className="input-field pl-9 pr-9 text-sm" placeholder="••••••••" />
                    <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">{showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}</button>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Confirm Password</label>
                  <div className="relative"><Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input type="password" required value={baseData.confirm} onChange={e => setBaseData({ ...baseData, confirm: e.target.value })} className="input-field pl-9 text-sm" placeholder="••••••••" /></div>
                </div>
              </div>
              <button type="submit" className="btn-primary w-full py-3">Continue</button>
            </form>
            <p className="text-center text-sm text-slate-500 mt-4">
              Already have an account? <button onClick={() => navigate('/login')} className="text-rose-500 font-semibold hover:text-rose-600">Sign In</button>
            </p>
          </div>
        )}

        {/* Step 2 */}
        {step === 'role' && (
          <div>
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Choose Your Role</h2>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Select how you'll use BloodLink</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {roles.map(role => (
                <button key={role.id} onClick={() => { setSelectedRole(role.id); setStep('details'); }}
                  className="glass-card p-5 text-left hover:-translate-y-1 hover:shadow-glow transition-all duration-300 hover:border-rose-300 dark:hover:border-rose-700">
                  <div className={`w-12 h-12 bg-gradient-to-br ${role.color} rounded-2xl flex items-center justify-center mb-4 shadow-lg`}>
                    <role.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-bold text-slate-800 dark:text-slate-100 mb-1.5">{role.label}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{role.desc}</p>
                </button>
              ))}
            </div>
            <button onClick={() => setStep('base')} className="flex items-center gap-2 text-sm text-slate-500 hover:text-rose-500 mt-4 mx-auto transition-colors">
              <ChevronLeft className="w-4 h-4" /> Back
            </button>
          </div>
        )}

        {/* Step 3 */}
        {step === 'details' && (
          <div className="glass-card p-8">
            {selectedRoleObj && (
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-10 h-10 bg-gradient-to-br ${selectedRoleObj.color} rounded-xl flex items-center justify-center`}>
                  <selectedRoleObj.icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">{selectedRoleObj.label} Details</h2>
                  <p className="text-xs text-slate-500">Complete your profile</p>
                </div>
              </div>
            )}
            {error && (
              <div className="flex items-center gap-2 p-3 bg-rose-50 dark:bg-rose-900/20 border border-rose-200 rounded-xl mb-4 text-rose-600 text-sm">
                <AlertCircle className="w-4 h-4 flex-shrink-0" /> {error}
              </div>
            )}
            <form onSubmit={handleFinalSubmit} className="space-y-4">
              <RoleFields role={selectedRole} data={roleData} onChange={(k, v) => setRoleData(prev => ({ ...prev, [k]: v }))} />
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setStep('role')} className="btn-secondary flex items-center gap-2 px-5">
                  <ChevronLeft className="w-4 h-4" /> Back
                </button>
                <button type="submit" disabled={loading} className="btn-primary flex-1 py-3">
                  {loading ? <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin mx-auto" /> : 'Create Account'}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
