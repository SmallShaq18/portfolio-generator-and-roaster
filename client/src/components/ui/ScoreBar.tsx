export function ScoreBar({ label, value, max = 10 }: { label: string; value: number; max?: number }) {
  const clamped = Math.max(0, Math.min(max, value));
  const pct = max > 0 ? (clamped / max) * 100 : 0;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3 mb-1">
        <span className="font-bold">{label}</span>
        <span><strong>{clamped}</strong><span aria-hidden="true">/{max}</span><span className="sr-only"> out of {max}</span></span>
      </div>
      <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={clamped}
        aria-valuetext={`${clamped} out of ${max}`}
        className="h-5 border-[3px] border-border rounded-brutal bg-surface overflow-hidden">
        <div aria-hidden="true" className="h-full bg-ember" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
