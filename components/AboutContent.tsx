'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Zap, Shield, Target, Heart } from 'lucide-react'

const values = [
  {
    icon: Target,
    title: 'Results over technology',
    body: "We don't care about using the newest AI model. We care about what actually makes your business more money and saves your team time.",
    color: '#3b82f6',
  },
  {
    icon: Shield,
    title: 'Built for durability',
    body: "We don't build demos. We build production systems that run reliably, scale with your team, and are easy for your people to use.",
    color: '#10b981',
  },
  {
    icon: Zap,
    title: 'Speed without shortcuts',
    body: '6 weeks is fast. But we never rush the foundation. Discovery and audit ensure we build the right thing, not just something.',
    color: '#2d6a4f',
  },
  {
    icon: Heart,
    title: 'We win when you win',
    body: "Our business model is simple: if your AI systems aren't delivering measurable results, we're not doing our job.",
    color: '#f59e0b',
  },
]

const team = [
  {
    name: 'Alex Mercer',
    role: 'Founder & AI Architect',
    bio: '10 years building enterprise software. Obsessed with making complex systems simple.',
    avatar: 'AM',
    color: '#3b82f6',
  },
  {
    name: 'Sara Kovač',
    role: 'Head of Operations & Delivery',
    bio: 'Former management consultant. Translates business needs into AI solutions that stick.',
    avatar: 'SK',
    color: '#10b981',
  },
  {
    name: 'Daniel Reeves',
    role: 'Lead AI Engineer',
    bio: 'Built AI systems at scale for Fortune 500s. Now focused on making that power accessible to growing B2B companies.',
    avatar: 'DR',
    color: '#2d6a4f',
  },
]

export default function AboutContent() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })

  return (
    <section ref={ref} className="py-20 bg-background">
      <div className="max-w-5xl mx-auto px-6 space-y-20">
        {/* Mission */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
          className="max-w-3xl"
        >
          <div className="text-text-muted text-xs font-semibold uppercase tracking-widest mb-4">
            Our Mission
          </div>
          <p className="text-2xl md:text-3xl font-bold text-text-primary leading-relaxed">
            We started Atlas Scales because we kept seeing the same pattern: smart, ambitious B2B
            companies{' '}
            <span className="gradient-text">
              buried in manual work that software was supposed to solve
            </span>{' '}
            — but never did.
          </p>
          <p className="mt-5 text-text-secondary text-base leading-relaxed">
            Generic tools create new problems. The real answer is infrastructure that's designed
            specifically for how your business works. That's what we build.
          </p>
        </motion.div>

        {/* Values */}
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-2xl font-black text-text-primary tracking-tight mb-8"
          >
            What we stand for
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.3 + i * 0.08 }}
                className="p-5 rounded-2xl bg-surface border border-white/[0.06]"
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"
                  style={{ background: `${v.color}14`, border: `1px solid ${v.color}22` }}
                >
                  <v.icon className="w-4 h-4" style={{ color: v.color }} />
                </div>
                <h3 className="font-semibold text-text-primary text-sm mb-1.5">{v.title}</h3>
                <p className="text-text-muted text-xs leading-relaxed">{v.body}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-2xl font-black text-text-primary tracking-tight mb-8"
          >
            The people behind the systems
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.4 + i * 0.1 }}
                className="p-6 rounded-2xl bg-surface border border-white/[0.06] flex flex-col gap-4"
              >
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold"
                  style={{ background: `${member.color}20`, color: member.color, border: `2px solid ${member.color}30` }}
                >
                  {member.avatar}
                </div>
                <div>
                  <div className="font-bold text-text-primary text-sm">{member.name}</div>
                  <div className="text-xs font-medium mt-0.5" style={{ color: member.color }}>
                    {member.role}
                  </div>
                </div>
                <p className="text-text-muted text-xs leading-relaxed">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
