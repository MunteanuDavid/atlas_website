'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Reveal } from '@/lib/reveal'
import { ArrowRight } from 'lucide-react'

export default function CTASection() {
  return (
    <section
      className="section relative overflow-hidden"
      style={{ borderTop: '1px solid rgba(255,255,255,0.04)', background: '#000000' }}
    >
      {/* Aurora background */}
      <div className="aurora">
        <div className="aurora-orb-1" />
        <div className="aurora-orb-2" />
        <div className="aurora-orb-3" />
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-6 relative" style={{ zIndex: 10 }}>
        <Reveal>
          <span
            className="text-xs font-semibold tracking-[0.2em] uppercase font-body"
            style={{ color: '#C9A84C' }}
          >
            Get Started
          </span>
        </Reveal>

        <Reveal delay={0.08} className="mt-6">
          <h2 className="heading-lg">
            Let's see what you
            <br />
            can automate.
          </h2>
        </Reveal>

        <Reveal delay={0.14} className="mt-5 max-w-md">
          <p className="body-lg">
            Book a free 15-minute call. We'll map at least 3 specific areas where you're
            losing time or money — no commitment, no pitch.
          </p>
        </Reveal>

        <Reveal delay={0.2} className="mt-8 flex flex-col sm:flex-row items-start gap-3">
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold font-body"
              style={{
                background: '#C9A84C',
                color: '#000000',
                borderRadius: '2px',
              }}
            >
              Book your free audit
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </motion.div>

          <Link
            href="/how-it-works"
            className="inline-flex items-center gap-1.5 px-6 py-3 text-sm font-medium font-body transition-colors duration-150"
            style={{ color: '#666660' }}
          >
            See the process →
          </Link>
        </Reveal>

        <Reveal delay={0.26} className="mt-5">
          <p className="text-xs font-body" style={{ color: '#444440' }}>
            No commitment. No sales call. Just clarity on where your systems are failing.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
