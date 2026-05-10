'use client'

import { useId } from 'react'
import { motion } from 'framer-motion'

const CX = 160
const CY = 160
const OUTER_R = 148
const INNER_R = 98

// Arc path for textPath — draws a full circle starting from the left
function circlePath(r: number) {
  return `M ${CX},${CY} m -${r},0 a ${r},${r} 0 1,1 ${r * 2},0 a ${r},${r} 0 1,1 -${r * 2},0`
}

export default function OrbitRing() {
  const uid = useId().replace(/:/g, '')

  return (
    <div
      className="absolute pointer-events-none hidden xl:block"
      style={{
        right: -88,
        top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 4,
        width: 320,
        height: 320,
      }}
    >
      {/* ── Outer ring — clockwise ───────────────────────────────── */}
      <motion.svg
        width="320"
        height="320"
        viewBox="0 0 320 320"
        style={{
          position: 'absolute',
          inset: 0,
          overflow: 'visible',
          transformOrigin: `${CX}px ${CY}px`,
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
      >
        <defs>
          <path id={`op-${uid}`} d={circlePath(OUTER_R)} />
          <filter id={`og-${uid}`}>
            <feGaussianBlur in="SourceGraphic" stdDeviation="1.5" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* Glow halo */}
        <circle cx={CX} cy={CY} r={OUTER_R} fill="none"
          stroke="#C9A84C" strokeWidth="3" strokeOpacity="0.08" />

        {/* Main ring line */}
        <circle cx={CX} cy={CY} r={OUTER_R} fill="none"
          stroke="#C9A84C" strokeWidth="1.4" strokeOpacity="0.4"
          filter={`url(#og-${uid})`} />

        {/* Ring text */}
        <text fontSize="7" fill="#C9A84C" fillOpacity="0.45" letterSpacing="2.2"
          fontFamily="var(--font-body), DM Sans, sans-serif">
          <textPath href={`#op-${uid}`}>
            AUDIT · BUILD · TEST · SCALE · AI SYSTEMS · 40H/MO SAVED · GROW FASTER ·
          </textPath>
        </text>

        {/* Marker dot */}
        <circle cx={CX} cy={CY - OUTER_R} r="2" fill="#C9A84C" fillOpacity="0.7" />
      </motion.svg>

      {/* ── Inner ring — counter-clockwise ──────────────────────── */}
      <motion.svg
        width="320"
        height="320"
        viewBox="0 0 320 320"
        style={{
          position: 'absolute',
          inset: 0,
          overflow: 'visible',
          transformOrigin: `${CX}px ${CY}px`,
        }}
        animate={{ rotate: -360 }}
        transition={{ duration: 55, repeat: Infinity, ease: 'linear' }}
      >
        <defs>
          <path id={`ip-${uid}`} d={circlePath(INNER_R)} />
          <filter id={`ig-${uid}`}>
            <feGaussianBlur in="SourceGraphic" stdDeviation="1.2" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* Glow halo */}
        <circle cx={CX} cy={CY} r={INNER_R} fill="none"
          stroke="#C9A84C" strokeWidth="2.5" strokeOpacity="0.08" />

        {/* Main ring line */}
        <circle cx={CX} cy={CY} r={INNER_R} fill="none"
          stroke="#8a7035" strokeWidth="1.1" strokeOpacity="0.3"
          filter={`url(#ig-${uid})`} />

        {/* Ring text */}
        <text fontSize="7" fill="#C9A84C" fillOpacity="0.45" letterSpacing="2"
          fontFamily="var(--font-body), DM Sans, sans-serif">
          <textPath href={`#ip-${uid}`}>
            MORE CLIENTS · LESS STRESS · SAME TEAM · B2B AI ·
          </textPath>
        </text>

        {/* Marker dot */}
        <circle cx={CX} cy={CY - INNER_R} r="1.5" fill="#C9A84C" fillOpacity="0.7" />
      </motion.svg>

      {/* ── Static center dot ──────────────────────────────────── */}
      <svg width="320" height="320" viewBox="0 0 320 320"
        style={{ position: 'absolute', inset: 0, overflow: 'visible' }}>
        <circle cx={CX} cy={CY} r="2" fill="#C9A84C" fillOpacity="0.25" />
      </svg>
    </div>
  )
}
