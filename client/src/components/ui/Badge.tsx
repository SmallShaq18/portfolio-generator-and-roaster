import type { HTMLAttributes } from 'react';

export type BadgeVariant = 'ember' | 'secondary' | 'success' | 'warning' | 'error' | 'neutral';

const styles: Record<BadgeVariant, string> = {
  ember: 'bg-ember text-on-ember border-border',
  secondary: 'bg-ember-soft text-on-ember-soft border-border',
  success: 'bg-success text-white border-border',
  warning: 'bg-warning text-on-warning border-border',
  error: 'bg-error text-white border-border',
  neutral: 'bg-surface text-text border-border',
};

export function Badge({ variant = 'ember', className = '', ...props }: HTMLAttributes<HTMLSpanElement> & { variant?: BadgeVariant }) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 text-xs font-bold border-2 rounded-brutal ${styles[variant]} ${className}`}
      {...props}
    />
  );
}
