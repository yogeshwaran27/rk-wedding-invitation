export function OrnamentDivider({ light = false, maxWidth = 260 }) {
  const stroke = light ? 'rgba(240,208,128,0.75)' : 'var(--gold)'
  const fill = light ? '#f0d080' : 'var(--gold)'

  return (
    <div
      className={`ornament${light ? ' ornament--light' : ''}`}
      style={{ maxWidth }}
    >
      <div className="ornament__line" />
      <svg width="28" height="16" viewBox="0 0 28 16" aria-hidden="true">
        <path
          d="M2 8 L10 8 L14 2 L18 8 L26 8 L18 8 L14 14 L10 8Z"
          fill="none"
          stroke={stroke}
          strokeWidth="1.2"
        />
        <circle cx="14" cy="8" r="2" fill={fill} />
      </svg>
      <div className="ornament__line ornament__line--end" />
    </div>
  )
}

export function CornerFlourish({ position }) {
  const positions = {
    'top-left': { top: 20, left: 16, transform: 'none' },
    'top-right': { top: 20, right: 16, transform: 'scaleX(-1)' },
    'bottom-left': { bottom: 20, left: 16, transform: 'scaleY(-1)' },
    'bottom-right': { bottom: 20, right: 16, transform: 'scale(-1)' },
  }

  return (
    <svg
      width="56"
      height="56"
      viewBox="0 0 56 56"
      fill="none"
      aria-hidden="true"
      style={{
        position: 'absolute',
        opacity: 0.5,
        pointerEvents: 'none',
        zIndex: 3,
        ...positions[position],
      }}
    >
      <path
        d="M8 48 V18 Q8 8 18 8 H48"
        stroke="var(--gold)"
        strokeWidth="1.2"
        fill="none"
      />
      <circle cx="18" cy="18" r="2.2" fill="var(--gold)" opacity="0.7" />
      <path
        d="M14 28 C18 22, 24 22, 28 28 C24 34, 18 34, 14 28Z"
        fill="var(--gold)"
        opacity="0.35"
      />
      <path
        d="M26 14 C32 18, 32 24, 26 28 C20 24, 20 18, 26 14Z"
        fill="var(--gold)"
        opacity="0.35"
      />
    </svg>
  )
}

export function SlideFrame() {
  return (
    <>
      <div className="slide__frame" aria-hidden="true" />
      <div className="slide__frame slide__frame--inner" aria-hidden="true" />
    </>
  )
}
