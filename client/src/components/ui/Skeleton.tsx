export function Skeleton({ label = 'Loading' }: { label?: string }) {
  return (
    <div role="status" aria-label={label} className="space-y-3">
      <span className="sr-only">{label}</span>
      <div aria-hidden="true" className="h-8 w-2/3 bg-border/30 rounded-brutal motion-safe:animate-pulse" />
      <div aria-hidden="true" className="h-4 w-full bg-border/30 rounded-brutal motion-safe:animate-pulse" />
      <div aria-hidden="true" className="h-4 w-5/6 bg-border/30 rounded-brutal motion-safe:animate-pulse" />
      <div aria-hidden="true" className="h-40 w-full bg-border/30 rounded-brutal motion-safe:animate-pulse" />
    </div>
  );
}
