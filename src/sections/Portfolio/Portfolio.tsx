import { useState } from 'react'
import { Section } from '../../components/layout/Section'
import { Container } from '../../components/layout/Container'
import { SectionHeader } from '../../components/layout/SectionHeader'
import { Reveal } from '../../components/motion/Reveal'
import { RevealGroup, RevealItem } from '../../components/motion/RevealGroup'
import { Chip } from '../../components/ui/Chip'
import { PORTFOLIO_CATEGORIES, PORTFOLIO_ITEMS, type PortfolioCategory } from '../../constants/portfolio'

// The lookbook is a 4×2 contact sheet. Keep original positions when filtering.
function tile(id: string) {
  const pos = PORTFOLIO_ITEMS.findIndex((item) => item.id === id)
  return { backgroundPosition: ((pos % 4) * 100) / 3 + '% ' + Math.floor(pos / 4) * 100 + '%' }
}
export function Portfolio() {
  const [active, setActive] = useState<PortfolioCategory>('All')
  const items =
    active === 'All' ? PORTFOLIO_ITEMS : PORTFOLIO_ITEMS.filter((item) => item.category === active)

  return (
    <Section id="portfolio" label="Portfolio">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="Portfolio"
            title="The lookbook"
            intro="Explore shades, shapes and finishes for your next appointment."
          />
        </Reveal>

        <Reveal className="mt-10 flex flex-wrap gap-3">
          {PORTFOLIO_CATEGORIES.map((category) => (
            <Chip key={category} active={category === active} onClick={() => setActive(category)}>
              {category}
            </Chip>
          ))}
        </Reveal>

        <RevealGroup key={active} stagger={0.05} className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {items.map((item) => (
            <RevealItem key={item.id}>
              <div className="group relative aspect-[4/5] overflow-hidden rounded-md border border-border">
                <div className="look" style={tile(item.id)} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-5">
                  <span className="font-display text-[1.25rem] leading-tight text-white">{item.title}</span>
                  <span className="label text-[0.6rem] text-white/70">{item.category}</span>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  )
}
