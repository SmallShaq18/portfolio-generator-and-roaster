import type { HTMLAttributes, ReactNode } from 'react';

export function Card({ children, className = '', elevated = false, ...props }: HTMLAttributes<HTMLElement> & { children: ReactNode; elevated?: boolean }) {
  return (
    <section
      className={`bg-surface text-text border-[3px] border-border rounded-brutal-lg p-6 ${elevated ? 'shadow-brutal-lg' : 'shadow-brutal'} ${className}`}
      {...props}
    >
      {children}
    </section>
  );
}
