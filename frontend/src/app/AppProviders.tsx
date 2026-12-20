import { useCallback, useMemo, useState, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from '@/app/ThemeProvider';
import { queryClient as defaultQueryClient } from '@/app/queryClient';
import {
  Toast,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from '@/components/ui/toast';
import { TooltipProvider } from '@/components/ui/tooltip';
import type { ThemeMode } from '@/hooks/useTheme';
import { ToastContext, type ToastMessage } from '@/hooks/useToast';

export interface AppProvidersProps {
  children: ReactNode;
  client?: QueryClient;
  defaultTheme?: ThemeMode;
}

export function AppProviders({ children, client, defaultTheme }: AppProvidersProps) {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const notify = useCallback((toast: Omit<ToastMessage, 'id'>) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { ...toast, id }]);
  }, []);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const toastValue = useMemo(() => ({ toasts, notify, dismiss }), [toasts, notify, dismiss]);

  return (
    <QueryClientProvider client={client ?? defaultQueryClient}>
      <ThemeProvider defaultTheme={defaultTheme}>
        <TooltipProvider delayDuration={200}>
          <ToastContext.Provider value={toastValue}>
            <ToastProvider>
              {children}
              {toasts.map((item) => (
                <Toast
                  key={item.id}
                  onOpenChange={(open) => {
                    if (!open) dismiss(item.id);
                  }}
                >
                  <div className="grid gap-1">
                    <ToastTitle>{item.title}</ToastTitle>
                    {item.description && <ToastDescription>{item.description}</ToastDescription>}
                  </div>
                  <ToastClose />
                </Toast>
              ))}
              <ToastViewport />
            </ToastProvider>
          </ToastContext.Provider>
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

