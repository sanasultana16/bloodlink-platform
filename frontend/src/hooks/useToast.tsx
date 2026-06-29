import React, { useState, useCallback } from 'react';
import { ToastContainer } from '../components/ui/Toast';

let toastId = 0;

interface ToastItem {
  id: string;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
}

export function useToast() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const show = useCallback((message: string, type: ToastItem['type'] = 'info') => {
    const id = String(++toastId);
    setToasts(prev => [...prev, { id, message, type }]);
  }, []);

  const close = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const ToastUI = () => <ToastContainer toasts={toasts} onClose={close} />;

  return { show, ToastUI };
}
