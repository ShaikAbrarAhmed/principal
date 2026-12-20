import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { GoldenDustCanvas } from './GoldenAtmosphere';

const CINEMA_EASE = [0.22, 1, 0.36, 1] as const;

interface GrandRevealProps {
  ready: boolean;
}

export function GrandReveal({ ready }: GrandRevealProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [sheenPos, setSheenPos] = useState({ x: 50, y: 38, active: false });

  // Smooth spring-driven 3D perspective tilt tied subtly to cursor position
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 120, damping: 20 });
  const springY = useSpring(rawY, { stiffness: 120, damping: 20 });
  const rotateY = useTransform(springX, [-0.5, 0.5], [-6.5, 6.5]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [5.5, -5.5]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawX.set(px - 0.5);
    rawY.set(py - 0.5);
    setSheenPos({ x: px * 100, y: py * 100, active: true });
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
    setSheenPos((prev) => ({ ...prev, active: false }));
  };

  const animState = ready ? 'visible' : 'hidden';

  return (
    <section id="reveal" className="hero" aria-label="The Woman Behind the Magic">
      <GoldenDustCanvas density={95} />

      <div className="container hero__grid">
        {/* Left: Editorial Typography */}
        <motion.div
          className="hero__copy"
          initial="hidden"
          animate={animState}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.16, delayChildren: 0.2 } },
          }}
        >
          <motion.div
            className="hero__meta"
            variants={{
              hidden: { opacity: 0, y: 14 },
              visible: { opacity: 1, y: 0, transition: { duration: 1, ease: CINEMA_EASE } },
            }}
          >
            <span className="hero__meta-line" aria-hidden="true" />
            <span className="eyebrow eyebrow--gold">A Tribute · December 2026</span>
          </motion.div>

          <motion.h1
            className="hero__title"
            variants={{
              hidden: { opacity: 0, y: 28 },
              visible: { opacity: 1, y: 0, transition: { duration: 1.25, ease: CINEMA_EASE } },
            }}
          >
            The Woman
            <em>Behind the Magic</em>
          </motion.h1>

          <motion.p
            className="hero__subtitle"
            variants={{
              hidden: { opacity: 0, y: 18 },
              visible: { opacity: 1, y: 0, transition: { duration: 1.05, ease: CINEMA_EASE } },
            }}
          >
            A Beautiful Soul, Inside and Out.
          </motion.p>

          <motion.div
            className="hero__divider"
            aria-hidden="true"
            variants={{
              hidden: { scaleX: 0, opacity: 0, originX: 0 },
              visible: { scaleX: 1, opacity: 1, transition: { duration: 1.1, ease: CINEMA_EASE } },
            }}
          />

          <motion.blockquote
            className="hero__quote"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: CINEMA_EASE } },
            }}
          >
            <span>“Not everyone who shines needs a spotlight.</span>
            <span>Some souls naturally illuminate every space they step into.</span>
            <span>And she is one of those rare souls.”</span>
          </motion.blockquote>
        </motion.div>

        {/* Right: Museum-Framed Unmodified Portrait with 3D Depth & Dynamic Light */}
        <div
          ref={stageRef}
          className="portrait-stage"
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
        >
          <div className="portrait-halo" aria-hidden="true" />
          <motion.div
            className="portrait-orbit"
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
            transition={{ duration: 1.4, delay: 0.55, ease: CINEMA_EASE }}
          />
          <motion.div
            className="portrait-orbit portrait-orbit--inner"
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
            transition={{ duration: 1.4, delay: 0.7, ease: CINEMA_EASE }}
          />

          {/* Subtle floating gold decorative sparks at independent parallax depths */}
          <motion.span
            className="floating-spark"
            aria-hidden="true"
            style={{ top: '8%', right: '4%' }}
            animate={ready ? { y: [0, -10, 0], opacity: [0.45, 0.9, 0.45] } : {}}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            ✦
          </motion.span>
          <motion.span
            className="floating-spark"
            aria-hidden="true"
            style={{ bottom: '16%', left: '2%', fontSize: '0.68rem' }}
            animate={ready ? { y: [0, 9, 0], opacity: [0.35, 0.78, 0.35] } : {}}
            transition={{ duration: 6.8, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
          >
            ✦
          </motion.span>

          <motion.div
            className="portrait-card"
            style={{ rotateX, rotateY }}
            initial={{ opacity: 0, y: 36, scale: 0.96 }}
            animate={ready ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 36, scale: 0.96 }}
            transition={{ duration: 1.4, delay: 0.35, ease: CINEMA_EASE }}
          >
            <motion.div
              className="portrait-card__inner"
              initial={{ clipPath: 'inset(100% 0% 0% 0% round 999px 999px 4px 4px)' }}
              animate={
                ready
                  ? { clipPath: 'inset(0% 0% 0% 0% round 999px 999px 4px 4px)' }
                  : { clipPath: 'inset(100% 0% 0% 0% round 999px 999px 4px 4px)' }
              }
              transition={{ duration: 1.55, delay: 0.45, ease: CINEMA_EASE }}
            >
              <motion.img
                src="/images/hero-portrait.jpg"
                alt="Portrait of our college principal"
                className="portrait-card__img"
                initial={{ scale: 1.08 }}
                animate={ready ? { scale: 1 } : { scale: 1.08 }}
                transition={{ duration: 2.1, delay: 0.45, ease: CINEMA_EASE }}
              />
              <div className="portrait-card__vignette" aria-hidden="true" />
              <div
                className="portrait-card__sheen"
                aria-hidden="true"
                style={{
                  opacity: sheenPos.active ? 0.65 : 0.25,
                  background: `radial-gradient(circle at ${sheenPos.x}% ${sheenPos.y}%, rgba(255, 238, 198, 0.55) 0%, transparent 56%)`,
                }}
              />
            </motion.div>

            <span className="portrait-caption">Grace · Poise · Quiet Radiance</span>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#effortless-beauty"
        className="scroll-cue"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 1.2, delay: 1.6 }}
        aria-label="Scroll to appreciation chapters"
      >
        <span>Scroll</span>
        <motion.span
          className="scroll-cue__line"
          animate={{ scaleY: [0.65, 1, 0.65], originY: 0 }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.a>
    </section>
  );
}

