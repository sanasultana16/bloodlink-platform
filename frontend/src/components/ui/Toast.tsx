import React, { useEffect } from 'react';
import { CheckCircle, XCircle, AlertCircle, Info, X } from 'lucide-react';

interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'warning' | 'info';
  onClose: () => void;
}

const icons = { success: CheckCircle, error: XCircle, warning: AlertCircle, info: Info };
const styles = {
  success: 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300',
  error: 'bg-rose-50 dark:bg-rose-900/20 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-300',
  warning: 'bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300',
  info: 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-300',
};

export function Toast({ message, type = 'info', onClose }: ToastProps) {
  const Icon = icons[type];
  useEffect(() => {
    const t = setTimeout(onClose, 3500);
    return () => clearTimeout(t);
  }, [onClose]);

  return (
    <div className={`flex items-center gap-3 px-4 py-3 rounded-2xl border shadow-lg max-w-sm ${styles[type]}`}
      style={{ animation: 'fadeInUp 0.3s ease forwards' }}>
      <Icon className="w-5 h-5 flex-shrink-0" />
      <span className="text-sm font-medium flex-1">{message}</span>
      <button onClick={onClose} className="p-0.5 rounded-lg hover:bg-black/10 transition-colors"><X className="w-3.5 h-3.5" /></button>
    </div>
  );
}

interface ToastContainerProps {
  toasts: { id: string; message: string; type: 'success' | 'error' | 'warning' | 'info' }[];
  onClose: (id: string) => void;
}

export function ToastContainer({ toasts, onClose }: ToastContainerProps) {
  return (
    <div className="fixed top-4 right-4 z-[100] space-y-2">
      {toasts.map(t => <Toast key={t.id} message={t.message} type={t.type} onClose={() => onClose(t.id)} />)}
    </div>
  );
}
