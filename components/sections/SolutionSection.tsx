'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Cpu, GitBranch, Zap, BarChart3 } from 'lucide-react'

const blocks = [
  { icon: Cpu, label: 'AI Core', color: '#3b82f6', delay: 0.0 },
  { icon: GitBranch, label: 'Workflow Engine', color: '#60a5fa', delay: 0.15 },
  { icon: Zap, label: 'Automation Layer', color: '#10b981', delay: 0.3 },
  { icon: BarChart3, label: 'Analytics & Scale', color: '#34d399', delay: 0.45 },
]

export default function SolutionSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-20% 0px' })

  return (
    <section ref={ref} className="relative py-32 lg:py-40 bg-surface overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-radial from-accent-green/5 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-green/10 border border-accent-green/20 text-accent-green-light text-xs font-medium mb-6"
          >
            The Solution
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter text-text-primary leading-tight"
          >
            We build AI ecosystems that
            <br />
            <span className="gradient-text">run your operations.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-5 text-lg text-text-secondary max-w-2xl mx-auto"
          >
            Not generic software. Not off-the-shelf tools. Custom AI systems designed specifically
            for how your business works.
          </motion.p>
        </div>

        {/* System Architecture Visual */}
        <div className="relative flex flex-col md:flex-row items-center justify-center gap-4 md:gap-0 mt-12">
          {blocks.map((block, i) => (
            <div key={i} className="flex items-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.7, y: 20 }}
                animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
                transition={{
                  duration: 0.7,
                  delay: 0.5 + block.delay,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative p-5 rounded-2xl bg-background border border-white/[0.08] flex flex-col items-center gap-3 w-36 group hover:border-white/15 transition-all duration-300"
                style={{
                  boxShadow: `0 0 30px ${block.color}15, 0 4px 20px rgba(0,0,0,0.4)`,
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: `${block.color}18`, border: `1px solid ${block.color}30` }}
                >
                  <block.icon className="w-5 h-5" style={{ color: block.color }} />
                </div>
                <span className="text-xs font-medium text-text-secondary text-center leading-tight">
                  {block.label}
                </span>

                {/* Glow dot */}
                <motion.div
                  animate={{ opacity: [0.4, 1, 0.4] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
                  className="absolute top-3 right-3 w-1.5 h-1.5 rounded-full"
                  style={{ background: block.color }}
                />
              </motion.div>

              {/* Connector */}
              {i < blocks.length - 1 && (
                <motion.div
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={inView ? { scaleX: 1, opacity: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.7 + block.delay }}
                  className="hidden md:block w-8 h-0.5 bg-gradient-to-r from-white/10 to-white/10 origin-left mx-1"
                >
                  <div className="w-full h-full bg-gradient-to-r from-accent-blue/30 to-accent-green/30" />
                </motion.div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 text-center"
        >
          {[
            'Fully custom-built',
            'Integrated with your stack',
            'Monitored & maintained',
            'Scales with you',
          ].map((feat) => (
            <div
              key={feat}
              className="px-4 py-3 rounded-xl bg-background/50 border border-white/[0.05] text-text-muted text-xs font-medium"
            >
              {feat}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
