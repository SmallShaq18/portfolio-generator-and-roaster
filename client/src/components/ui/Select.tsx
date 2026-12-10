import { forwardRef, useId, type SelectHTMLAttributes } from 'react';

const fieldBase =
  'w-full min-h-11 bg-surface text-text border-[3px] border-border rounded-brutal px-3 py-2 ' +
  'focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-bg ' +
  'disabled:opacity-50 disabled:cursor-not-allowed aria-[invalid=true]:border-error';

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> { error?: string }

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className = '', error, id, children, ...props }, ref) => {
    const autoId = useId();
    const selectId = id ?? autoId;
    return (
      <select
        ref={ref}
        id={selectId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${selectId}-error` : undefined}
        className={`${fieldBase} ${className}`}
        {...props}
      >
        {children}
      </select>
    );
  },
);
Select.displayName = 'Select';
