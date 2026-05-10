'use client'

import { motion } from 'framer-motion'

interface PageHeroProps {
  badge: string
  title: string
  titleAccent: string
  subtitle: string
}

export default function PageHero({ badge, title, titleAccent, subtitle }: PageHeroProps) {
  return (
    <section className="pt-28 pb-16" style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
      <div className="max-w-3xl mx-auto px-6">
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-xs font-semibold tracking-widest uppercase"
          style={{ color: '#35354a' }}
        >
          {badge}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="heading-xl mt-5"
        >
          {title}
          <br />
          <span style={{ color: 'rgba(237,237,237,0.4)' }}>{titleAccent}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.18 }}
          className="body-lg mt-5 max-w-lg"
        >
          {subtitle}
        </motion.p>
      </div>
    </section>
  )
}
