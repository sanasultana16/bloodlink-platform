import React, { useState } from 'react';
import { useNavigate } from '../../utils/router';
import { Droplets, Mail, Lock, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const roleRoutes: Record<string, string> = {
    admin: '/admin', hospital: '/hospital', bloodbank: '/blood-bank', donor: '/donor', delivery: '/delivery',
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    const result = login(email, password);
    setLoading(false);
    if (result.success) {
      const stored = localStorage.getItem('bloodlink_user');
      if (stored) {
        const user = JSON.parse(stored);
        navigate(roleRoutes[user.role] || '/');
      }
    } else {
      setError(result.error || 'Login failed');
    }
  };

  const demoAccounts = [
    { role: 'Admin', email: 'admin@bloodlink.com', password: 'admin123', color: 'from-violet-400 to-violet-600' },
    { role: 'Hospital', email: 'hospital@bloodlink.com', password: 'hospital123', color: 'from-blue-400 to-blue-600' },
    { role: 'Blood Bank', email: 'bloodbank@bloodlink.com', password: 'bank123', color: 'from-rose-400 to-rose-600' },
    { role: 'Donor', email: 'donor@bloodlink.com', password: 'donor123', color: 'from-emerald-400 to-emerald-600' },
    { role: 'Delivery', email: 'delivery@bloodlink.com', password: 'delivery123', color: 'from-amber-400 to-amber-600' },
  ];

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-rose-50 via-pink-50/30 to-blue-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 pt-16">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-rose-200/30 dark:bg-rose-900/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-blue-200/20 dark:bg-blue-900/10 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-md mx-auto px-4 flex flex-col justify-center py-8">
        <div className="glass-card p-8" style={{ animation: 'fadeInUp 0.5s ease forwards' }}>
          <div className="text-center mb-8">
            <div className="inline-flex w-14 h-14 bg-gradient-to-br from-rose-500 to-pink-500 rounded-2xl items-center justify-center shadow-lg mb-4">
              <Droplets className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Welcome Back</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Sign in to your BloodLink account</p>
          </div>

          {error && (
            <div className="flex items-center gap-2 p-3 bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-800 rounded-xl mb-4 text-rose-600 dark:text-rose-400 text-sm">
              <AlertCircle className="w-4 h-4 flex-shrink-0" /> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} required
                  className="input-field pl-9 text-sm" placeholder="your@email.com" />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-400">Password</label>
                <button type="button" className="text-xs text-rose-500 hover:text-rose-600">Forgot password?</button>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} required
                  className="input-field pl-9 pr-10 text-sm" placeholder="••••••••" />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full py-3">
              {loading ? <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin mx-auto" /> : 'Sign In'}
            </button>
          </form>

          <div className="relative my-5">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200 dark:border-slate-700" /></div>
            <div className="relative flex justify-center"><span className="px-3 bg-white dark:bg-slate-800 text-xs text-slate-400">or continue with</span></div>
          </div>

          <button className="w-full flex items-center justify-center gap-3 px-4 py-2.5 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 transition-all text-sm font-medium text-slate-600 dark:text-slate-300">
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Continue with Google
          </button>

          <p className="text-center text-sm text-slate-500 dark:text-slate-400 mt-5">
            Don't have an account?{' '}
            <button onClick={() => navigate('/register')} className="text-rose-500 hover:text-rose-600 font-semibold">Create Account</button>
          </p>
        </div>

        {/* Demo accounts */}
        <div className="mt-6 glass-card p-5" style={{ animation: 'fadeInUp 0.5s ease 0.2s both' }}>
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3 text-center">Demo Accounts — Click to Fill</p>
          <div className="space-y-2">
            {demoAccounts.map(acc => (
              <button key={acc.role} onClick={() => { setEmail(acc.email); setPassword(acc.password); }}
                className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-rose-50 dark:hover:bg-slate-700 transition-colors">
                <div className={`w-6 h-6 bg-gradient-to-br ${acc.color} rounded-lg flex-shrink-0`} />
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{acc.role}</span>
                <span className="text-xs text-slate-400 font-mono truncate max-w-36">{acc.email}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
