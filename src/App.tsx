import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { IntroCurtain } from './components/IntroCurtain';
import { GrandReveal } from './components/GrandReveal';
import { AppreciationChapters } from './components/AppreciationChapters';
import { FinalLetter } from './components/FinalLetter';

const CHAPTERS = [
  { id: 'reveal', label: 'Reveal' },
  { id: 'effortless-beauty', label: 'I · Beauty' },
  { id: 'a-rare-soul', label: 'II · Soul' },
  { id: 'her-presence', label: 'III · Presence' },
  { id: 'grace-and-kindness', label: 'IV · Kindness' },
  { id: 'simply-her', label: 'V · Simply Her' },
  { id: 'finale', label: 'Letter' },
] as const;

export function App() {
  const [entered, setEntered] = useState(false);
  const [activeId, setActiveId] = useState<string>('reveal');

  // Lock page scroll while the cinematic intro curtain is open
  useEffect(() => {
    document.body.classList.toggle('scroll-locked', !entered);
    return () => document.body.classList.remove('scroll-locked');
  }, [entered]);

  // Track active section for the subtle chapter rail
  useEffect(() => {
    if (!entered) return;
    const observers: IntersectionObserver[] = [];

    for (const ch of CHAPTERS) {
      const el = document.getElementById(ch.id);
      if (!el) continue;
      const io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveId(ch.id);
        },
        { rootMargin: '-40% 0px -40% 0px', threshold: 0.05 }
      );
      io.observe(el);
      observers.push(io);
    }

    return () => observers.forEach((io) => io.disconnect());
  }, [entered]);

  const handleEnter = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setEntered(true);
  };

  const handleReplay = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setActiveId('reveal');
    setEntered(false);
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="film-grain" aria-hidden="true" />

      <AnimatePresence>{!entered && <IntroCurtain onEnter={handleEnter} />}</AnimatePresence>

      {entered && (
        <nav className="chapter-rail" aria-label="Chapter navigation">
          {CHAPTERS.map((ch) => (
            <button
              key={ch.id}
              type="button"
              className={`chapter-rail__dot${activeId === ch.id ? ' is-active' : ''}`}
              onClick={() => scrollToSection(ch.id)}
              aria-label={`Jump to ${ch.label}`}
              aria-current={activeId === ch.id ? 'true' : undefined}
            >
              <span className="chapter-rail__label">{ch.label}</span>
            </button>
          ))}
        </nav>
      )}

      <main>
        <GrandReveal ready={entered} />
        <AppreciationChapters />
        <FinalLetter onReplayIntro={handleReplay} />
      </main>
    </MotionConfig>
  );
}

export default App;

