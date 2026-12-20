import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FloatingPetalsCanvas } from './GoldenAtmosphere';

const CINEMA_EASE = [0.22, 1, 0.36, 1] as const;

interface FinalLetterProps {
  onReplayIntro: () => void;
}

export function FinalLetter({ onReplayIntro }: FinalLetterProps) {
  const [opened, setOpened] = useState(false);

  return (
    <section id="finale" className="finale" aria-label="Final Appreciation Letter">
      <FloatingPetalsCanvas count={36} />

      <div className="finale__inner">
        <motion.p
          className="eyebrow eyebrow--gold finale__eyebrow"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, ease: CINEMA_EASE }}
        >
          Final Note · For You
        </motion.p>

        <motion.h2
          className="finale__heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.15, delay: 0.1, ease: CINEMA_EASE }}
        >
          A Letter Sealed in Gratitude
        </motion.h2>

        <div className="letter-stage">
          <AnimatePresence mode="wait">
            {!opened ? (
              <motion.button
                key="sealed-envelope"
                type="button"
                className="envelope"
                onClick={() => setOpened(true)}
                aria-label="Open the appreciation letter"
                initial={{ opacity: 0, y: 28, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                exit={{
                  opacity: 0,
                  scale: 0.94,
                  rotateX: -18,
                  transition: { duration: 0.55, ease: CINEMA_EASE },
                }}
                transition={{ duration: 1.05, ease: CINEMA_EASE }}
              >
                <span className="envelope__diagonal-l" aria-hidden="true" />
                <span className="envelope__diagonal-r" aria-hidden="true" />
                <span className="envelope__flap" aria-hidden="true" />
                <span className="wax-seal" aria-hidden="true">
                  ✦
                </span>
                <span className="envelope__label">Tap to Break the Seal</span>
              </motion.button>
            ) : (
              <motion.article
                key="open-letter"
                className="letter-card"
                aria-live="polite"
                initial={{ opacity: 0, rotateX: -28, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 18, scale: 0.96, transition: { duration: 0.45 } }}
                transition={{ duration: 1.05, ease: CINEMA_EASE }}
              >
                <div className="letter-card__ornament" aria-hidden="true">
                  ✦ ✦ ✦
                </div>

                <p className="letter-card__salutation">To an Extraordinary Principal</p>

                <blockquote className="letter-card__body">
                  <motion.span
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.95, delay: 0.35, ease: CINEMA_EASE }}
                  >
                    “Some souls are gifts to the world.
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.95, delay: 0.72, ease: CINEMA_EASE }}
                  >
                    You are one of them.”
                  </motion.span>
                </blockquote>

                <motion.div
                  className="letter-card__rule"
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.9, delay: 1.0, ease: CINEMA_EASE }}
                />

                <motion.footer
                  className="letter-card__signature"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.95, delay: 1.2, ease: CINEMA_EASE }}
                >
                  With admiration,
                  <strong>Your Secret Santa.</strong>
                </motion.footer>
              </motion.article>
            )}
          </AnimatePresence>
        </div>

        <div className="finale__controls">
          {opened && (
            <button type="button" className="text-link" onClick={() => setOpened(false)}>
              Seal the Letter Again
            </button>
          )}
          <button type="button" className="text-link" onClick={onReplayIntro}>
            Replay Opening
          </button>
        </div>
      </div>

      <p className="finale__footer">The Woman Behind the Magic · Christmas 2026</p>
    </section>
  );
}

