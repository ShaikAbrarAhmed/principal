import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform, type MotionValue } from 'framer-motion';

const CINEMA_EASE = [0.22, 1, 0.36, 1] as const;
const VIEWPORT = { once: true, amount: 0.15 } as const;

interface IlluminatedWordProps {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

/** Word-by-word scroll illumination for Chapter II ("A Rare Soul"). */
function IlluminatedWord({ word, index, total, progress }: IlluminatedWordProps) {
  const start = (index / total) * 0.72;
  const end = Math.min(1, start + 0.22);
  const opacity = useTransform(progress, [start, end], [0.22, 1]);
  return (
    <motion.span className="ch-soul__word" style={{ opacity }}>
      {word}
    </motion.span>
  );
}

const RARE_SOUL_QUOTE =
  '“Beautiful beyond appearances, graceful beyond words, and genuinely special in ways that are impossible to describe.”'.split(
    ' '
  );

export function AppreciationChapters() {
  // Scroll-linked parallax for Chapter I image frame
  const beautyRef = useRef<HTMLElement>(null);
  const { scrollYProgress: beautyScroll } = useScroll({
    target: beautyRef,
    offset: ['start end', 'end start'],
  });
  const beautyImgY = useTransform(beautyScroll, [0, 1], ['-5%', '5%']);

  // Scroll-linked word illumination for Chapter II
  const soulRef = useRef<HTMLElement>(null);
  const { scrollYProgress: soulScroll } = useScroll({
    target: soulRef,
    offset: ['start 82%', 'center 42%'],
  });

  // Scroll-linked parallax & reliable unclipped in-view check for Chapter III arched frame
  const presenceRef = useRef<HTMLElement>(null);
  const presenceInView = useInView(presenceRef, { once: true, amount: 0.15 });
  const { scrollYProgress: presenceScroll } = useScroll({
    target: presenceRef,
    offset: ['start end', 'end start'],
  });
  const presenceY = useTransform(presenceScroll, [0, 1], [34, -34]);

  return (
    <>
      {/* 01 — EFFORTLESS BEAUTY (Warm Ivory Editorial Spread) */}
      <section id="effortless-beauty" ref={beautyRef} className="chapter ch-beauty">
        <div className="container ch-beauty__grid">
          <motion.div
            className="ch-beauty__media"
            initial={{ opacity: 0, x: -36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 1.15, ease: CINEMA_EASE }}
          >
            <div className="ch-beauty__backdrop" aria-hidden="true" />
            <div className="ch-beauty__frame">
              <motion.img
                src="/images/effortless-beauty.jpg"
                alt="Warm candid evening portrait"
                style={{ y: beautyImgY, scale: 1.12 }}
              />
            </div>
            <div className="ch-beauty__badge" aria-hidden="true">
              I
            </div>
          </motion.div>

          <motion.div
            className="ch-beauty__copy"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 1.1, delay: 0.12, ease: CINEMA_EASE }}
          >
            <div className="chapter-header">
              <span className="chapter-numeral eyebrow--wine">01</span>
              <span className="chapter-header__rule" aria-hidden="true" />
              <span className="eyebrow eyebrow--wine">Chapter One</span>
            </div>

            <h2 className="chapter-title">
              Effortless
              <br />
              Beauty
            </h2>

            <div className="chapter-rule" aria-hidden="true" />

            <p className="chapter-quote">
              “An effortless beauty, a graceful soul, and an elegance that never asks for
              attention. Some people simply carry sunshine wherever they go.”
            </p>

            <p className="ch-beauty__note">Unforced · Luminous · Timeless</p>
          </motion.div>
        </div>
      </section>

      {/* 02 — A RARE SOUL (Champagne Parchment Typographic Centerpiece) */}
      <section id="a-rare-soul" ref={soulRef} className="chapter ch-soul">
        <div className="ch-soul__watermark" aria-hidden="true">
          II
        </div>

        <div className="container">
          <div className="ch-soul__inner">
            <span className="ch-soul__corner ch-soul__corner--tl" aria-hidden="true" />
            <span className="ch-soul__corner ch-soul__corner--tr" aria-hidden="true" />
            <span className="ch-soul__corner ch-soul__corner--bl" aria-hidden="true" />
            <span className="ch-soul__corner ch-soul__corner--br" aria-hidden="true" />

