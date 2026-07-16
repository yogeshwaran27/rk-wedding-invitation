import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { fadeUp, staggerEnter, easeOut } from '../animations'

export default function HeroSlide({ enter = false }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '8%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0])

  return (
    <section
      ref={ref}
      className="slide slide--full"
      style={{ background: '#1a0800' }}
    >
      <motion.img
        src="/couple.jpeg"
        alt="The couple"
        initial={enter ? { scale: 1.2, opacity: 0.55 } : false}
        animate={{ scale: 1.05, opacity: 1 }}
        transition={{ duration: 2.4, ease: easeOut }}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '115%',
          objectFit: 'cover',
          objectPosition: 'center 10%',
          y: imageY,
          willChange: 'transform, opacity',
        }}
      />

      <motion.div
        initial={enter ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 0.15, ease: easeOut }}
        style={{
          position: 'absolute',
          inset: 0,
          background: `
            linear-gradient(180deg,
              rgba(15,8,2,0.42) 0%,
              transparent 32%,
              rgba(15,8,2,0.15) 55%,
              rgba(15,8,2,0.72) 100%
            ),
            radial-gradient(ellipse at 50% 100%, rgba(201,148,42,0.18) 0%, transparent 55%)
          `,
        }}
      />

      {enter && (
        <motion.div
          initial={{ opacity: 0.9 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 1.6, delay: 0.12, ease: easeOut }}
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 3,
            background:
              'radial-gradient(ellipse at 50% 40%, rgba(240,208,128,0.32) 0%, rgba(250,243,232,0.78) 55%, rgba(232,213,188,0.92) 100%)',
            pointerEvents: 'none',
          }}
        />
      )}

      <motion.div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          y: contentY,
          opacity: contentOpacity,
        }}
      >
        <motion.div
          variants={staggerEnter(enter ? 0.5 : 0)}
          initial="hidden"
          animate="visible"
          style={{ padding: '40px 28px 0', textAlign: 'center' }}
        >
          <motion.div
            variants={fadeUp}
            style={{
              width: 54,
              height: 54,
              borderRadius: '50%',
              border: '1.5px solid rgba(240,208,128,0.65)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 14px',
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 13,
              letterSpacing: '0.06em',
              color: '#f0d080',
              background: 'rgba(15,8,2,0.2)',
              backdropFilter: 'blur(6px)',
              boxShadow: '0 0 24px rgba(201,148,42,0.2)',
            }}
          >
            B & G
          </motion.div>
          <motion.p
            variants={fadeUp}
            className="label"
            style={{ color: 'rgba(253,248,240,0.82)', fontSize: 12 }}
          >
            Together with our Families
          </motion.p>
        </motion.div>

        <div style={{ flex: 1, minHeight: 140 }} />

        <motion.div
          variants={staggerEnter(enter ? 0.7 : 0)}
          initial="hidden"
          animate="visible"
          style={{
            padding: '0 28px 28px',
            textAlign: 'center',
          }}
        >
           
          <motion.div variants={fadeUp} style={{ overflow: 'visible' }}>
            <span
              className="script gold-shimmer"
              style={{
                fontSize: 'clamp(2.15rem, 9vw, 2.85rem)',
                display: 'block',
                lineHeight: 1.45,
                padding: '0.12em 0.2em',
                overflow: 'visible',
              }}
            >
              Bharath
            </span>
            <p
              style={{
                marginTop: 2,
                fontFamily: 'EB Garamond, serif',
                fontSize: 13,
                letterSpacing: '0.06em',
                color: 'rgba(253,248,240,0.62)',
                lineHeight: 1.35,
              }}
            >
              S/o R Kumaran &amp; K Vijaya
            </p>
          </motion.div>

          <motion.p
            variants={fadeUp}
            style={{
              color: 'rgba(240,208,128,0.78)',
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 13,
              letterSpacing: '0.38em',
              margin: '12px 0',
            }}
          >
            — and —
          </motion.p>

          <motion.div variants={fadeUp} style={{ overflow: 'visible' }}>
            <span
              className="script gold-shimmer"
              style={{
                fontSize: 'clamp(2.15rem, 9vw, 2.85rem)',
                display: 'block',
                lineHeight: 1.45,
                padding: '0.12em 0.2em',
                overflow: 'visible',
              }}
            >
              Gayathri
            </span>
            <p
              style={{
                marginTop: 2,
                fontFamily: 'EB Garamond, serif',
                fontSize: 13,
                letterSpacing: '0.06em',
                color: 'rgba(253,248,240,0.62)',
                lineHeight: 1.35,
              }}
            >
              D/o M Venkatesan &amp; V Meena
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            style={{
              width: 40,
              height: 1,
              margin: '18px auto 16px',
              background:
                'linear-gradient(90deg, transparent, rgba(240,208,128,0.7), transparent)',
            }}
          />
          <motion.p
            variants={fadeUp}
            style={{
              fontFamily: 'EB Garamond, serif',
              fontSize: 15,
              letterSpacing: '0.08em',
              color: 'rgba(253,248,240,0.88)',
              fontStyle: 'italic',
            }}
          >
            Warmly invite you to celebrate our wedding
          </motion.p>
        </motion.div>

        <motion.button
          type="button"
          aria-label="Scroll below"
          initial={enter ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          transition={{ delay: enter ? 1.6 : 0.4, duration: 0.7, ease: easeOut }}
          onClick={() =>
            window.scrollBy({ top: window.innerHeight * 0.85, behavior: 'smooth' })
          }
          style={{
            alignSelf: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
            paddingBottom: 22,
            color: 'rgba(240,208,128,0.85)',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          <span
            style={{
              fontFamily: 'EB Garamond, serif',
              fontSize: 10,
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
            }}
          >
            Scroll below
          </span>
          <motion.span
            className="scroll-cue__icon"
            animate={{ y: [0, 7, 0] }}
            transition={{
              repeat: Infinity,
              duration: 1.6,
              ease: 'easeInOut',
            }}
            style={{
              width: 22,
              height: 34,
              borderRadius: 12,
              border: '1.5px solid rgba(240,208,128,0.65)',
              display: 'flex',
              justifyContent: 'center',
              paddingTop: 6,
            }}
          >
            <motion.span
              animate={{ opacity: [0.35, 1, 0.35], y: [0, 8, 0] }}
              transition={{
                repeat: Infinity,
                duration: 1.6,
                ease: 'easeInOut',
              }}
              style={{
                width: 3,
                height: 7,
                borderRadius: 2,
                background: '#f0d080',
              }}
            />
          </motion.span>
        </motion.button>
      </motion.div>
    </section>
  )
}
