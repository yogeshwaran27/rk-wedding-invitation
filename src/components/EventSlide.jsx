import { motion } from 'framer-motion'
import { fadeUp, stagger, scaleIn, blurIn } from '../animations'
import { CornerFlourish, OrnamentDivider, SlideFrame } from './Ornament'

export default function EventSlide({
  label,
  heading,
  headingColor = '#5a3200',
  description,
  date,
  time,
  venue,
  dressCode,
  note,
  mapsUrl,
}) {
  return (
    <section
      className="slide slide--full"
      style={{
        background: `
          radial-gradient(ellipse at 50% 0%, ${headingColor}12 0%, transparent 55%),
          radial-gradient(ellipse at 50% 100%, rgba(201,148,42,0.1) 0%, transparent 48%),
          linear-gradient(180deg, #fdf8f0 0%, #f7efe3 48%, #f2e6d4 100%)
        `,
      }}
    >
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
        viewport={{ once: true, amount: 0.3 }}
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
          <motion.p variants={fadeUp} className="label" style={{ marginBottom: 18 }}>
            {label}
          </motion.p>

          <motion.div variants={scaleIn} style={{ marginBottom: 16 }}>
            <OrnamentDivider />
          </motion.div>

          <motion.h2
            variants={blurIn}
            className="display"
            style={{
              fontWeight: 700,
              fontSize: 'clamp(2.7rem, 12vw, 3.5rem)',
              color: headingColor,
              marginBottom: 16,
            }}
          >
            {heading}
          </motion.h2>

          <motion.p
            variants={fadeUp}
            style={{
              fontFamily: 'EB Garamond, serif',
              fontStyle: 'italic',
              fontSize: 'clamp(1rem, 4vw, 1.15rem)',
              color: 'var(--ink-soft)',
              lineHeight: 1.55,
              maxWidth: 300,
              margin: '0 auto',
            }}
          >
            {description}
          </motion.p>
        </div>

        <motion.div variants={fadeUp} style={{ width: '100%' }}>
          <OrnamentDivider />

          <p
            className="display"
            style={{
              fontWeight: 700,
              fontSize: 'clamp(1.3rem, 5.2vw, 1.6rem)',
              color: 'var(--ink)',
              margin: '28px 0 10px',
            }}
          >
            {date}
          </p>

          <p
            style={{
              fontFamily: 'EB Garamond, serif',
              fontSize: 'clamp(0.95rem, 3.8vw, 1.05rem)',
              color: headingColor,
              marginBottom: 22,
              letterSpacing: '0.06em',
              lineHeight: 1.5,
            }}
          >
            {time}
          </p>

          <div
            style={{
              width: 36,
              height: 1,
              background: 'rgba(201,148,42,0.5)',
              margin: '0 auto 22px',
            }}
          />

          <p
            style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 'clamp(1.05rem, 4.2vw, 1.2rem)',
              color: 'var(--ink)',
              lineHeight: 1.55,
              whiteSpace: 'pre-line',
            }}
          >
            {venue}
          </p>

          <div style={{ marginTop: 28 }}>
            <OrnamentDivider />
          </div>
        </motion.div>

        <div>
          {(dressCode || note) && (
            <motion.p
              variants={fadeUp}
              style={{
                fontFamily: 'EB Garamond, serif',
                fontSize: 15,
                color: 'var(--ink-soft)',
                marginBottom: mapsUrl ? 22 : 0,
                letterSpacing: '0.08em',
              }}
            >
              {dressCode ? `Dress code · ${dressCode}` : note}
            </motion.p>
          )}

          {mapsUrl && (
            <motion.a
              variants={fadeUp}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="maps-cta"
              style={{
                background: `linear-gradient(135deg, ${headingColor}, var(--gold))`,
              }}
            >
              View on Maps
            </motion.a>
          )}
        </div>
      </motion.div>
    </section>
  )
}
