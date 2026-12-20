import { motion } from 'framer-motion';
import { GoldenDustCanvas } from './GoldenAtmosphere';

const CINEMA_EASE = [0.22, 1, 0.36, 1] as const;

interface IntroCurtainProps {
  onEnter: () => void;
}

export function IntroCurtain({ onEnter }: IntroCurtainProps) {
  return (
    <motion.section
      className="intro-curtain"
      aria-label="Opening Tribute"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.04,
        transition: { duration: 1.1, ease: CINEMA_EASE },
      }}
    >
      <GoldenDustCanvas density={160} />
      <div className="intro-curtain__frame" aria-hidden="true" />

      <div className="intro-content">
        <motion.div
          className="intro-monogram"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 0.9, y: 0 }}
          transition={{ duration: 1.2, delay: 0.25, ease: CINEMA_EASE }}
          aria-hidden="true"
        >
          <span />
          ✦
          <span />
        </motion.div>

        <motion.p
          className="eyebrow eyebrow--gold"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.55, ease: CINEMA_EASE }}
        >
          A Secret Santa Edition · Crafted in Quiet Admiration
        </motion.p>

        <h2 className="intro-quote">
          <motion.span
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.3, delay: 0.95, ease: CINEMA_EASE }}
          >
            “Some people enter a room like a headline.
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.3, delay: 1.45, ease: CINEMA_EASE }}
          >
            The rarest ones enter like warm light.”
          </motion.span>
        </h2>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 2.05, ease: CINEMA_EASE }}
        >
          <button type="button" className="btn-gold" onClick={onEnter}>
            <span>Discover Her Story</span>
            <span className="btn-gold__arrow" aria-hidden="true">
              →
            </span>
          </button>
        </motion.div>

        <motion.p
          className="intro-footnote"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 2.55 }}
        >
          The Woman Behind the Magic
        </motion.p>
      </div>
    </motion.section>
  );
}

