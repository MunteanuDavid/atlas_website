'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { X, Check } from 'lucide-react'

const beforeItems = [
  'Manually reviewing every lead',
  '3-hour weekly reporting sessions',
  'Follow-up emails written one by one',
  'Onboarding done ad-hoc',
  'Zero visibility on pipeline',
  'Team overwhelmed with admin',
]

const afterItems = [
  'Leads auto-qualified and scored',
  'Reports generated automatically',
  'Follow-ups sent by AI on schedule',
  'Onboarding fully systematized',
  'Real-time dashboard always on',
  'Team focused on growth, not tasks',
]

export default function BeforeAfterSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-15% 0px' })

  return (
    <section ref={ref} className="relative py-32 lg:py-40 bg-surface overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-25 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-text-primary"
          >
            Before Atlas Scales.
            <br />
            <span className="gradient-text">After Atlas Scales.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Before */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="p-7 rounded-2xl bg-background border border-red-500/10 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-red-950/15 to-transparent" />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-5">
                <div className="w-6 h-6 rounded-lg bg-red-500/15 border border-red-500/25 flex items-center justify-center">
                  <X className="w-3 h-3 text-red-400" />
                </div>
                <span className="text-red-400 font-semibold text-sm">Before</span>
              </div>

              <ul className="space-y-3">
                {beforeItems.map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -15 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.4 + i * 0.07 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-5 h-5 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center flex-shrink-0">
                      <X className="w-2.5 h-2.5 text-red-400/70" />
                    </div>
                    <span className="text-text-muted text-sm line-through decoration-red-500/40">
                      {item}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* After */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="p-7 rounded-2xl bg-background border border-accent-green/15 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/20 to-transparent" />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-5">
                <div className="w-6 h-6 rounded-lg bg-accent-green/15 border border-accent-green/25 flex items-center justify-center">
                  <Check className="w-3 h-3 text-accent-green-light" />
                </div>
                <span className="text-accent-green-light font-semibold text-sm">After</span>
              </div>

              <ul className="space-y-3">
                {afterItems.map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: 15 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.5 + i * 0.07 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-5 h-5 rounded-full bg-accent-green/10 border border-accent-green/25 flex items-center justify-center flex-shrink-0">
                      <Check className="w-2.5 h-2.5 text-accent-green-light" />
                    </div>
                    <span className="text-text-secondary text-sm">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
