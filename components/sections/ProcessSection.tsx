'use client'

import { useRef, useState } from 'react'
import { motion, useScroll, useSpring, useTransform, useInView } from 'framer-motion'
import { Search, Zap, FlaskConical, TrendingUp } from 'lucide-react'
import { Reveal } from '@/lib/reveal'
import type { ReactNode } from 'react'

const STEPS = [
  {
    num: '01',
    Icon: Search,
    title: 'Audit',
    desc: 'We map every bottleneck — where time dies, where money leaks.',
    detail: 'Full visibility before we touch a single line of code.',
    color: '#8a7035',
    glow: 'rgba(138,112,53,0.35)',
    border: 'rgba(138,112,53,0.5)',
    float: 'float-a',
    dur: '5s',
  },
  {
    num: '02',
    Icon: Zap,
    title: 'Build',
    desc: 'Custom AI systems built from scratch.',
    detail: 'No templates. No shortcuts. Built for how you actually work.',
    color: '#a8892f',
    glow: 'rgba(168,137,47,0.35)',
    border: 'rgba(168,137,47,0.5)',
    float: 'float-b',
    dur: '6.5s',
  },
  {
    num: '03',
    Icon: FlaskConical,
    title: 'Test',
    desc: 'Real conditions, live data, your team.',
    detail: 'We refine until everything runs perfectly.',
    color: '#c9a84c',
    glow: 'rgba(201,168,76,0.35)',
    border: 'rgba(201,168,76,0.5)',
    float: 'float-c',
    dur: '4.5s',
  },
  {
    num: '04',
    Icon: TrendingUp,
    title: 'Scale',
    desc: 'Monitor, optimize, expand.',
    detail: 'Your systems get smarter every single week.',
    color: '#e8c97a',
    glow: 'rgba(232,201,122,0.35)',
    border: 'rgba(232,201,122,0.5)',
    float: 'float-d',
    dur: '7s',
  },
]

/* ── Tilt card wrapper ─────────────────────────────────────────── */
function TiltCard({
  children,
  glowColor,
  className,
  style,
}: {
  children: ReactNode
  glowColor: string
  className?: string
  style?: React.CSSProperties
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [active, setActive] = useState(false)

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    setTilt({ x: y * -12, y: x * 12 })
    setActive(true)
  }

  const onLeave = () => {
    setTilt({ x: 0, y: 0 })
    setActive(false)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      animate={{ rotateX: tilt.x, rotateY: tilt.y }}
      transition={{ type: 'spring', stiffness: 320, damping: 22 }}
      className={`shimmer ${className ?? ''}`}
      style={{
        transformStyle: 'preserve-3d',
        boxShadow: active
          ? `0 24px 70px ${glowColor}, 0 0 0 1px ${glowColor}`
          : '0 8px 30px rgba(0,0,0,0.5)',
        transition: 'box-shadow 0.3s ease',
        ...style,
      }}
    >
      {children}
    </motion.div>
  )
}