            <motion.div
              className="chapter-header"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.9, ease: CINEMA_EASE }}
            >
              <span className="chapter-numeral eyebrow--wine">02</span>
              <span
                className="chapter-header__rule"
                style={{ background: 'var(--antique-gold)' }}
                aria-hidden="true"
              />
              <span className="eyebrow eyebrow--wine">Chapter Two</span>
            </motion.div>

            <motion.h2
              className="chapter-title"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 1.05, delay: 0.1, ease: CINEMA_EASE }}
            >
              A Rare Soul
            </motion.h2>

            <p className="ch-soul__words">
              {RARE_SOUL_QUOTE.map((word, idx) => (
                <IlluminatedWord
                  key={`${word}-${idx}`}
                  word={word}
                  index={idx}
                  total={RARE_SOUL_QUOTE.length}
                  progress={soulScroll}
                />
              ))}
            </p>

            <div className="ch-soul__signature-dots" aria-hidden="true">
              <span>✦</span>
              <span>One of a Kind</span>
              <span>✦</span>
            </div>
          </div>
        </div>
      </section>

      {/* 03 — HER PRESENCE (Deep Velvet Burgundy Arched Diptych) */}
      <section id="her-presence" ref={presenceRef} className="chapter ch-presence">
        <div className="container ch-presence__grid">
          <motion.div
            className="ch-presence__copy"
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 1.15, ease: CINEMA_EASE }}
          >
            <div className="chapter-header">
              <span className="chapter-numeral eyebrow--gold">03</span>
              <span className="chapter-header__rule" aria-hidden="true" />
              <span className="eyebrow eyebrow--gold">Chapter Three</span>
            </div>

            <h2 className="chapter-title">
              Her
              <br />
              Presence
            </h2>

            <div className="chapter-rule" aria-hidden="true" />

            <p className="chapter-quote">
              She doesn’t just enter a room; she brings warmth, light and a little magic along with
              her.
            </p>
          </motion.div>

          <div className="ch-presence__media">
            <motion.div className="ch-presence__arch-wrap" style={{ y: presenceY }}>
              <div className="ch-presence__arch-outline" aria-hidden="true" />
              <motion.div
                className="ch-presence__arch"
                initial={{ opacity: 0, y: 28, scale: 0.96 }}
                animate={
                  presenceInView
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0, y: 28, scale: 0.96 }
                }
                transition={{ duration: 1.15, ease: CINEMA_EASE }}
              >
                <img
                  src="/images/her-presence.jpg"
                  alt="Standing gracefully by the waterfront"
                />
              </motion.div>
              <p className="ch-presence__location">Warmth · Poise · Magnetism</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 04 — GRACE & KINDNESS (Soft Alabaster Archival Gallery Print) */}
      <section id="grace-and-kindness" className="chapter ch-grace">
        <div className="container ch-grace__grid">
          <motion.div
            className="ch-grace__print-wrap"
            initial={{ opacity: 0, y: 38, rotate: -3 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 1.2, ease: CINEMA_EASE }}
          >
            {/* Minimal fine-line gold botanical sprig */}
            <svg
              className="ch-grace__sprig"
              viewBox="0 0 120 120"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.9"
              aria-hidden="true"
            >
              <path d="M18 106 C38 72, 62 42, 102 18" />
              <path d="M36 78 C24 72, 18 60, 26 52 C34 58, 38 66, 36 78 Z" />
              <path d="M56 54 C52 40, 58 28, 70 28 C68 40, 64 48, 56 54 Z" />
              <path d="M62 56 C76 54, 88 60, 88 72 C76 70, 68 64, 62 56 Z" />
            </svg>

            <figure className="ch-grace__mat">
              <div className="ch-grace__photo">
                <img
                  src="/images/grace-kindness.jpg"
                  alt="Smiling warmly while holding her fluffy white dog"
                />
              </div>
              <figcaption className="ch-grace__mat-caption">
                A gentle heart &amp; an unforgettable smile
              </figcaption>
            </figure>
          </motion.div>

          <motion.div
            className="ch-grace__copy"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 1.1, delay: 0.14, ease: CINEMA_EASE }}
          >
            <div className="chapter-header">
              <span className="chapter-numeral eyebrow--wine">04</span>
              <span className="chapter-header__rule" aria-hidden="true" />
              <span className="eyebrow eyebrow--wine">Chapter Four</span>
            </div>

            <h2 className="chapter-title">
              Grace &amp;
              <br />
              Kindness
            </h2>

            <div className="chapter-rule" aria-hidden="true" />

            <p className="chapter-quote">
              “Elegance in her presence, kindness in her heart, and a smile that makes everything
              around her brighter.”
            </p>
          </motion.div>
        </div>
      </section>

      {/* 05 — SIMPLY HER (Obsidian Burgundy Spotlight) */}
      <section id="simply-her" className="chapter ch-simply">
        <div className="container ch-simply__layout">
          <motion.div
            className="chapter-header"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 1, ease: CINEMA_EASE }}
          >
            <span className="chapter-numeral eyebrow--gold">05</span>
            <span className="chapter-header__rule" aria-hidden="true" />
            <span className="eyebrow eyebrow--gold">Chapter Five</span>
          </motion.div>

          <motion.h2
            className="chapter-title"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 1.15, delay: 0.08, ease: CINEMA_EASE }}
          >
            Simply Her
          </motion.h2>

          <motion.div
            className="ch-simply__frame-outer"
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 1.35, ease: CINEMA_EASE }}
          >
            <div className="ch-simply__photo">
              <img
                src="/images/simply-her.jpg"
                alt="Fearless and unforgettable candid moment"
              />
            </div>
          </motion.div>

          <motion.p
            className="chapter-quote"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 1.1, delay: 0.15, ease: CINEMA_EASE }}
          >
            “Some women are beautiful, some are graceful, and some are simply unforgettable. She
            happens to be all three.”
          </motion.p>

          <motion.div
            className="ch-simply__triad"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={VIEWPORT}
            transition={{ duration: 1.1, delay: 0.35 }}
          >
            <span>Beautiful</span>
            <span className="ch-simply__triad-dot" aria-hidden="true" />
            <span>Graceful</span>
            <span className="ch-simply__triad-dot" aria-hidden="true" />
            <span>Unforgettable</span>
          </motion.div>
        </div>
      </section>
    </>
  );
}

