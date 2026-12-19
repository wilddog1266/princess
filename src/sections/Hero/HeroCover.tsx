import { useEffect, useRef } from 'react';
import { Button } from '../../components/ui/Button';
import { Portrait } from '../../components/media/Portrait';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { SITE } from '../../constants/site';
import { clamp } from '../../lib/utils';

const COVER_LINES = [
  { kicker: 'Lash artistry', line: 'Hand-mapped, weightless, unmistakably there', href: '#services' },
  { kicker: 'The brow edit', line: 'Architectural shape, soft finish', href: '#services' },
  { kicker: 'Skin rituals', line: 'Sixty minutes, lit from within', href: '#prices' },
] as const;

const FEATURED_IN = ['Vogue', 'Harper’s Bazaar', 'Elle', 'Allure'] as const;

/**
 * Concept A — "magazine cover". The cut-out muse stands in front of an
 * oversized masthead, so her head breaks the wordmark the way a cover model
 * does. Copy is arranged as cover lines. On scroll the masthead drifts slower
 * than the figure, separating the two planes.
 */
export function HeroCover() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const section = sectionRef.current;
    if (!section) return;
    const update = () => {
      const progress = clamp(window.scrollY / section.offsetHeight, 0, 1);
      section.style.setProperty('--hero-progress', progress.toFixed(4));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [prefersReducedMotion]);

  return (
    <section ref={sectionRef} id="home" aria-label="Home" className="cover relative isolate flex flex-col overflow-hidden pt-28 lg:block lg:pt-0">
      <p className="cover-in label absolute top-9 left-[5.5rem] z-20 hidden md:block">
        {SITE.tagline} — Madison Park, New York
      </p>

      <div aria-hidden className="cover-masthead z-0">
        <span className="cover-in block font-display text-text select-none">{SITE.name}</span>
      </div>

      <div className="cover-figure z-10 max-lg:overflow-hidden">
        <div className="hero-enter size-full">
          <Portrait
            frame="top"
            priority
            alt="Portrait of a Princess studio muse"
            className="size-full object-contain [filter:var(--portrait-filter)]"
          />
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-b from-transparent to-bg lg:hidden"
        />
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[15] hidden h-[38%] bg-gradient-to-b from-transparent via-bg/70 to-bg lg:block xl:h-[22%] xl:via-transparent"
      />

      {/* Cover lines, left — wide screens only */}
      <div className="absolute top-[46%] left-[max(2.5rem,calc((100vw-var(--content-max))/2+2.5rem))] z-20 hidden w-[17rem] flex-col gap-7 xl:flex">
        {COVER_LINES.map((item, index) => (
          <a
            key={item.kicker}
            href={item.href}
            className="cover-in group flex flex-col gap-1"
            style={{ animationDelay: `${0.25 + index * 0.08}s` }}
          >
            <span className="label text-accent-strong">{item.kicker}</span>
            <span className="font-display text-[1.35rem] leading-snug text-text transition-colors duration-300 group-hover:text-accent">
              {item.line}
            </span>
          </a>
        ))}
        <p className="cover-in label mt-4 text-[0.65rem]" style={{ animationDelay: '0.5s' }}>
          As featured in — {FEATURED_IN.join(' · ')}
        </p>
      </div>

      {/* Headline block: bottom-left on small screens, right column on wide */}
      <div className="relative z-20 -mt-24 flex max-w-md flex-col items-start gap-5 px-6 pb-20 md:px-10 lg:absolute lg:inset-x-10 lg:bottom-10 lg:mt-0 lg:px-0 lg:pb-0 xl:inset-x-auto xl:right-[max(2.5rem,calc((100vw-var(--content-max))/2+2.5rem))] xl:bottom-[14%] xl:w-[21rem]">
        <h1 className="cover-in font-display text-[clamp(2.5rem,5vw,4.25rem)] leading-[0.95] text-text" style={{ animationDelay: '0.3s' }}>
          Beauty,
          <br />
          <em className="font-normal">unhurried.</em>
        </h1>
        <p className="cover-in max-w-sm text-text-muted" style={{ animationDelay: '0.4s' }}>
          {SITE.intro}
        </p>
        <div className="cover-in" style={{ animationDelay: '0.5s' }}>
          <Button variant="primary" href="#contacts">
            Book a visit
          </Button>
        </div>
      </div>
    </section>
  );
}
