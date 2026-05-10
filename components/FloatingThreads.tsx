'use client'

import { MotionValue, motion, useScroll, useSpring, useTransform } from 'framer-motion'

// 3 undulating paths through an 80×1000 SVG strip
const PATHS = [
  {
    d: 'M 14 0 C 28 80, 4 165, 16 260 S 30 390, 14 490 S 2 598, 16 700 S 28 830, 14 1000',
    w: 0.65, o: 0.25,
  },
  {
    d: 'M 40 0 C 56 90, 22 178, 40 285 S 58 405, 40 515 S 22 618, 40 730 S 58 855, 40 1000',
    w: 1.1, o: 0.25,
  },
  {
    d: 'M 66 0 C 52 70, 72 162, 60 258 S 44 388, 62 488 S 76 598, 60 718 S 44 838, 66 1000',
    w: 0.65, o: 0.25,
  },
]

// Labels appear proportionally as the threads draw in
const LABELS = [
  { pct: 0.10, text: 'AUDIT' },
  { pct: 0.33, text: 'AUTOMATE' },
  { pct: 0.60, text: 'SHIP FAST' },
  { pct: 0.84, text: 'SCALE UP' },
]

function ThreadLabel({
  pathLength,
  pct,
  text,
}: {
  pathLength: MotionValue<number>
  pct: number
  text: string
}) {
  const y = pct * 1000
  const opacity = useTransform(
    pathLength,
    [Math.max(0, pct - 0.07), pct + 0.05],
    [0, 0.5]
  )

  return (
    <motion.text
      x="40"
      y={y}
      textAnchor="middle"
      fill="#C9A84C"
      fontSize="7"
      fontFamily="var(--font-body), DM Sans, sans-serif"
      letterSpacing="0.14em"
      transform={`rotate(-90, 40, ${y})`}
      style={{ opacity }}
    >
      {text}
    </motion.text>
  )
}

export default function FloatingThreads({
  containerRef,
}: {
  containerRef: React.RefObject<HTMLDivElement>
}) {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 78%', 'end 22%'],
  })
  const pathLength = useSpring(scrollYProgress, { stiffness: 42, damping: 17 })

  return (
    <motion.div
      className="absolute top-0 h-full pointer-events-none hidden xl:block"
      style={{
        left: 'max(0px, calc(50% - 28rem))',
        width: 80,
        zIndex: 5,
        overflow: 'visible',
      }}
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
    >
      <svg
        viewBox="0 0 80 1000"
        preserveAspectRatio="none"
        width="80"
        height="100%"
        style={{ overflow: 'visible' }}
      >
        <defs>
          <filter id="thread-glow" x="-60%" y="-5%" width="220%" height="110%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Soft glow halos behind each thread */}
        {PATHS.map((p, i) => (
          <motion.path
            key={`halo-${i}`}
            d={p.d}
            fill="none"
            stroke="rgba(201,168,76,0.08)"
            strokeWidth={p.w * 5}
            strokeOpacity={1}
            strokeLinecap="round"
            style={{ pathLength }}
          />
        ))}

        {/* Main threads */}
        {PATHS.map((p, i) => (
          <motion.path
            key={`line-${i}`}
            d={p.d}
            fill="none"
            stroke="#C9A84C"
            strokeWidth={p.w}
            strokeOpacity={p.o}
            strokeLinecap="round"
            filter="url(#thread-glow)"
            style={{ pathLength }}
          />
        ))}

        {/* Step labels */}
        {LABELS.map((label, i) => (
          <ThreadLabel
            key={i}
            pathLength={pathLength}
            pct={label.pct}
            text={label.text}
          />
        ))}
      </svg>
    </motion.div>
  )
}
