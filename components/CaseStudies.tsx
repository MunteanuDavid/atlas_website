'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import Link from 'next/link'
import CountUp from '@/components/CountUp'

const CASES = [
  {
    id: 'adsem',
    company: 'AdSem Marketing',
    industry: 'Digital Marketing Agency',
    logo: 'https://adsem.ro/wp-content/uploads/2022/11/logo-adsem-agentie-marketing-online.png',
    initials: 'AS',
    problem:
      'Managing dozens of client campaigns manually — reporting took 3 days per week, lead tracking was scattered across spreadsheets, follow-ups were missed.',
    solution:
      'Automated reporting system, CRM integration, and AI-powered lead scoring that flags hot leads instantly.',
    metrics: [
      { value: 14, suffix: ' hrs', label: 'saved weekly on reporting' },
      { value: 3, suffix: '×', label: 'faster client onboarding' },
      { value: 38, suffix: ' days', label: 'to full ROI' },
    ],
    badge: '0 missed follow-ups since launch',
    quote:
      '"We went from drowning in spreadsheets to having everything automated. Our team now focuses on strategy, not admin."',
  },
  {
    id: 'bigconvert',
    company: 'BigConvert',
    industry: 'Conversion Rate Optimization',
    logo: 'https://bigconvert.com/wp-content/uploads/2025/09/logo.png',
    initials: 'BC',
    problem:
      'Manually qualifying leads from multiple traffic sources, slow response time to new inquiries, no system to nurture cold leads.',
    solution:
      'AI lead qualification bot, automated email sequences, and a dashboard tracking conversion at every funnel stage.',
    metrics: [
      { value: 60, suffix: '%', label: 'faster lead response' },
      { value: 180, suffix: ' hrs', label: 'saved per month' },
      { value: 44, suffix: ' days', label: 'to full ROI' },
    ],
    badge: '2.4× more qualified leads reached per week',
    quote:
      '"The system qualifies and follows up with leads while we sleep. It\'s like hiring 3 people without the cost."',
  },
  {
    id: 'iqstom',
    company: 'IQStom',
    industry: 'Dental Clinic',
    logo: null,
    initials: 'IQ',
    problem:
      'Appointment reminders done manually by staff, high no-show rate, patient reactivation campaigns non-existent, front desk overwhelmed.',
    solution:
      'Automated appointment reminder system via WhatsApp/SMS, patient reactivation flow, and an AI receptionist for after-hours inquiries.',
    metrics: [
      { value: 67, suffix: '%', label: 'fewer no-shows' },
      { value: 40, suffix: '', label: 'patients reactivated in month 1' },
      { value: 29, suffix: ' days', label: 'to full ROI' },
    ],
    badge: 'Front desk saves 2 hrs daily',
    quote:
      '"Patients show up, the calendar stays full, and my staff isn\'t burnt out answering the same questions all day."',
  },
  {
    id: 'fpu',
    company: 'FPU Romania',
    industry: 'Professional Training',
    logo: null,
    initials: 'FP',
    problem:
      'Student enrollment process was fully manual, follow-up with prospects inconsistent, course completion tracking done in Excel.',
    solution:
      'Automated enrollment funnel, AI assistant answering course FAQs 24/7, and a live dashboard tracking student progress.',
    metrics: [
      { value: 45, suffix: '%', label: 'enrollment increase' },
      { value: 95, suffix: '%', label: 'of FAQs handled automatically' },
      { value: 51, suffix: ' days', label: 'to full ROI' },
    ],
    badge: '22 hrs/week saved on admin',
    quote:
      '"We scaled enrollment without scaling headcount. The AI assistant alone handles what used to take a full-time person."',
  },
]

