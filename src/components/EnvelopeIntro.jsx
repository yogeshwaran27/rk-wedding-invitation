import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import confetti from 'canvas-confetti'

function fireConfetti() {
  const colors = ['#c9942a', '#f0d080', '#ffe8a0', '#8B6210', '#fdf8f0', '#6b1e48']

  confetti({
    particleCount: 100,
    spread: 80,
    origin: { y: 0.5 },
    colors,
    zIndex: 10002,
  })

  setTimeout(() => {
    confetti({
      particleCount: 60,
      angle: 60,
      spread: 55,
      origin: { x: 0.1, y: 0.6 },
      colors,
      zIndex: 10002,
    })
    confetti({
      particleCount: 60,
      angle: 120,
      spread: 55,
      origin: { x: 0.9, y: 0.6 },
      colors,
      zIndex: 10002,
    })
  }, 180)
}

function FloralCorner({ flipX, flipY }) {
  return (
    <svg
      width="72"
      height="72"
      viewBox="0 0 72 72"
      fill="none"
      aria-hidden="true"
      style={{
        position: 'absolute',
        bottom: 10,
        left: flipX ? undefined : 8,
        right: flipX ? 8 : undefined,
        transform: `${flipX ? 'scaleX(-1)' : ''} ${flipY ? 'scaleY(-1)' : ''}`.trim(),
        opacity: 0.7,
        pointerEvents: 'none',
      }}
    >
      <path
        d="M12 60 C14 42, 28 36, 34 28 C28 30, 22 38, 18 48 C16 40, 20 28, 30 22 C22 24, 14 34, 12 48 Z"
        stroke="#c9942a"
        strokeWidth="1.1"
        fill="rgba(201,148,42,0.12)"
      />
      <path
        d="M20 58 C28 52, 40 48, 48 38 C42 44, 34 50, 26 56"
        stroke="#c9942a"
        strokeWidth="1"
        fill="none"
      />
      <circle cx="36" cy="24" r="5" fill="rgba(201,148,42,0.35)" stroke="#c9942a" strokeWidth="1" />
      <circle cx="44" cy="32" r="3.5" fill="rgba(201,148,42,0.25)" stroke="#c9942a" strokeWidth="0.9" />
    </svg>
  )
}

