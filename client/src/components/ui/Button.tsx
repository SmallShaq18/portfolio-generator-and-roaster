import { forwardRef, type ButtonHTMLAttributes } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-2 font-bold border-[3px] border-border rounded-brutal shadow-brutal select-none ' +
  'transition-[transform,box-shadow] duration-75 motion-reduce:transition-none ' +
  'focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-bg ' +
  'disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none disabled:translate-x-0 disabled:translate-y-0 ' +
  'enabled:active:translate-x-[3px] enabled:active:translate-y-[3px] enabled:active:shadow-brutal-sm';

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-ember text-on-ember hover:bg-ember-soft',
  secondary: 'bg-surface text-text hover:bg-ember-soft hover:text-on-ember',
  ghost: 'border-transparent bg-transparent text-text shadow-none hover:underline enabled:active:translate-x-0 enabled:active:translate-y-0 enabled:active:shadow-none',
  danger: 'bg-error text-white hover:bg-error-accent',
};

const sizes: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-sm min-h-9',
  md: 'px-5 py-2.5 text-base min-h-11',
  lg: 'px-8 py-3 text-lg min-h-12',
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', className = '', type = 'button', ...props }, ref) => (
    <button ref={ref} type={type} className={`${base} ${variants[variant]} ${sizes[size]} ${className}`} {...props} />
  ),
);
Button.displayName = 'Button';
