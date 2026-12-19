import { useEffect, useState } from 'react'
import { SITE } from '../../constants/site'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

const looks = [
  { image: 'top', title: 'The soft updo' },
  { image: 'back', title: 'Loose copper waves' },
]
export function StudioCover() {
  const [index, setIndex] = useState(0)
  const reduced = usePrefersReducedMotion()
  const [paused, pause] = useState(false)
  const playing = !paused && !reduced
  useEffect(() => {
    if (!playing) return
    const id = window.setTimeout(() => setIndex((index + 1) % looks.length), 6000)
    return () => clearTimeout(id)
  }, [index, playing])
  return (
    <section id="home" className="ostro" aria-label="Princess beauty studio">
      <div className="slides" aria-hidden>
        {looks.map((look, i) => (
          <div key={look.image} className={i === index ? 'slide on' : 'slide'}>
            <img alt="" src={'/portraits/' + look.image + '.webp'} />
          </div>
        ))}
      </div>
      <div className="hero-top">
        <span>{SITE.tagline}</span>
        <nav>
          <a href="#services">Services</a>
          <a href="#portfolio">Lookbook</a>
          <a href="#prices">Prices</a>
          <a href="#about">About</a>
        </nav>
        <span className="time">New York, NY</span>
      </div>
      <div className="hero-mid">
        <p className="it">
          Beauty,
          <br />
          unhurried.
        </p>
        <a href="#contacts">
          Book appointment <span aria-hidden>↗</span>
        </a>
      </div>
      <div className="hero-card">
        <div className="bar">
          <i key={index} style={{ animationPlayState: playing ? 'running' : 'paused' }} />
        </div>
        <div className="row">
          <span>Signature looks</span>
          <span>0{index + 1} / 02</span>
        </div>
        <h3>
          <span key={index}>{looks[index]!.title}</span>
        </h3>
        <div className="choices">
          {looks.map((look, i) => (
            <button
              key={i}
              aria-pressed={index === i}
              aria-label={look.title}
              onClick={() => {
                setIndex(i)
                pause(true)
              }}
            >
              0{i + 1}
            </button>
          ))}
          {!reduced && <button onClick={() => pause(!paused)}>{paused ? 'Play' : 'Pause'}</button>}
        </div>
      </div>
      <h1 className="wordmark" aria-label={SITE.name}>
        {[...SITE.name].map((letter, i) => (
          <span key={i} style={{ animationDelay: i * 0.06 + 's' }}>
            {letter}
          </span>
        ))}
      </h1>
    </section>
  )
}
