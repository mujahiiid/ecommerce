import React, { createContext, useContext, useState, useCallback } from 'react';

type ToastType = 'success' | 'error' | 'warning' | 'info';

type Toast = {
  id: number;
  message: string;
  type: ToastType;
};

type ToastContextType = {
  showToast: (message: string, type?: ToastType, duration?: number) => void;
};

type ToastProviderProps = {
  children: React.ReactNode;
};

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider = ({ children }: ToastProviderProps) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = useCallback(
    (message: string, type: ToastType = 'info', duration: number = 3000) => {
      const id = Date.now() + Math.random();

      setToasts(prev => [...prev, { id, message, type }]);

      setTimeout(() => {
        setToasts(prev => prev.filter(t => t.id !== id));
      }, duration);
    },
    []
  );

  const removeToast = (id: number) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const getToastStyles = (type: ToastType) => {
    const base =
      'px-5 py-4 rounded-sm shadow-lg flex items-center gap-3 w-full max-w-md animate-slide-in-right border border-white/10';

    switch (type) {
      case 'success':
        return `${base} bg-neutral-900 text-white`;
      case 'error':
        return `${base} bg-rose-600 text-white`;
      case 'warning':
        return `${base} bg-[var(--app-accent)] text-white`;
      default:
        return `${base} bg-[var(--app-primary)] text-white`;
    }
  };

  const getToastIcon = (type: ToastType) => {
    switch (type) {
      case 'success':
        return '✓';
      case 'error':
        return '×';
      case 'warning':
        return '!';
      default:
        return 'i';
    }
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      <aside
        className="fixed top-24 right-4 left-4 sm:left-auto sm:w-96 z-[100] space-y-3"
        aria-live="polite"
        aria-atomic="true"
      >
        {toasts.map(toast => (
          <article key={toast.id} className={getToastStyles(toast.type)}>
            <span className="text-xl">{getToastIcon(toast.type)}</span>
            <span className="flex-1">{toast.message}</span>

            <button aria-label="Dismiss notification" onClick={() => removeToast(toast.id)}>
              ✕
            </button>
          </article>
        ))}
      </aside>
    </ToastContext.Provider>
  );
};

export const useToast = (): ToastContextType => {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error('useToast must be used within ToastProvider');
  }

  return context;
};