function LogoBlock({
  src,
  initials,
  company,
}: {
  src: string | null
  initials: string
  company: string
}) {
  const [failed, setFailed] = useState(!src)

  if (failed) {
    return (
      <div
        style={{
          width: 52,
          height: 52,
          background: 'rgba(201,168,76,0.06)',
          border: '1px solid rgba(201,168,76,0.2)',
          borderRadius: '4px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'var(--font-display)',
          color: '#C9A84C',
          fontSize: '15px',
          fontWeight: 500,
          letterSpacing: '0.08em',
          flexShrink: 0,
        }}
      >
        {initials}
      </div>
    )
  }

  return (
    <div
      style={{
        width: 52,
        height: 52,
        background: 'rgba(255,255,255,0.06)',
        borderRadius: '4px',
        padding: '6px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      <img
        src={src!}
        alt={company}
        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
        onError={() => setFailed(true)}
      />
    </div>
  )
}

function CaseCard({ cs, index }: { cs: (typeof CASES)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-5% 0px' })
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.85, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      style={{
        background: '#0a0a0a',
        border: `1px solid ${hovered ? 'rgba(201,168,76,0.22)' : 'rgba(255,255,255,0.05)'}`,
        borderRadius: '2px',
        overflow: 'hidden',
        boxShadow: hovered
          ? '0 24px 60px rgba(0,0,0,0.5), 0 0 40px rgba(201,168,76,0.06)'
          : '0 4px 20px rgba(0,0,0,0.25)',
        transform: hovered ? 'translateY(-3px)' : 'translateY(0)',
        transition: 'border-color 0.3s ease, box-shadow 0.35s ease, transform 0.3s ease',
      }}
    >
      {/* Gold top line */}
      <div
        style={{
          height: '1px',
          background: `linear-gradient(to right, transparent, rgba(201,168,76,${hovered ? 0.55 : 0.25}), transparent)`,
          transition: 'background 0.3s ease',
        }}
      />

      <div className="p-5 sm:p-7 md:p-8">
        {/* Header row */}
        <div
          className="flex flex-wrap items-center justify-between gap-3"
          style={{ marginBottom: '26px' }}
        >
          <div className="flex items-center gap-4">
            <LogoBlock src={cs.logo} initials={cs.initials} company={cs.company} />
            <div>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.2rem',
                  fontWeight: 400,
                  color: '#F5F5F0',
                  marginBottom: '3px',
                }}
              >
                {cs.company}
              </h3>
              <span
                style={{
                  fontSize: '11px',
                  color: '#555550',
                  fontFamily: 'var(--font-body)',
                  letterSpacing: '0.04em',
                }}
              >
                {cs.industry}
              </span>
            </div>
          </div>
          <span
            style={{
              padding: '4px 12px',
              background: 'rgba(201,168,76,0.07)',
              border: '1px solid rgba(201,168,76,0.18)',
              borderRadius: '20px',
              fontSize: '10px',
              fontFamily: 'var(--font-body)',
              color: '#C9A84C',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              fontWeight: 600,
            }}
          >
            {cs.industry}
          </span>
        </div>

        {/* Problem + Solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" style={{ marginBottom: '28px' }}>
          <div>
            <div
              style={{
                fontSize: '9px',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#555550',
                fontFamily: 'var(--font-body)',
                marginBottom: '8px',
                fontWeight: 600,
              }}
            >
              The Problem
            </div>
            <p
              style={{
                fontSize: '13px',
                lineHeight: 1.75,
                color: '#666660',
                fontFamily: 'var(--font-body)',
              }}
            >
              {cs.problem}
            </p>
          </div>
          <div>
            <div
              style={{
                fontSize: '9px',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#C9A84C',
                fontFamily: 'var(--font-body)',
                marginBottom: '8px',
                fontWeight: 600,
              }}
            >
              The Solution
            </div>
            <p
              style={{
                fontSize: '13px',
                lineHeight: 1.75,
                color: '#999990',
                fontFamily: 'var(--font-body)',
              }}
            >
              {cs.solution}
            </p>
          </div>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-3 gap-3" style={{ marginBottom: '24px' }}>
          {cs.metrics.map((m, i) => (
            <div
              key={i}
              style={{
                background: '#111111',
                border: '1px solid rgba(201,168,76,0.08)',
                borderRadius: '2px',
                padding: '16px 12px',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.4rem, 2.5vw, 1.9rem)',
                  fontWeight: 300,
                  color: '#C9A84C',
                  lineHeight: 1,
                  marginBottom: '6px',
                }}
              >
                <CountUp end={m.value} suffix={m.suffix} duration={2000} />
              </div>
              <div
                style={{
                  fontSize: '10px',
                  color: '#555550',
                  fontFamily: 'var(--font-body)',
                  lineHeight: 1.35,
                }}
              >
                {m.label}
              </div>
            </div>
          ))}
        </div>

        {/* Badge */}
        <div style={{ marginBottom: '20px' }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '5px 11px',
              background: 'rgba(201,168,76,0.05)',
              border: '1px solid rgba(201,168,76,0.12)',
              borderRadius: '2px',
              fontSize: '11px',
              color: '#C9A84C',
              fontFamily: 'var(--font-body)',
              letterSpacing: '0.02em',
            }}
          >
            ✦ {cs.badge}
          </span>
        </div>

        {/* Quote */}
        <blockquote
          style={{
            borderLeft: '2px solid rgba(201,168,76,0.35)',
            paddingLeft: '16px',
            marginBottom: '24px',
          }}
        >
          <p
            style={{
              fontSize: '13px',
              fontStyle: 'italic',
              color: '#888880',
              lineHeight: 1.75,
              fontFamily: 'var(--font-display)',
              fontWeight: 400,
            }}
          >
            {cs.quote}
          </p>
        </blockquote>

        {/* CTA */}
        <Link
          href="/contact"
          className="case-study-cta"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '9px 18px',
            border: '1px solid rgba(201,168,76,0.22)',
            borderRadius: '2px',
            fontSize: '11px',
            color: '#C9A84C',
            fontFamily: 'var(--font-body)',
            textDecoration: 'none',
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            fontWeight: 600,
            transition: 'background 0.2s ease, border-color 0.2s ease',
          }}
        >
          Get similar results →
        </Link>
      </div>
    </motion.div>
  )
}

export default function CaseStudies() {
  return (
    <section
      className="section"
      style={{ borderTop: '1px solid rgba(255,255,255,0.04)', background: '#000000' }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="space-y-6">
          {CASES.map((cs, i) => (
            <CaseCard key={cs.id} cs={cs} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
