import { motion, AnimatePresence } from 'framer-motion'
import { useCountdown } from '../hooks/useCountdown'
import { fadeUp, stagger, scaleIn, blurIn } from '../animations'
import { OrnamentDivider } from './Ornament'

const WEDDING_DATE = '2026-09-07T06:00:00'

export default function CountdownSlide() {
  const { days = 0, hours = 0, minutes = 0, seconds = 0 } =
    useCountdown(WEDDING_DATE)

  const units = [
    { label: 'Days', value: days },
    { label: 'Hours', value: hours },
    { label: 'Mins', value: minutes },
    { label: 'Secs', value: seconds },
  ]

  return (
    <section className="slide slide--full">
      <img
        src="/couple2.jpeg"
        alt=""
        className="ken-burns"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center 20%',
        }}
      />

      <div
        className="slide__wash"
        style={{
          background: `
            linear-gradient(180deg,
              rgba(20, 10, 4, 0.82) 0%,
              rgba(42, 20, 8, 0.42) 40%,
              rgba(58, 28, 10, 0.28) 62%,
              rgba(20, 10, 4, 0.78) 100%
            ),
            radial-gradient(ellipse at 50% 0%, rgba(201,148,42,0.32) 0%, transparent 50%)
          `,
        }}
      />

      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse at center, transparent 38%, rgba(15,8,2,0.5) 100%)',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.35 }}
        style={{
          position: 'relative',
          zIndex: 2,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '48px 22px 40px',
        }}
      >
        <motion.div variants={blurIn} style={{ textAlign: 'center' }}>
          <motion.p
            variants={fadeUp}
            className="label"
            style={{ color: '#f0d080', marginBottom: 16 }}
          >
            Counting down to forever
          </motion.p>

          <motion.div variants={scaleIn} style={{ marginBottom: 18 }}>
            <OrnamentDivider light />
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="display"
            style={{
              fontSize: 'clamp(1.85rem, 7.5vw, 2.45rem)',
              color: '#fdf8f0',
              marginBottom: 10,
              fontWeight: 600,
            }}
          >
            07 September 2026
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="script gold-shimmer"
            style={{
              fontSize: 'clamp(1.45rem, 5.5vw, 1.9rem)',
              marginBottom: 32,
            }}
          >
            Bharath & Gayathri
          </motion.p>

          <motion.div
            variants={stagger}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: 10,
            }}
          >
            {units.map(({ label, value }) => {
              const display = String(Math.max(0, value ?? 0)).padStart(2, '0')
              return (
                <motion.div
                  key={label}
                  variants={scaleIn}
                  style={{
                    background:
                      'linear-gradient(165deg, rgba(201,148,42,0.2) 0%, rgba(253,248,240,0.06) 100%)',
                    border: '1px solid rgba(240,208,128,0.38)',
                    borderRadius: 14,
                    padding: '16px 4px 14px',
                    boxShadow:
                      'inset 0 1px 0 rgba(255,255,255,0.1), 0 8px 20px rgba(0,0,0,0.18)',
                    backdropFilter: 'blur(8px)',
                    WebkitBackdropFilter: 'blur(8px)',
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'Cormorant Garamond, serif',
                      fontWeight: 700,
                      fontSize: 'clamp(1.6rem, 6.5vw, 2.1rem)',
                      color: '#ffe8a0',
                      lineHeight: 1,
                      textShadow: '0 2px 14px rgba(201,148,42,0.4)',
                      overflow: 'hidden',
                      height: '1.15em',
                    }}
                  >
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={display}
                        initial={{ y: 14, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -14, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        style={{ display: 'block' }}
                      >
                        {display}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                  <div
                    style={{
                      marginTop: 10,
                      fontFamily: 'EB Garamond, serif',
                      fontSize: 10,
                      letterSpacing: '0.18em',
                      color: 'rgba(253,248,240,0.72)',
                      textTransform: 'uppercase',
                    }}
                  >
                    {label}
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </motion.div>

        <motion.div variants={fadeUp} style={{ textAlign: 'center' }}>
          <OrnamentDivider light />
          <p
            style={{
              marginTop: 18,
              fontFamily: 'EB Garamond, serif',
              fontStyle: 'italic',
              fontSize: 16,
              color: 'rgba(253,248,240,0.88)',
              letterSpacing: '0.04em',
            }}
          >
            Until we say “I do”
          </p>
        </motion.div>
      </motion.div>
    </section>
  )
}
