import { motion } from 'framer-motion'
import { fadeUp, stagger, scaleIn, blurIn } from '../animations'
import { CornerFlourish, OrnamentDivider, SlideFrame } from './Ornament'

export default function FinalSlide() {
  return (
    <section
      className="slide slide--full"
      style={{
        background: `
          radial-gradient(ellipse at 50% 12%, rgba(255,232,160,0.42) 0%, transparent 48%),
          radial-gradient(ellipse at 50% 88%, rgba(201,148,42,0.2) 0%, transparent 50%),
          radial-gradient(circle at 50% 45%, rgba(240,208,128,0.16) 0%, transparent 55%),
          linear-gradient(165deg, #fdf8f0 0%, #f7efdf 35%, #f0e4cc 70%, #ebe0c8 100%)
        `,
      }}
    >
      <div
        className="slide__wash"
        style={{
          background: `
            linear-gradient(
              125deg,
              rgba(139,98,16,0.05) 0%,
              rgba(201,148,42,0.08) 35%,
              rgba(255,232,160,0.12) 55%,
              rgba(201,148,42,0.06) 75%,
              rgba(139,98,16,0.04) 100%
            )
          `,
        }}
      />

      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.35, 0.65, 0.35], scale: [1, 1.08, 1] }}
        transition={{ repeat: Infinity, duration: 5.5, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          width: '70%',
          height: '40%',
          left: '15%',
          top: '28%',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(201,148,42,0.22) 0%, transparent 70%)',
          filter: 'blur(28px)',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      <div className="slide__grain" />
      <CornerFlourish position="top-left" />
      <CornerFlourish position="top-right" />
      <CornerFlourish position="bottom-left" />
      <CornerFlourish position="bottom-right" />
      <SlideFrame />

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
          justifyContent: 'space-evenly',
          alignItems: 'center',
          textAlign: 'center',
          padding: '52px 34px 44px',
          width: '100%',
        }}
      >
        <div>
          <motion.p
            variants={fadeUp}
            className="label"
            style={{ color: 'var(--gold-deep)', marginBottom: 18 }}
          >
            With love
          </motion.p>

          <motion.div variants={scaleIn} style={{ marginBottom: 22 }}>
            <OrnamentDivider />
          </motion.div>

          <motion.div
            variants={scaleIn}
            animate={{
              boxShadow: [
                '0 6px 18px rgba(139,98,16,0.3), inset 0 2px 4px rgba(255,255,255,0.3)',
                '0 8px 28px rgba(139,98,16,0.42), inset 0 2px 4px rgba(255,255,255,0.35)',
                '0 6px 18px rgba(139,98,16,0.3), inset 0 2px 4px rgba(255,255,255,0.3)',
              ],
            }}
            transition={{ repeat: Infinity, duration: 3.2, ease: 'easeInOut' }}
            style={{
              width: 66,
              height: 66,
              borderRadius: '50%',
              margin: '0 auto 26px',
              background:
                'radial-gradient(circle at 35% 30%, #f0d080 0%, #c9942a 45%, #8B6210 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '2px solid rgba(255,232,160,0.45)',
            }}
          >
            <span
              style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontWeight: 700,
                fontSize: 15,
                color: '#fff8e8',
                letterSpacing: '0.04em',
              }}
            >
              B & G
            </span>
          </motion.div>

          <motion.div variants={blurIn}>
            <span
              className="script gold-shimmer"
              style={{
                fontSize: 'clamp(2.8rem, 12vw, 3.6rem)',
                display: 'block',
                lineHeight: 1.25,
              }}
            >
              Bharath & Gayathri
            </span>
          </motion.div>
        </div>

        <motion.div variants={fadeUp} style={{ width: '100%' }}>
          <OrnamentDivider />
          <p
            style={{
              margin: '28px auto',
              fontFamily: 'Cormorant Garamond, serif',
              fontStyle: 'italic',
              fontSize: 'clamp(1.05rem, 4.2vw, 1.2rem)',
              color: 'var(--ink-soft)',
              lineHeight: 1.65,
              maxWidth: 300,
            }}
          >
            We cannot wait to celebrate this joyous occasion with you.
          </p>
          <OrnamentDivider />
        </motion.div>

        <div>
          <motion.p
            variants={fadeUp}
            className="display"
            style={{
              fontWeight: 700,
              fontSize: 'clamp(1.05rem, 4vw, 1.2rem)',
              letterSpacing: '0.08em',
              color: 'var(--ink)',
              marginBottom: 10,
            }}
          >
            07 September 2026
          </motion.p>
          <motion.p
            variants={fadeUp}
            style={{
              fontFamily: 'EB Garamond, serif',
              fontSize: 14,
              letterSpacing: '0.22em',
              color: 'var(--gold-deep)',
              textTransform: 'uppercase',
            }}
          >
            Vellore
          </motion.p>
        </div>
      </motion.div>
    </section>
  )
}
