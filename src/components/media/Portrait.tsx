import { cn } from '../../lib/utils';

const FRAMES = {
  top: { avif: '/portraits/top.avif', webp: '/portraits/top.webp' },
  back: { avif: '/portraits/back.avif', webp: '/portraits/back.webp' },
} as const;

interface PortraitProps {
  /** `top`: hair up, glasses. `back`: hair down, bare face. Both are cut-outs on transparency. */
  frame: keyof typeof FRAMES;
  alt: string;
  /** Above-the-fold image: fetched eagerly at high priority. */
  priority?: boolean;
  className?: string;
}

/** One of the studio's two cut-out portraits, served as AVIF with a WebP fallback. */
export function Portrait({ frame, alt, priority = false, className }: PortraitProps) {
  const src = FRAMES[frame];
  return (
    <picture className="contents">
      <source srcSet={src.avif} type="image/avif" />
      <img
        src={src.webp}
        alt={alt}
        width={1536}
        height={1024}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        className={cn('block', className)}
      />
    </picture>
  );
}
