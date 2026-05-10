'use client'

import { Reveal } from '@/lib/reveal'
import CountUp from '@/components/CountUp'

const STATS = [
  {
    end: 60,
    suffix: '%',
    label: "of team time lost to tasks that don't require a human",
  },
  {
    end: 1,
    display: '1 in 3',
    label: 'leads go cold from lack of timely follow-up',
  },
  {
    end: 4,
    suffix: ' hrs',
    label: 'per day on average lost to manual reporting',
  },
]

export default function ProblemSection() {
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
            The Problem
          </span>
        </Reveal>

        <Reveal delay={0.08} className="mt-6">
          <h2 className="heading-lg">
            You're not short on work.
            <br />
            <span style={{ color: '#666660' }}>You're drowning in repetition.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.14} className="mt-7 max-w-xl">
          <p className="body-lg">
            Your team is talented. But every day, half their time disappears into emails,
            reporting, and tasks that should run themselves. You don't need more people. You
            need better systems.
          </p>
        </Reveal>

        <Reveal delay={0.2} className="mt-10">
          <div
            className="p-6"
            style={{
              background: '#0a0a0a',
              border: '1px solid rgba(255,255,255,0.05)',
              borderRadius: '2px',
            }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {STATS.map((item) => (
                <div key={item.label} className="flex flex-col gap-2">
                  <div
                    className="font-display"
                    style={{
                      fontSize: 'clamp(2rem, 4vw, 3rem)',
                      fontWeight: 300,
                      color: '#C9A84C',
                      lineHeight: 1,
                    }}
                  >
                    <CountUp
                      end={item.end}
                      suffix={item.suffix}
                      display={item.display}
                      duration={2000}
                    />
                  </div>
                  <p className="text-xs leading-relaxed font-body" style={{ color: '#666660' }}>
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