export default function EnvelopeIntro({ onReveal, onComplete, onStartMusic }) {
  const [opened, setOpened] = useState(false)
  const [exiting, setExiting] = useState(false)

  const easeOut = [0.22, 1, 0.36, 1]
  const easeFlap = [0.45, 0.05, 0.25, 1]

  const handleTap = () => {
    if (opened) return
    setOpened(true)

    onStartMusic?.()

    setTimeout(() => fireConfetti(), 380)

    // Invite mounts underneath while envelope is still on screen
    setTimeout(() => onReveal?.(), 1750)

    // Crossfade: envelope dissolves over the hero
    setTimeout(() => setExiting(true), 1950)
  }

  return (
    <AnimatePresence onExitComplete={() => onComplete?.()}>
      {!exiting && (
        <motion.div
          key="envelope-screen"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.06,
            filter: 'blur(14px)',
            y: -12,
          }}
          transition={{ duration: 1.35, ease: easeOut }}
          onClick={handleTap}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10000,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: opened ? 'default' : 'pointer',
            padding: 'max(16px, env(safe-area-inset-top)) max(16px, env(safe-area-inset-right)) max(24px, env(safe-area-inset-bottom)) max(16px, env(safe-area-inset-left))',
            background: `
              radial-gradient(ellipse at 50% 30%, rgba(240,208,128,0.35) 0%, transparent 55%),
              radial-gradient(ellipse at 50% 100%, rgba(107,30,72,0.08) 0%, transparent 45%),
              linear-gradient(165deg, #faf3e8 0%, #f0e2cf 45%, #e8d5bc 100%)
            `,
            overflow: 'hidden',
            willChange: 'transform, opacity, filter',
          }}
        >
          {/* Soft ambient glow behind envelope */}
          <motion.div
            aria-hidden="true"
            animate={
              opened
                ? { opacity: 0.95, scale: 1.2 }
                : { opacity: [0.45, 0.7, 0.45], scale: [1, 1.05, 1] }
            }
            transition={
              opened
                ? { duration: 1.4, ease: easeOut }
                : { repeat: Infinity, duration: 4, ease: 'easeInOut' }
            }
            style={{
              position: 'absolute',
              width: 'min(90vw, 380px)',
              height: 'min(50vw, 220px)',
              borderRadius: '50%',
              background:
                'radial-gradient(circle, rgba(201,148,42,0.45) 0%, transparent 70%)',
              filter: 'blur(28px)',
              pointerEvents: 'none',
              top: '42%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
            }}
          />

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{
              opacity: opened ? 0 : 1,
              y: opened ? -24 : 0,
            }}
            transition={{ duration: 0.85, ease: easeOut }}
            style={{
              textAlign: 'center',
              marginBottom: 'clamp(20px, 5vh, 36px)',
              position: 'relative',
              zIndex: 2,
            }}
          >
            <p
              className="label"
              style={{
                fontSize: 'clamp(0.7rem, 2.8vw, 0.8rem)',
                color: 'var(--gold-deep)',
                marginBottom: 10,
              }}
            >
              You are invited
            </p>
            <h1
              className="script gold-shimmer"
              style={{
                fontSize: 'clamp(1.9rem, 8vw, 2.6rem)',
              }}
            >
              Bharath & Gayathri
            </h1>
          </motion.div>

          {/* Envelope stage — sized to viewport */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={
              opened
                ? { opacity: 1, y: 8, scale: 1.02 }
                : { opacity: 1, y: [0, -8, 0], scale: 1 }
            }
            transition={
              opened
                ? { duration: 1.2, ease: easeOut }
                : {
                    opacity: { duration: 0.7, ease: easeOut },
                    scale: { duration: 0.7, ease: easeOut },
                    y: { repeat: Infinity, duration: 3.4, ease: 'easeInOut' },
                  }
            }
            style={{
              position: 'relative',
              width: 'min(88vw, 340px, calc(38svh * 1.55))',
              aspectRatio: '1.55 / 1',
              zIndex: 3,
              perspective: 1400,
              transformStyle: 'preserve-3d',
              filter: 'drop-shadow(0 18px 40px rgba(74, 34, 8, 0.22))',
            }}
          >
            {/* Invitation card (slides up when opened) */}
            <motion.div
              animate={
                opened
                  ? { y: '-62%', opacity: 1, scale: 1 }
                  : { y: '10%', opacity: 0.95, scale: 0.98 }
              }
              transition={{
                duration: 1.45,
                ease: easeOut,
                delay: opened ? 0.55 : 0,
              }}
              style={{
                position: 'absolute',
                left: '7%',
                right: '7%',
                top: '12%',
                height: '95%',
                background:
                  'linear-gradient(180deg, #fffdf8 0%, #f8f0e4 100%)',
                border: '1px solid rgba(201,148,42,0.35)',
                borderRadius: 4,
                zIndex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '12px 10px',
                boxShadow: '0 4px 16px rgba(74,34,8,0.1)',
                willChange: 'transform, opacity',
              }}
            >
              <p
                style={{
                  fontFamily: 'EB Garamond, serif',
                  fontSize: 'clamp(0.55rem, 2.2vw, 0.65rem)',
                  letterSpacing: '0.28em',
                  color: '#c9942a',
                  textTransform: 'uppercase',
                  marginBottom: 6,
                }}
              >
                Wedding Invitation
              </p>
              <p
                style={{
                  fontFamily: 'Great Vibes, cursive',
                  fontSize: 'clamp(1.15rem, 5vw, 1.5rem)',
                  color: '#4a2208',
                  lineHeight: 1.2,
                }}
              >
                Bharath & Gayathri
              </p>
              <p
                style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  fontSize: 'clamp(0.65rem, 2.5vw, 0.75rem)',
                  color: '#6b4a18',
                  marginTop: 6,
                  letterSpacing: '0.06em',
                }}
              >
                07 September 2026
              </p>
            </motion.div>

            {/* Envelope body */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                zIndex: 2,
                borderRadius: 6,
                background:
                  'linear-gradient(165deg, #f7efe3 0%, #efe2cf 40%, #e8d7c0 100%)',
                border: '1.5px solid rgba(201,148,42,0.55)',
                overflow: 'hidden',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.55)',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: `
                    linear-gradient(180deg, transparent 0%, transparent 42%, rgba(201,148,42,0.06) 42%, rgba(232,215,192,0.95) 42%),
                    linear-gradient(135deg, transparent 48%, rgba(201,148,42,0.1) 50%, transparent 52%),
                    linear-gradient(225deg, transparent 48%, rgba(201,148,42,0.1) 50%, transparent 52%)
                  `,
                }}
              />

              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 5,
                  border: '1px solid rgba(201,148,42,0.28)',
                  borderRadius: 3,
                  pointerEvents: 'none',
                }}
              />

              <FloralCorner />
              <FloralCorner flipX />
            </div>

            {/* Top flap — opens upward */}
            <motion.div
              animate={{ rotateX: opened ? 175 : 0 }}
              transition={{
                duration: 1.35,
                ease: easeFlap,
                delay: opened ? 0.12 : 0,
              }}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '52%',
                transformOrigin: 'top center',
                transformStyle: 'preserve-3d',
                zIndex: opened ? 0 : 4,
                pointerEvents: 'none',
                backfaceVisibility: 'hidden',
                willChange: 'transform',
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  background:
                    'linear-gradient(180deg, #faf4ea 0%, #f0e4d2 100%)',
                  border: '1.5px solid rgba(201,148,42,0.55)',
                  borderBottom: 'none',
                  clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  boxShadow: opened
                    ? '0 -8px 20px rgba(74,34,8,0.08)'
                    : '0 6px 14px rgba(74,34,8,0.12)',
                  transition: 'box-shadow 0.8s ease',
                }}
              />
              <svg
                viewBox="0 0 100 52"
                preserveAspectRatio="none"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                }}
                aria-hidden="true"
              >
                <polyline
                  points="1.5,1.5 50,50 98.5,1.5"
                  fill="none"
                  stroke="rgba(201,148,42,0.45)"
                  strokeWidth="0.8"
                />
              </svg>
            </motion.div>

            {/* Wax seal */}
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: '48%',
                transform: 'translate(-50%, -50%)',
                zIndex: 5,
              }}
            >
              <motion.div
                animate={
                  opened
                    ? { scale: 0.7, opacity: 0, y: 20 }
                    : { scale: [1, 1.05, 1], opacity: 1, y: 0 }
                }
                transition={
                  opened
                    ? { duration: 0.7, ease: easeOut }
                    : {
                        scale: {
                          repeat: Infinity,
                          duration: 2.8,
                          ease: 'easeInOut',
                        },
                        duration: 0.4,
                      }
                }
                style={{
                  width: 'clamp(52px, 16vw, 64px)',
                  height: 'clamp(52px, 16vw, 64px)',
                  borderRadius: '50%',
                  background:
                    'radial-gradient(circle at 35% 30%, #f0d080 0%, #c9942a 45%, #8B6210 100%)',
                  boxShadow:
                    '0 6px 16px rgba(139,98,16,0.45), inset 0 2px 4px rgba(255,255,255,0.35), inset 0 -3px 6px rgba(74,34,8,0.25)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '2px solid rgba(255,232,160,0.5)',
                  willChange: 'transform, opacity',
                }}
              >
                <span
                  style={{
                    fontFamily: 'Cormorant Garamond, serif',
                    fontWeight: 700,
                    fontSize: 'clamp(0.85rem, 3.5vw, 1.05rem)',
                    color: '#fff8e8',
                    letterSpacing: '0.04em',
                    textShadow: '0 1px 2px rgba(74,34,8,0.35)',
                  }}
                >
                  B & G
                </span>
              </motion.div>
            </div>
          </motion.div>

          {/* Tap hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: opened ? 0 : 1, y: opened ? 12 : 0 }}
            transition={{ duration: 0.7, ease: easeOut, delay: opened ? 0 : 0.4 }}
            style={{
              marginTop: 'clamp(28px, 6vh, 44px)',
              textAlign: 'center',
              position: 'relative',
              zIndex: 2,
            }}
          >
            <motion.p
              animate={opened ? { opacity: 0 } : { opacity: [0.55, 1, 0.55] }}
              transition={
                opened
                  ? { duration: 0.4 }
                  : { repeat: Infinity, duration: 2.2, ease: 'easeInOut' }
              }
              style={{
                fontFamily: 'EB Garamond, serif',
                fontSize: 'clamp(0.75rem, 3vw, 0.85rem)',
                letterSpacing: '0.32em',
                color: '#6b4a18',
                textTransform: 'uppercase',
              }}
            >
              Tap to open
            </motion.p>
            <motion.div
              animate={opened ? { opacity: 0 } : { y: [0, 6, 0] }}
              transition={
                opened
                  ? { duration: 0.4 }
                  : { repeat: Infinity, duration: 1.6, ease: 'easeInOut' }
              }
              style={{
                margin: '14px auto 0',
                width: 18,
                height: 18,
                borderRight: '1.5px solid #c9942a',
                borderBottom: '1.5px solid #c9942a',
                transform: 'rotate(45deg)',
                opacity: 0.7,
              }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
