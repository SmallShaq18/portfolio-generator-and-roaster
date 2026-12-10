import type { ReactNode } from 'react';

export interface RadioOption { value: string; label: ReactNode }

export function RadioGroup({
  legend, name, options, value, onChange, hint,
}: {
  legend: string; name: string; options: RadioOption[]; value: string;
  onChange: (value: string) => void; hint?: string;
}) {
  const hintId = hint ? `${name}-hint` : undefined;
  return (
    <fieldset>
      <legend className="font-bold text-text mb-2">{legend}</legend>
      {hint ? <p id={hintId} className="text-sm text-text-muted mb-2">{hint}</p> : null}
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={legend} aria-describedby={hintId}>
        {options.map((opt) => {
          const checked = value === opt.value;
          const inputId = `${name}-${opt.value}`;
          return (
            <span key={opt.value} className="inline-flex">
              <input
                id={inputId}
                type="radio"
                name={name}
                value={opt.value}
                checked={checked}
                onChange={() => onChange(opt.value)}
                className="peer sr-only"
              />
              <label
                htmlFor={inputId}
                className={
                  'inline-flex items-center min-h-11 px-4 py-2 border-[3px] border-border rounded-brutal font-bold cursor-pointer select-none ' +
                  'peer-focus-visible:ring-[3px] peer-focus-visible:ring-ember peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-bg ' +
                  (checked ? 'bg-ember text-on-ember shadow-brutal-sm' : 'bg-surface text-text hover:bg-ember-soft hover:text-on-ember')
                }
              >
                {opt.label}
              </label>
            </span>
          );
        })}
      </div>
    </fieldset>
  );
}
