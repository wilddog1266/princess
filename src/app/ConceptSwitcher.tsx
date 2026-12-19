import { cn } from '../lib/utils';

// TEMP — side-by-side comparison of hero concepts via ?concept=. Removed,
// together with the unchosen concepts, once one is picked.
export type Concept = 'current' | 'cover' | 'diptych' | 'cover-looks';

const CONCEPTS: { id: Concept; label: string }[] = [
  { id: 'current', label: 'Сейчас' },
  { id: 'cover', label: 'A · Обложка' },
  { id: 'diptych', label: 'C · Диптих' },
  { id: 'cover-looks', label: 'A + C' },
];

export function ConceptSwitcher({
  value,
  onChange,
}: {
  value: Concept;
  onChange: (next: Concept) => void;
}) {
  const choose = (next: Concept) => {
    const url = new URL(window.location.href);
    url.searchParams.set('concept', next);
    url.hash = '';
    window.history.replaceState(null, '', url);
    window.scrollTo(0, 0);
    onChange(next);
  };

  return (
    <div
      role="group"
      aria-label="Hero concept"
      className="fixed bottom-5 left-1/2 z-[70] flex max-w-[calc(100vw-2rem)] -translate-x-1/2 gap-1 overflow-x-auto rounded-pill border border-border-strong bg-bg-elev/85 p-1 shadow-[var(--shadow-lg)] backdrop-blur-md [scrollbar-width:none]"
    >
      {CONCEPTS.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={option.id === value}
          onClick={() => choose(option.id)}
          className={cn(
            'shrink-0 rounded-pill px-3.5 py-2 text-caption font-medium whitespace-nowrap transition-colors duration-200',
            option.id === value ? 'bg-accent text-accent-contrast' : 'text-text-muted hover:text-text',
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