/* ── Word-by-word text reveal ──────────────────────────────────── */
function WordReveal({ text, delay = 0, className }: { text: string; delay?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-5% 0px' })

  return (
    <span ref={ref} className={className}>
      {text.split(' ').map((word, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.28em]">
          <motion.span
            className="inline-block"
            initial={{ y: '110%', opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.65, delay: delay + i * 0.055, ease: [0.16, 1, 0.3, 1] }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

/* ── Main section ──────────────────────────────────────────────── */
export default function ProcessSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 65%', 'end 45%'],
  })
  const smooth = useSpring(scrollYProgress, { stiffness: 70, damping: 22 })
  const lineW = useTransform(smooth, [0, 1], ['0%', '100%'])
  const bgY = useTransform(scrollYProgress, [0, 1], [40, -40])

  return (
    <section
      className="section relative overflow-hidden"
      style={{
        borderTop: '1px solid rgba(255,255,255,0.04)',
        background: '#000000',
      }}
    >
      {/* Parallax background orb — gold tinted */}
      <motion.div
        className="absolute pointer-events-none"
        aria-hidden="true"
        style={{
          y: bgY,
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 65%)',
          filter: 'blur(80px)',
          top: '10%',
          left: '50%',
          transform: 'translateX(-50%)',
        }}
      />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <Reveal>
            <span
              className="text-xs font-semibold tracking-[0.2em] uppercase font-body"
              style={{ color: '#C9A84C' }}
            >
              Process
            </span>
          </Reveal>

          <div className="mt-5">
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                fontWeight: 300,
                lineHeight: 1.1,
                color: '#F5F5F0',
              }}
            >
              <WordReveal text="From audit to live" delay={0.05} />
              <br />
              <WordReveal
                text="in 6 weeks."
                delay={0.25}
                className="inline-block"
              />
              {' '}
              <motion.span
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7 }}
                style={{
                  fontStyle: 'italic',
                  fontWeight: 300,
                  color: 'rgba(201,168,76,0.6)',
                }}
              >
                Guaranteed.
              </motion.span>
            </h2>
          </div>
        </div>

        {/* Timeline line + dots */}
        <div ref={sectionRef} className="relative mb-16 hidden md:block">
          {/* Track */}
          <div
            className="absolute left-0 right-0 top-1/2 h-px -translate-y-1/2"
            style={{ background: 'rgba(255,255,255,0.04)' }}
          />
          {/* Animated fill */}
          <motion.div
            className="absolute left-0 top-1/2 h-px -translate-y-1/2 origin-left"
            style={{
              width: lineW,
              background: 'linear-gradient(to right, #8a7035, #a8892f, #c9a84c, #e8c97a)',
            }}
          />
          {/* Dots at each step */}
          <div className="flex justify-between relative z-10 py-3">
            {STEPS.map((step, i) => (
              <StepDot key={step.num} step={step} index={i} progress={smooth} />
            ))}
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STEPS.map((step, i) => (
            <StepCard key={step.num} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Timeline dot ──────────────────────────────────────────────── */
function StepDot({
  step,
  index,
  progress,
}: {
  step: (typeof STEPS)[0]
  index: number
  progress: ReturnType<typeof useSpring>
}) {
  const threshold = index / (STEPS.length - 1)
  const scale = useTransform(progress, [threshold - 0.1, threshold], [0.5, 1])
  const opacity = useTransform(progress, [threshold - 0.15, threshold], [0.2, 1])

  return (
    <div className="flex flex-col items-center gap-2">
      <motion.div
        className="w-3 h-3 rounded-full"
        style={{
          scale,
          opacity,
          background: step.color,
          boxShadow: `0 0 16px ${step.glow}`,
        }}
      />
      <motion.span
        className="text-[10px] font-mono font-body"
        style={{ opacity, color: step.color, fontSize: 10 }}
      >
        {step.title}
      </motion.span>
    </div>
  )
}

/* ── Step card ─────────────────────────────────────────────────── */
function StepCard({ step, index }: { step: (typeof STEPS)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-8% 0px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.75,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {/* Float wrapper */}
      <div
        style={{
          animation: `${step.float} ${step.dur} ease-in-out infinite`,
          animationDelay: `${index * 0.6}s`,
          transformStyle: 'preserve-3d',
        }}
      >
        <TiltCard
          glowColor={step.glow}
          className="relative p-6 h-full"
          style={{
            background: '#0a0a0a',
            border: `1px solid rgba(255,255,255,0.06)`,
            borderRadius: '2px',
          } as React.CSSProperties}
        >
          {/* Top gradient border */}
          <div
            className="absolute top-0 left-6 right-6 h-px"
            style={{
              background: `linear-gradient(to right, transparent, ${step.color}, transparent)`,
            }}
          />

          {/* 3D spinning ring */}
          <div className="mb-5 flex items-center justify-between">
            <div className="relative w-10 h-10 flex items-center justify-center">
              {/* Ring */}
              <div
                className="absolute inset-0 rounded-full border"
                style={{
                  borderColor: step.border,
                  animation: 'ring-spin 6s linear infinite',
                  animationDelay: `${index * -1.5}s`,
                }}
              />
              {/* Icon */}
              <div
                className="w-7 h-7 rounded-sm flex items-center justify-center z-10"
                style={{ background: `${step.color}20` }}
              >
                <step.Icon className="w-3.5 h-3.5" style={{ color: step.color }} />
              </div>
            </div>

            {/* Large faded number */}
            <span
              className="text-5xl font-black select-none font-display"
              style={{ color: 'rgba(255,255,255,0.03)', letterSpacing: '-0.04em' }}
            >
              {step.num}
            </span>
          </div>

          {/* Text */}
          <h3
            className="text-sm font-semibold mb-2 font-display"
            style={{ color: '#F5F5F0' }}
          >
            {step.title}
          </h3>
          <p className="text-xs leading-relaxed mb-1 font-body" style={{ color: '#666660' }}>
            {step.desc}
          </p>
          <p className="text-xs leading-relaxed font-body" style={{ color: '#444440' }}>
            {step.detail}
          </p>
        </TiltCard>
      </div>
    </motion.div>
  )
}
