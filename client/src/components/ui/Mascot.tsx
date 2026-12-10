import type { SVGProps } from 'react';

export type MascotVariant = 'default' | 'smug' | 'ash';

const inner: Record<MascotVariant, string> = {
  default: 'M12 2c1 4-1.5 5.5-3 7C7.5 10.8 7 12.3 7 14a5 5 0 0 0 10 0c0-1.2-.5-2.2-1.2-3.2-.5.7-1 1.1-1.8 1.4.3-2.8-.6-6.9-2-10.2z',
  smug: 'M12 2c1 4-1.5 5.5-3 7C7.5 10.8 7 12.3 7 14a5 5 0 0 0 10 0c0-1.2-.5-2.2-1.2-3.2-.5.7-1 1.1-1.8 1.4.3-2.8-.6-6.9-2-10.2zM9.5 15.5c.8.8 1.6 1.2 2.5 1.2s1.7-.4 2.5-1.2',
  ash: 'M12 4c.8 3.2-1.2 4.6-2.4 5.8C8.4 11.2 8 12.4 8 13.8A4 4 0 0 0 16 13.8c0-.8-.3-1.6-.8-2.3',
};

export function Mascot({
  variant = 'default', label, decorative = true, className = '', ...props
}: { variant?: MascotVariant; label?: string; decorative?: boolean } & SVGProps<SVGSVGElement>) {
  const meaningful = !decorative && !!label;
  const color = variant === 'ash' ? 'text-text-muted' : 'text-ember';
  return (
    <svg
      viewBox="0 0 24 24"
      role={meaningful ? 'img' : undefined}
      aria-label={meaningful ? label : undefined}
      aria-hidden={meaningful ? undefined : true}
      focusable="false"
      className={`${color} ${variant === 'default' ? 'motion-safe:animate-[flicker_1.8s_ease-in-out_infinite]' : ''} ${className}`}
      {...props}
    >
      <path d={inner[variant]} fill="currentColor" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
      {variant === 'ash' ? <path d="M9 20h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /> : null}
    </svg>
  );
}
