'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SparklesCore } from '@/components/ui/sparkles'
import { useEffect, useState } from 'react'

function WordFade({
  text,
  delay = 0,
  className,
  style,
}: {
  text: string
  delay?: number
  className?: string
  style?: React.CSSProperties
}) {
  return (
    <span className={className} style={style}>
      {text.split(' ').map((word, i) => (
        <span key={i} style={{ display: 'inline-block', overflow: 'hidden', marginRight: '0.28em' }}>
          <motion.span
            style={{ display: 'inline-block' }}
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: 0.9,
              delay: delay + i * 0.15,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

export default function Hero() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 })
  const [parallax, setParallax] = useState({ x: 0, y: 0 })
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const onMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    setMouse({ x: e.clientX, y: e.clientY })
    const cx = window.innerWidth / 2
    const cy = window.innerHeight / 2
    const px = (e.clientX - cx) / window.innerWidth - 0.5
    const py = (e.clientY - cy) / window.innerHeight - 0.5
    setParallax({ x: px * 20, y: py * 10 })
  }

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden px-4 sm:px-6"
      style={{ background: '#000000' }}
      onMouseMove={onMouseMove}
    >
      {/* Video background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: 0,
        }}
      >
        <source
          src="https://cdn.coverr.co/videos/coverr-typing-on-a-laptop-in-a-dark-room-7780/1080p.mp4"
          type="video/mp4"
        />
      </video>

      {/* Video overlay gradient */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(to bottom, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.85) 60%, #000000 100%)',
          zIndex: 1,
        }}
      />

      {/* Floating orbs — desktop only (performance) */}
      <div className="absolute inset-0 pointer-events-none hidden md:block" style={{ zIndex: 2 }}>
        <motion.div
          animate={{ y: [0, -30, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            width: 600,
            height: 600,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 65%)',
            filter: 'blur(80px)',
            top: '-10%',
            left: '-5%',
          }}
        />
        <motion.div
          animate={{ y: [0, 25, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          style={{
            position: 'absolute',
            width: 500,
            height: 500,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(201,168,76,0.04) 0%, transparent 65%)',
            filter: 'blur(100px)',
            top: '30%',
            right: '-10%',
          }}
        />
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut', delay: 5 }}
          style={{
            position: 'absolute',
            width: 400,
            height: 400,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,255,255,0.02) 0%, transparent 65%)',
            filter: 'blur(70px)',
            bottom: '10%',
            left: '40%',
          }}
        />
      </div>

      {/* Parallax sparkles layer — desktop only */}
      <div
        className="absolute inset-0 pointer-events-none hidden sm:block"
        style={{
          transform: `translateX(${parallax.x}px) translateY(${parallax.y}px)`,
          transition: 'transform 0.1s linear',
          zIndex: 3,
        }}
      >
        <SparklesCore
          id="hero-sparkles"
          background="transparent"
          minSize={0.3}
          maxSize={1.0}
          particleDensity={40}
          particleColor="#C9A84C"
          speed={0.6}
          className="w-full h-full"
        />
      </div>

      {/* Mouse spotlight — desktop only */}
      <div
        className="absolute pointer-events-none hidden md:block"
        style={{
          width: 700,
          height: 700,
          borderRadius: '50%',
          background:
            'radial-gradient(circle at center, rgba(201,168,76,0.04) 0%, transparent 70%)',
          left: mouse.x - 350,
          top: mouse.y - 350,
          zIndex: 4,
          transition: 'left 0.05s linear, top 0.05s linear',
        }}
      />

      {/* Radial vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 70% at 50% 50%, transparent 0%, #000000 100%)',
          zIndex: 5,
        }}
      />

      {/* Content */}
      <div className="relative flex flex-col items-center w-full max-w-4xl" style={{ zIndex: 10 }}>
        {/* Badge */}
        <motion.div
          className="mb-6 sm:mb-8"
          initial={{ opacity: 0, scale: 0.8, filter: 'blur(4px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <span
            className="inline-flex items-center gap-2 px-4 py-2 text-xs tracking-[0.2em] uppercase font-body"
            style={{
              background: 'rgba(201,168,76,0.1)',
              border: '1px solid rgba(201,168,76,0.2)',
              color: '#C9A84C',
              borderRadius: '2px',
            }}
          >
            B2B AI SYSTEMS
          </span>
        </motion.div>

        {/* Headline — fluid font size from mobile to desktop */}
        <h1
          className="mb-4 font-display"
          style={{
            fontSize: 'clamp(2.4rem, 7vw, 9rem)',
            fontWeight: 300,
            lineHeight: 1.05,
            color: '#ffffff',
            letterSpacing: '-0.01em',
          }}
        >
          <WordFade text="Your business." delay={0.4} />
          <br />
          <em style={{ fontStyle: 'italic', color: 'rgba(255,255,255,0.45)' }}>
            <WordFade text="Without the busywork." delay={0.7} />
          </em>
        </h1>

        {/* Gold shimmer line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 1.3, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-xs sm:max-w-sm md:max-w-md"
          style={{
            height: '1px',
            background: 'linear-gradient(to right, transparent, #C9A84C, rgba(201,168,76,0.2))',
            transformOrigin: 'left',
            marginBottom: '20px',
          }}
        />

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.4 }}
          className="mb-8 sm:mb-10 max-w-sm sm:max-w-md body-lg px-2 sm:px-0"
          style={{ color: 'rgba(255,255,255,0.4)' }}
        >
          We build AI systems that replace repetitive work and unlock growth —
          without adding headcount.
        </motion.p>

        {/* CTAs — stack on mobile, row on sm+ */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.6 }}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto"
        >
          <Link
            href="/contact"
            className="hero-cta-primary group inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 text-sm font-semibold font-body min-h-[44px]"
            style={{
              background: '#C9A84C',
              color: '#000000',
              borderRadius: '2px',
            }}
          >
            Book a 15-min call
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>

          <Link
            href="/how-it-works"
            className="hero-cta-secondary inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3.5 text-sm font-medium font-body min-h-[44px]"
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              color: 'rgba(255,255,255,0.45)',
              borderRadius: '2px',
            }}
          >
            See how it works
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: scrolled ? 0 : 1 }}
        transition={{ duration: 0.6, delay: scrolled ? 0 : 2.5 }}
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ color: 'rgba(255,255,255,0.18)', zIndex: 20, pointerEvents: 'none' }}
      >
        <span
          style={{
            fontSize: '9px',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            fontFamily: 'var(--font-body)',
          }}
        >
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.7, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            width: 1,
            height: 28,
            background: 'linear-gradient(to bottom, rgba(201,168,76,0.6), transparent)',
          }}
        />
      </motion.div>
    </section>
  )
}
