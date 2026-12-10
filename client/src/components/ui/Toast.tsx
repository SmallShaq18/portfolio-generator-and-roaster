import { useEffect, type ReactNode } from 'react';

export type ToastVariant = 'info' | 'success' | 'warning' | 'error';

export function ToastRegion({ children }: { children: ReactNode }) {
  return <div className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2 w-[min(92vw,24rem)]">{children}</div>;
}

export function Toast({
  variant = 'info', message, onDismiss, duration = 5000,
}: {
  variant?: ToastVariant; message: string; onDismiss?: () => void; duration?: number;
}) {
  useEffect(() => {
    if (!onDismiss || duration <= 0) return;
    const t = window.setTimeout(onDismiss, duration);
    return () => window.clearTimeout(t);
  }, [onDismiss, duration]);

  const live = variant === 'warning' || variant === 'error' ? 'assertive' : 'polite';
  const tone = { info: 'border-border bg-surface text-text', success: 'border-success bg-success-soft text-success-text', warning: 'border-warning bg-warning-soft text-warning-text', error: 'border-error bg-error-soft text-error-text' }[variant];
  return (
    <div role={variant === 'error' || variant === 'warning' ? 'alert' : 'status'} aria-live={live}
      className={`border-[3px] border-l-8 rounded-brutal shadow-brutal p-3 flex items-start gap-3 ${tone}`}>
      <p className="flex-1 font-bold">{message}</p>
      {onDismiss ? (
        <button type="button" onClick={onDismiss} aria-label="Dismiss notification"
          className="min-h-9 min-w-9 font-bold focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ember rounded-brutal">×</button>
      ) : null}
    </div>
  );
}
