'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Calendar, CheckCircle } from 'lucide-react'

const businessTypes = ['Marketing Agency', 'Consulting Firm', 'SaaS / Tech', 'E-commerce', 'Other B2B']
const teamSizes = ['1–5', '6–20', '21–50', '50+']
const challenges = [
  'Too much manual work',
  'Leads going cold',
  'Slow reporting',
  'Onboarding bottlenecks',
  'Lack of visibility',
  'All of the above',
]

export default function ContactForm() {
  const [step, setStep] = useState(1)
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    businessType: '',
    teamSize: '',
    challenge: '',
    message: '',
  })

  const update = (key: keyof typeof form, value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="min-h-screen pt-28 pb-20 bg-background relative overflow-hidden flex items-start">
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-radial from-accent-blue/6 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-2xl mx-auto w-full px-6 relative z-10">
        {!submitted ? (
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}>
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-green/10 border border-accent-green/20 text-accent-green-light text-xs font-medium mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-green-light animate-pulse" />
                Free · No commitment
              </div>
              <h1 className="text-3xl md:text-4xl font-black tracking-tighter text-text-primary mb-3">
                Book your free <span className="gradient-text">15-min audit</span>
              </h1>
              <p className="text-text-secondary text-sm leading-relaxed">
                Tell us about your business. We'll come prepared with specific ideas for how AI can
                help you.
              </p>
            </div>

            {/* Step progress */}
            <div className="flex items-center gap-2 mb-8">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center gap-2 flex-1">
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold transition-all duration-300 ${
                      s <= step
                        ? 'bg-accent-blue text-white'
                        : 'bg-surface-2 border border-white/10 text-text-muted'
                    }`}
                  >
                    {s}
                  </div>
                  {s < 3 && (
                    <div
                      className={`flex-1 h-0.5 transition-all duration-500 ${
                        s < step ? 'bg-accent-blue' : 'bg-white/[0.07]'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-medium text-text-secondary mb-1.5 block">
                        Your name *
                      </label>
                      <input
                        required
                        value={form.name}
                        onChange={(e) => update('name', e.target.value)}
                        placeholder="Alex Smith"
                        className="w-full px-4 py-3 rounded-xl bg-surface border border-white/[0.07] text-text-primary text-sm placeholder:text-text-muted focus:outline-none focus:border-accent-blue/40 focus:bg-surface/80 transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-medium text-text-secondary mb-1.5 block">
                        Email *
                      </label>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => update('email', e.target.value)}
                        placeholder="alex@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-surface border border-white/[0.07] text-text-primary text-sm placeholder:text-text-muted focus:outline-none focus:border-accent-blue/40 transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-text-secondary mb-1.5 block">
                      Company name *
                    </label>
                    <input
                      required
                      value={form.company}
                      onChange={(e) => update('company', e.target.value)}
                      placeholder="Acme Corp"
                      className="w-full px-4 py-3 rounded-xl bg-surface border border-white/[0.07] text-text-primary text-sm placeholder:text-text-muted focus:outline-none focus:border-accent-blue/40 transition-all"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => form.name && form.email && form.company && setStep(2)}
                    className="w-full py-3.5 rounded-xl bg-accent-blue hover:bg-blue-500 text-white text-sm font-semibold transition-all flex items-center justify-center gap-2 group"
                  >
                    Continue <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-5"
                >
                  <div>
                    <label className="text-xs font-medium text-text-secondary mb-3 block">
                      Business type
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {businessTypes.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => update('businessType', t)}
                          className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all ${
                            form.businessType === t
                              ? 'bg-accent-blue text-white border border-accent-blue'
                              : 'bg-surface border border-white/[0.07] text-text-secondary hover:border-white/15'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-text-secondary mb-3 block">
                      Team size
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {teamSizes.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => update('teamSize', s)}
                          className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all ${
                            form.teamSize === s
                              ? 'bg-accent-blue text-white border border-accent-blue'
                              : 'bg-surface border border-white/[0.07] text-text-secondary hover:border-white/15'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="flex-1 py-3.5 rounded-xl bg-surface border border-white/[0.07] text-text-secondary text-sm font-medium hover:border-white/15 transition-all"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="flex-1 py-3.5 rounded-xl bg-accent-blue hover:bg-blue-500 text-white text-sm font-semibold transition-all flex items-center justify-center gap-2 group"
                    >
                      Continue <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-5"
                >
                  <div>
                    <label className="text-xs font-medium text-text-secondary mb-3 block">
                      Biggest challenge right now?
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {challenges.map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => update('challenge', c)}
                          className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all ${
                            form.challenge === c
                              ? 'bg-accent-blue text-white border border-accent-blue'
                              : 'bg-surface border border-white/[0.07] text-text-secondary hover:border-white/15'
                          }`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-text-secondary mb-1.5 block">
                      Anything else we should know?
                    </label>
                    <textarea
                      value={form.message}
                      onChange={(e) => update('message', e.target.value)}
                      placeholder="Tell us more about your situation..."
                      rows={3}
                      className="w-full px-4 py-3 rounded-xl bg-surface border border-white/[0.07] text-text-primary text-sm placeholder:text-text-muted focus:outline-none focus:border-accent-blue/40 transition-all resize-none"
                    />
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="flex-1 py-3.5 rounded-xl bg-surface border border-white/[0.07] text-text-secondary text-sm font-medium hover:border-white/15 transition-all"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-3.5 rounded-xl bg-accent-blue hover:bg-blue-500 text-white text-sm font-semibold transition-all flex items-center justify-center gap-2 group shadow-xl shadow-accent-blue/25"
                    >
                      <Calendar className="w-4 h-4" />
                      Book my free call
                    </button>
                  </div>

                  <p className="text-center text-text-muted text-xs">
                    We'll respond within 24 hours to confirm your slot.
                  </p>
                </motion.div>
              )}
            </form>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-center py-20"
          >
            <div className="w-16 h-16 rounded-full bg-accent-green/15 border-2 border-accent-green/30 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-accent-green-light" />
            </div>
            <h2 className="text-2xl font-black text-text-primary tracking-tight mb-3">
              You're on the list.
            </h2>
            <p className="text-text-secondary text-sm leading-relaxed max-w-sm mx-auto">
              We'll reach out within 24 hours to confirm your free audit call.{' '}
              <span className="text-text-primary">Come prepared to show us your biggest bottleneck.</span>
            </p>
          </motion.div>
        )}
      </div>
    </section>
  )
}
