import { createContext, useContext } from 'react';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
}

export interface ToastContextValue {
  toasts: readonly ToastMessage[];
  notify: (toast: Omit<ToastMessage, 'id'>) => void;
  dismiss: (id: string) => void;
}

export const ToastContext = createContext<ToastContextValue | undefined>(undefined);

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used within AppProviders');
  }
  return ctx;
}

