'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function InsightSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-20% 0px' })

  return (
    <section ref={ref} className="relative py-32 lg:py-40 bg-background overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial from-blue-950/15 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 text-center">
        {/* Alignment visual */}
        <div className="relative h-48 mb-16 flex items-center justify-center overflow-hidden">
          {[
            { label: 'Lead Gen', initialX: -120, finalX: 0, delay: 0 },
            { label: 'Outreach', initialX: 100, finalX: 0, delay: 0.1 },
            { label: 'Follow-up', initialX: -80, finalX: 0, delay: 0.2 },
            { label: 'Reporting', initialX: 110, finalX: 0, delay: 0.3 },
            { label: 'Onboarding', initialX: -60, finalX: 0, delay: 0.4 },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0.3, x: item.initialX }}
              animate={inView ? { opacity: 1, x: item.finalX } : {}}
              transition={{ duration: 1.1, delay: 0.3 + item.delay, ease: [0.16, 1, 0.3, 1] }}
              style={{ top: `${i * 20}%` }}
              className="absolute px-4 py-1.5 rounded-full bg-accent-blue/10 border border-accent-blue/20 text-accent-blue-light text-xs font-medium whitespace-nowrap"
            >
              {item.label}
            </motion.div>
          ))}

          {/* Center spine */}
          <motion.div
            initial={{ scaleY: 0, opacity: 0 }}
            animate={inView ? { scaleY: 1, opacity: 1 } : {}}
            transition={{ duration: 1.0, delay: 1.0 }}
            className="absolute left-1/2 -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-transparent via-accent-blue/50 to-transparent origin-top"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-blue/10 border border-accent-blue/20 text-accent-blue-light text-xs font-medium">
            The Insight
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-text-primary leading-tight">
            Not because of lack of effort.
            <br />
            <span className="gradient-text">Because systems don't scale.</span>
          </h2>

          <p className="text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed">
            Your team is working hard. But effort without the right systems creates a ceiling — and
            you're already hitting it. The answer isn't more people. It's smarter infrastructure.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="mt-12 p-6 rounded-2xl bg-surface border border-white/[0.06] max-w-lg mx-auto"
        >
          <blockquote className="text-text-secondary text-sm leading-relaxed italic">
            "The businesses that win in the next 5 years are the ones that automate the routine and
            focus humans on the irreplaceable."
          </blockquote>
          <div className="mt-3 text-text-muted text-xs">— Atlas Scales Framework</div>
        </motion.div>
      </div>
    </section>
  )
}
