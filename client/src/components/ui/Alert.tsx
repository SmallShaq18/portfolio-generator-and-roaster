import type { ReactNode } from 'react';

export type AlertVariant = 'info' | 'success' | 'warning' | 'error';

const styles: Record<AlertVariant, string> = {
  info: 'border-border bg-surface text-text',
  success: 'border-success bg-success-soft text-success-text',
  warning: 'border-warning bg-warning-soft text-warning-text',
  error: 'border-error bg-error-soft text-error-text',
};

export function Alert({ variant = 'info', title, children }: { variant?: AlertVariant; title?: string; children: ReactNode }) {
  const role = variant === 'error' || variant === 'warning' ? 'alert' : 'status';
  return (
    <div role={role} className={`border-[3px] border-l-8 rounded-brutal p-4 ${styles[variant]}`}>
      {title ? <p className="font-bold mb-1">{title}</p> : null}
      <div>{children}</div>
    </div>
  );
}
