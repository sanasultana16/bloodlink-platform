import React from 'react';
import { useNavigate } from '../../utils/router';
import { Home, Droplets } from 'lucide-react';

export function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-rose-50 to-pink-50 dark:from-slate-950 dark:to-slate-900 text-center px-4">
      <div className="w-24 h-24 bg-gradient-to-br from-rose-400 to-pink-500 rounded-3xl flex items-center justify-center mb-6 shadow-xl animate-float">
        <Droplets className="w-12 h-12 text-white" />
      </div>
      <h1 className="text-8xl font-extrabold text-rose-500 mb-4">404</h1>
      <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2">Page Not Found</h2>
      <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-sm">The page you're looking for doesn't exist or has been moved.</p>
      <button onClick={() => navigate('/')} className="btn-primary flex items-center gap-2">
        <Home className="w-4 h-4" /> Go Home
      </button>
    </div>
  );
}
