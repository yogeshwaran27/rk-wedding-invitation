import { useState, useEffect, useRef } from 'react'
import { useScroll, useSpring, motion } from 'framer-motion'
import EnvelopeIntro from './components/EnvelopeIntro'
import HeroSlide from './components/HeroSlide'
import CountdownSlide from './components/CountdownSlide'
import EventSlide from './components/EventSlide'
import PhotoCarousel from './components/PhotoCarousel'
import FinalSlide from './components/FinalSlide'
import { easeOut } from './animations'

const VENUE = 'Rangalaya Thirumana Mandapam'
const VENUE_FULL = `${VENUE}\nKatpadi Main Road, Gandhi Nagar, Vellore`
const MAPS_URL = 'https://maps.app.goo.gl/2qXdSf1PCiFiiYxU8'

const events = [
  {
    label: 'AN EVENING OF JOY',
    heading: 'Reception',
    headingColor: '#6b1e48',
    description: 'Join us for an evening of celebration, followed by dinner.',
    date: '06 September 2026 · Sunday',
    time: '6:00 PM onwards',
    venue: VENUE_FULL,
    mapsUrl: MAPS_URL,
  },
  {
    label: 'THE SACRED UNION',
    heading: 'Wedding Ceremony',
    headingColor: '#5a3200',
    description: 'Join us as two souls become one.',
    date: '07 September 2026 · Monday',
    time: 'Muhurtham 6:00 AM – 7:30 AM ',
    venue: VENUE_FULL,
    mapsUrl: MAPS_URL,
  },
]

function App() {
  const [inviteReady, setInviteReady] = useState(false)
  const [envelopeGone, setEnvelopeGone] = useState(false)
  const [musicOn, setMusicOn] = useState(false)
  const [muted, setMuted] = useState(false)
  const audioRef = useRef(null)
  const { scrollYProgress } = useScroll()
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 28, mass: 0.4 })

  useEffect(() => {
    const audio = new Audio('/roja.mpeg')
    audio.loop = true
    audio.preload = 'auto'
    audio.volume = 0.45
    audioRef.current = audio

    return () => {
      audio.pause()
      audio.src = ''
      audioRef.current = null
    }
  }, [])

  useEffect(() => {
    if (!audioRef.current) return
    audioRef.current.muted = muted
  }, [muted])

  useEffect(() => {
    const html = document.documentElement
    const body = document.body

    if (!envelopeGone) {
      html.style.overflow = 'hidden'
      body.style.overflow = 'hidden'
      html.style.height = '100%'
      body.style.height = '100%'
    } else {
      html.style.overflow = ''
      body.style.overflow = ''
      html.style.height = ''
      body.style.height = ''
      window.scrollTo(0, 0)
    }

    return () => {
      html.style.overflow = ''
      body.style.overflow = ''
      html.style.height = ''
      body.style.height = ''
    }
  }, [envelopeGone])

  const startMusic = () => {
    const audio = audioRef.current
    if (!audio) return
    audio.currentTime = 0
    audio.muted = false
    setMuted(false)
    audio
      .play()
      .then(() => setMusicOn(true))
      .catch(() => {
        setMusicOn(true)
      })
  }

  const toggleMute = () => {
    const audio = audioRef.current
    if (!audio) return

    if (!musicOn || audio.paused) {
      audio.muted = false
      setMuted(false)
      audio
        .play()
        .then(() => setMusicOn(true))
        .catch(() => {})
      return
    }

    setMuted((prev) => !prev)
  }

  return (
    <>
      {inviteReady && (
        <motion.div
          key="invite"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, ease: easeOut }}
          style={{
            overflow: envelopeGone ? 'visible' : 'hidden',
            maxHeight: envelopeGone ? 'none' : '100svh',
          }}
        >
          <motion.div className="scroll-progress" style={{ scaleY }} />

          <HeroSlide enter />
          <CountdownSlide />
          {events.map((event) => (
            <EventSlide key={event.heading} {...event} />
          ))}
          <PhotoCarousel />
          <FinalSlide />
        </motion.div>
      )}

      {musicOn && envelopeGone && (
        <motion.button
          type="button"
          className="music-btn"
          initial={{ opacity: 0, scale: 0.75, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          transition={{ duration: 0.45, ease: easeOut }}
          onClick={toggleMute}
          aria-label={muted ? 'Unmute music' : 'Mute music'}
        >
          {muted ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M11 5 L6 9 H3 v6 h3 l5 4 V5z"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path
                d="M23 9 L17 15 M17 9 L23 15"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M11 5 L6 9 H3 v6 h3 l5 4 V5z"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path
                d="M15.5 8.5a5 5 0 0 1 0 7"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                d="M18 6a8.5 8.5 0 0 1 0 12"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          )}
        </motion.button>
      )}

      {!envelopeGone && (
        <EnvelopeIntro
          onStartMusic={startMusic}
          onReveal={() => {
            window.scrollTo(0, 0)
            setInviteReady(true)
          }}
          onComplete={() => setEnvelopeGone(true)}
        />
      )}
    </>
  )
}

export default App
