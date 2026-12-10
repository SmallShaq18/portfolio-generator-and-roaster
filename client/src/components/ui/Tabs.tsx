import { useRef, type KeyboardEvent, type ReactNode } from 'react';

export interface TabDef { id: string; label: ReactNode }

export function Tabs({
  label, tabs, activeId, onChange, children,
}: {
  label: string; tabs: TabDef[]; activeId: string; onChange: (id: string) => void; children?: ReactNode;
}) {
  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  const onKeyDown = (e: KeyboardEvent) => {
    const idx = tabs.findIndex((t) => t.id === activeId);
    let next = idx;
    if (e.key === 'ArrowRight') next = (idx + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') next = (idx - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = tabs.length - 1;
    else return;
    e.preventDefault();
    onChange(tabs[next].id);
    refs.current[next]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label={label} onKeyDown={onKeyDown} className="flex flex-wrap gap-2 border-b-[3px] border-border pb-2">
        {tabs.map((tab, i) => {
          const selected = tab.id === activeId;
          return (
            <button
              key={tab.id}
              ref={(el) => { refs.current[i] = el; }}
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={selected}
              aria-controls={`panel-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => onChange(tab.id)}
              className={`min-h-11 px-4 py-2 font-bold border-[3px] border-border rounded-brutal focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-bg ${selected ? 'bg-ember text-on-ember shadow-brutal-sm' : 'bg-surface text-text hover:bg-ember-soft hover:text-on-ember'}`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      <div role="tabpanel" id={`panel-${activeId}`} aria-labelledby={`tab-${activeId}`} tabIndex={0} className="pt-4 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ember rounded-brutal">
        {children}
      </div>
    </div>
  );
}
