'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import Typewriter from '@/components/ui/Typewriter'
import { Reveal } from '@/lib/reveal'

const ITEMS = [
  {
    title: 'Automate follow-ups',
    body: 'Every lead gets a personalized follow-up at the right time — without anyone pressing send.',
    tag: '→ Save 8 hrs/week',
  },
  {
    title: 'Qualify leads',
    body: 'Inbound leads scored and categorized before your team ever sees them.',
    tag: '→ 3× faster pipeline',
  },
  {
    title: 'Generate offers',
    body: 'Proposals drafted from your templates in seconds — reviewed, branded, ready.',
    tag: '→ Close faster',
  },
  {
    title: 'Summarize meetings',
    body: 'Every call transcribed, summarized, and action items assigned. Automatically.',
    tag: '→ No more lost context',
  },
]

function FeatureRow({ item, index }: { item: typeof ITEMS[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-8% 0px' })
  const [hovered, setHovered] = useState(false)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    setTilt({ x: y * -4, y: x * 4 })
  }

  const onMouseLeave = () => {
    setTilt({ x: 0, y: 0 })
    setHovered(false)
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 12 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="group shimmer cursor-default py-6"
      style={{
        borderBottom: '1px solid rgba(255,255,255,0.04)',
        borderLeft: hovered ? '2px solid #C9A84C' : '2px solid transparent',
        paddingLeft: '16px',
        transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: 'border-color 0.2s ease, transform 0.15s ease',
      }}
    >
      <div className="flex items-start justify-between gap-6">
        <div className="flex items-start gap-5 flex-1 min-w-0">
          {/* Index */}
          <span
            className="text-xs font-mono mt-[3px] flex-shrink-0 w-5 text-right font-body"
            style={{ color: '#666660' }}
          >
            {String(index + 1).padStart(2, '0')}
          </span>

          <div className="flex-1 min-w-0">
            {/* Title with Typewriter */}
            <div className="mb-2">
              {inView ? (
                <Typewriter
                  text={item.title}
                  speed={25}
                  delay={0.1 + index * 0.08}
                  className="text-base font-semibold tracking-tight font-display"
                  style={{ color: hovered ? '#F5F5F0' : '#999990', fontFamily: 'var(--font-display)' } as React.CSSProperties}
                />
              ) : (
                <span
                  className="text-base font-semibold tracking-tight"
                  style={{ color: '#999990', fontFamily: 'var(--font-display)' }}
                >
                  {item.title}
                </span>
              )}
            </div>

            {/* Body — reveals on hover */}
            <motion.p
              initial={false}
              animate={
                hovered
                  ? { opacity: 1, height: 'auto', marginTop: 4 }
                  : { opacity: 0, height: 0, marginTop: 0 }
              }
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="text-sm leading-relaxed overflow-hidden font-body"
              style={{ color: '#666660' }}
            >
              {item.body}
            </motion.p>
          </div>
        </div>

        {/* Tag */}
        <motion.span
          animate={{ color: hovered ? '#C9A84C' : '#666660' }}
          transition={{ duration: 0.15 }}
          className="text-xs font-mono flex-shrink-0 mt-[3px] font-body"
        >
          {item.tag}
        </motion.span>
      </div>
    </motion.div>
  )
}

export default function FeaturesSection() {
  return (
    <section
      className="section"
      style={{ borderTop: '1px solid rgba(255,255,255,0.04)', background: '#000000' }}
    >
      <div className="max-w-3xl mx-auto px-6">
        <Reveal>
          <span
            className="text-xs font-semibold tracking-[0.2em] uppercase font-body"
            style={{ color: '#C9A84C' }}
          >
            What We Do
          </span>
        </Reveal>

        <Reveal delay={0.08} className="mt-5">
          <h2 className="heading-lg">
            Everything that slows you down,
            <br />
            running on its own.
          </h2>
        </Reveal>

        <div
          className="mt-10"
          style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}
        >
          {ITEMS.map((item, i) => (
            <FeatureRow key={item.title} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
