import { Portrait } from '../../components/media/Portrait';
import { cn } from '../../lib/utils';

const LOOKS = [
  {
    frame: 'top',
    no: '01',
    title: 'Day',
    note: 'Swept up, polished, glasses on',
    tone: 'look-day',
    alt: 'The muse styled for day: hair swept up, wearing glasses',
  },
  {
    frame: 'back',
    no: '02',
    title: 'Evening',
    note: 'Undone waves, bare and luminous',
    tone: 'look-evening',
    alt: 'The muse styled for evening: loose waves, bare face',
  },
] as const;

interface LooksDiptychProps {
  /** Above-the-fold use (hero): load both frames eagerly. */
  priority?: boolean;
  className?: string;
}

/**
 * Concept C — the two portraits shown as a diptych: the same guest styled
 * for day and for evening, each on its own backdrop. The second frame is
 * offset down so the pair reads as an editorial spread, not a grid.
 */
export function LooksDiptych({ priority = false, className }: LooksDiptychProps) {
  return (
    <div className={cn('grid grid-cols-2 gap-4 sm:gap-6', className)}>
      {LOOKS.map((look, index) => (
        <figure key={look.no} className={cn('group flex flex-col gap-4', index === 1 && 'mt-[18%]')}>
          <div
            className={cn(
              'relative aspect-[4/5] overflow-hidden rounded-[var(--radius-xl)] border border-border',
              look.tone,
            )}
          >
            <Portrait
              frame={look.frame}
              priority={priority}
              alt={look.alt}
              className="absolute inset-0 size-full origin-[50%_10%] scale-[1.16] object-cover object-[51%_0%] transition-transform duration-[1200ms] ease-[var(--ease-entrance)] group-hover:scale-[1.21]"
            />
          </div>
          <figcaption className="flex flex-col gap-1">
            <span className="label text-[0.65rem]">Nº {look.no}</span>
            <span className="font-display text-[1.5rem] leading-none text-text">{look.title}</span>
            <span className="text-caption text-text-muted">{look.note}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
