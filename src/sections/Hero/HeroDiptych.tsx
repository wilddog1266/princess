import { Container } from '../../components/layout/Container';
import { Button } from '../../components/ui/Button';
import { LooksDiptych } from '../Looks/LooksDiptych';
import { SITE } from '../../constants/site';

/** Concept C as the hero: headline on the left, the day / evening diptych on the right. */
export function HeroDiptych() {
  return (
    <section id="home" aria-label="Home" className="relative flex min-h-dvh items-center">
      <Container className="grid items-center gap-14 pt-28 pb-16 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <div className="hero-rise flex flex-col items-start gap-7">
          <p className="label">{SITE.tagline}</p>
          <h1 className="font-display text-text">
            Beauty,
            <br />
            <em className="font-normal">unhurried.</em>
          </h1>
          <p className="max-w-md text-text-muted">{SITE.intro}</p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Button variant="primary" href="#contacts">
              Book a visit
            </Button>
            <Button variant="secondary" href="#services">
              View services
            </Button>
          </div>
        </div>

        <div className="hero-enter">
          <LooksDiptych priority className="mx-auto max-w-xl" />
        </div>
      </Container>
    </section>
  );
}
