import { Section } from '../../components/layout/Section';
import { Container } from '../../components/layout/Container';
import { SectionHeader } from '../../components/layout/SectionHeader';
import { Reveal } from '../../components/motion/Reveal';
import { LooksDiptych } from './LooksDiptych';

/** Concept C as a section: the day / evening diptych right after the hero. */
export function Looks() {
  return (
    <Section id="looks" label="Looks">
      <Container className="grid items-end gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal>
          <SectionHeader
            eyebrow="The looks"
            title="Two looks, one guest"
            intro="The same muse, styled for daylight and for evening. Every appointment starts from who you are — then we decide how far to take it."
          />
        </Reveal>
        <Reveal delay={0.1}>
          <LooksDiptych />
        </Reveal>
      </Container>
    </Section>
  );
}
