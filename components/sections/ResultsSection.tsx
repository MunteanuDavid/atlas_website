'use client'

import { Reveal, RevealLine } from '@/lib/reveal'
import OrbitRing from '@/components/OrbitRing'

export default function ResultsSection() {
  return (
    <section
      className="section relative overflow-hidden"
      style={{ borderTop: '1px solid rgba(255,255,255,0.04)', background: '#000000' }}
    >
      {/* Orbit rings — right margin decoration */}
      <OrbitRing />

      <div className="max-w-3xl mx-auto px-6">
        <Reveal>
          <span
            className="text-xs font-semibold tracking-[0.2em] uppercase font-body"
            style={{ color: '#C9A84C' }}
          >
            The Outcome
          </span>
        </Reveal>

        <div className="mt-8 space-y-3">
          {['More clients.', 'Less stress.', 'Same team.'].map((line, i) => (
            <RevealLine key={line} delay={0.06 * i}>
              <h2 className="heading-xl" style={{ lineHeight: 1.08 }}>
                {line}
              </h2>
            </RevealLine>
          ))}
        </div>

        <Reveal delay={0.28} className="mt-10 max-w-lg">
          <p className="body-lg">
            Within the first 30 days, clients recover an average of 40 hours per month in
            operational time. That's time your team gets back to grow the business — not manage
            it.
          </p>
        </Reveal>

        {/* Minimal quote */}
        <Reveal delay={0.36} className="mt-10">
          <div
            className="pl-5 py-1"
            style={{ borderLeft: '2px solid rgba(201,168,76,0.3)' }}
          >
            <p className="text-sm italic leading-relaxed font-display" style={{ color: '#666660' }}>
              "We went from reactive to strategic. Our team finally has capacity to work on
              the business, not just in it."
            </p>
            <p className="mt-2 text-xs font-body" style={{ color: '#444440' }}>
              Founder, B2B Marketing Agency · 12 people
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
