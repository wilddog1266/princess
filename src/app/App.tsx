import { StudioCover } from '../sections/Hero/StudioCover';
import { useState } from 'react';
import { ThemeBloom } from '../components/theme/ThemeBloom';
import { ThemeToggle } from '../components/theme/ThemeToggle';
import { Navigation } from '../components/navigation/Navigation';
import { CursorEffect } from '../components/cursor/CursorEffect';
import { Preloader } from '../components/feedback/Preloader';
import { Footer } from '../components/layout/Footer';
import { useAnchorScroll } from '../hooks/useAnchorScroll';
import { About, Contacts, Hero, Portfolio, Prices, Reviews, Services } from '../sections';
import { HeroCover } from '../sections/Hero/HeroCover';
import { HeroDiptych } from '../sections/Hero/HeroDiptych';
import { Looks } from '../sections/Looks/Looks';
import { ConceptSwitcher, type Concept } from './ConceptSwitcher';

// TEMP — see ConceptSwitcher.
const readConcept = (): Concept => {
  const param = new URLSearchParams(window.location.search).get('concept');
  return param === 'cover' || param === 'diptych' || param === 'cover-looks' ? param : 'current';
};

/**
 * Page shell. Scroll reveals (M4) wrap the sections; atmosphere layers (grain,
 * vignette) and the first-paint preloader (M9) sit above the page.
 */
function App() {
  useAnchorScroll();
  const [concept, setConcept] = useState(readConcept);

  return (
    <>
      <ThemeBloom />
      <Navigation />
      <ThemeToggle />
      <CursorEffect />

      <div aria-hidden className="vignette" />
      <div aria-hidden className="grain" />
      <Preloader />

      <main>
        {concept === 'current' && (new URLSearchParams(location.search).has('concept') ? <Hero/> : <StudioCover/>)}
        {(concept === 'cover' || concept === 'cover-looks') && <HeroCover />}
        {concept === 'diptych' && <HeroDiptych />}
        {concept === 'cover-looks' && <Looks />}
        <Services />
        <Portfolio />
        <Prices />
        <Reviews />
        <About />
        <Contacts />
      </main>

      <Footer />
      {new URLSearchParams(location.search).has('concept') && <ConceptSwitcher value={concept} onChange={setConcept} />}
    </>
  );
}

export default App;
