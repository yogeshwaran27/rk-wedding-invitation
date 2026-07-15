import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { fadeUp, stagger, scaleIn, easeOut } from '../animations'
import { OrnamentDivider } from './Ornament'

const images = [
  '/carousel/1000390892.jpg.jpeg',
  '/carousel/1000390912.jpg.jpeg',
  '/carousel/1000390916.jpg.jpeg',
  '/carousel/1000390918.jpg.jpeg',
  '/carousel/_Y2A8494.JPG.jpeg',
  '/carousel/_Y2A8576.JPG.jpeg',
  '/carousel/_Y2A8720.JPG.jpeg',
  '/carousel/1000337829.jpg.jpeg',
  '/carousel/1000337817.jpg.jpeg',
  '/carousel/1000337811.jpg.jpeg'
]

const slideVariants = {
  enter: (dir) => ({
    x: dir > 0 ? '40%' : '-40%',
    opacity: 0,
    scale: 1.04,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (dir) => ({
    x: dir > 0 ? '-30%' : '30%',
    opacity: 0,
    scale: 1.02,
  }),
}

export default function PhotoCarousel() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1)
      setIndex((i) => (i + 1) % images.length)
    }, 4200)
    return () => clearInterval(timer)
  }, [index])

  const goTo = (next) => {
    setDirection(next > index ? 1 : -1)
    setIndex(next)
  }

  const paginate = (dir) => {
    setDirection(dir)
    setIndex((i) => (i + dir + images.length) % images.length)
  }

  return (
    <section
      className="slide"
      style={{
        minHeight: '100svh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '52px 0 60px',
        background: `
          radial-gradient(ellipse at 50% 0%, rgba(201,148,42,0.08) 0%, transparent 45%),
          linear-gradient(180deg, #fdf8f0 0%, #f5ecde 100%)
        `,
      }}
    >
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        style={{ textAlign: 'center', marginBottom: 28, padding: '0 28px' }}
      >
        <motion.p variants={fadeUp} className="label" style={{ marginBottom: 12 }}>
          Moments together
        </motion.p>
        <motion.div variants={scaleIn} style={{ marginBottom: 14 }}>
          <OrnamentDivider maxWidth={200} />
        </motion.div>
        <motion.h2
          variants={fadeUp}
          className="display"
          style={{
            fontWeight: 600,
            fontSize: 'clamp(1.85rem, 7vw, 2.45rem)',
            color: 'var(--ink)',
          }}
        >
          Our Journey
        </motion.h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8, ease: easeOut }}
        style={{
          position: 'relative',
          width: '100%',
          aspectRatio: '3 / 4',
          maxHeight: '68svh',
          overflow: 'hidden',
          touchAction: 'pan-y',
          boxShadow: '0 20px 50px rgba(74, 34, 8, 0.16)',
        }}
        onPointerDown={(e) => {
          e.currentTarget.dataset.startX = String(e.clientX)
        }}
        onPointerUp={(e) => {
          const startX = Number(e.currentTarget.dataset.startX || 0)
          const delta = e.clientX - startX
          if (Math.abs(delta) > 40) paginate(delta < 0 ? 1 : -1)
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 2,
            pointerEvents: 'none',
            boxShadow: 'inset 0 0 0 1px rgba(201,148,42,0.2)',
          }}
        />
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.img
            key={images[index]}
            src={images[index]}
            alt={`Memory ${index + 1}`}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.55, ease: easeOut }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={(_, info) => {
              if (info.offset.x < -50) paginate(1)
              else if (info.offset.x > 50) paginate(-1)
            }}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center 10%',
              cursor: 'grab',
            }}
          />
        </AnimatePresence>
      </motion.div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: 8,
          marginTop: 26,
          padding: '0 28px',
        }}
      >
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            aria-label={`Go to photo ${i + 1}`}
            onClick={() => goTo(i)}
            className={`dot${i === index ? ' dot--active' : ''}`}
            style={{ width: i === index ? 24 : 8 }}
          />
        ))}
      </div>
    </section>
  )
}
