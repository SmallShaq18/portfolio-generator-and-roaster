import { forwardRef, useId, type InputHTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from 'react';

const fieldBase =
  'w-full min-h-11 bg-surface text-text placeholder:text-text-muted border-[3px] border-border rounded-brutal px-3 py-2 ' +
  'focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ember focus-visible:border-border ' +
  'disabled:opacity-50 disabled:cursor-not-allowed aria-[invalid=true]:border-error aria-[invalid=true]:focus-visible:ring-error';

export function Field({
  label, htmlFor, hint, error, children, required,
}: {
  label: string; htmlFor: string; hint?: string; error?: string; children: ReactNode; required?: boolean;
}) {
  const hintId = hint ? `${htmlFor}-hint` : undefined;
  const errorId = error ? `${htmlFor}-error` : undefined;
  return (
    <div className="space-y-1.5">
      <label htmlFor={htmlFor} className="block font-bold text-text">
        {label}{required ? <span aria-hidden="true" className="text-error"> *</span> : null}
      </label>
      {hint && !error ? <p id={hintId} className="text-sm text-text-muted">{hint}</p> : null}
      {children}
      {error ? (
        <p id={errorId} role="alert" className="text-sm font-bold text-error">{error}</p>
      ) : null}
    </div>
  );
}

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> { error?: string; hint?: string }

export const Input = forwardRef<HTMLInputElement, InputProps>(({ className = '', error, id, ...props }, ref) => {
  const autoId = useId();
  const inputId = id ?? autoId;
  return (
    <input
      ref={ref}
      id={inputId}
      aria-invalid={error ? true : undefined}
      aria-describedby={error ? `${inputId}-error` : undefined}
      className={`${fieldBase} ${className}`}
      {...props}
    />
  );
});
Input.displayName = 'Input';

export interface TextareaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'className'> { error?: string; hint?: string; className?: string }

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className = '', error, id, rows = 4, ...props }, ref) => {
    const autoId = useId();
    const inputId = id ?? autoId;
    return (
      <textarea
        ref={ref}
        id={inputId}
        rows={rows}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${inputId}-error` : undefined}
        className={`${fieldBase} resize-y ${className}`}
        {...props}
      />
    );
  },
);
Textarea.displayName = 'Textarea';
