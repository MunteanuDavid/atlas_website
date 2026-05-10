'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Instagram } from 'lucide-react'

const links = [
  { href: '/', label: 'Home' },
  { href: '/how-it-works', label: 'How it works' },
  { href: '/case-studies', label: 'Case studies' },
  { href: '/about', label: 'About' },
]

function MagneticButton({ children, href }: { children: React.ReactNode; href: string }) {
  const ref = useRef<HTMLAnchorElement>(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  const onMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const cx = r.left + r.width / 2
    const cy = r.top + r.height / 2
    const dx = e.clientX - cx
    const dy = e.clientY - cy
    setOffset({
      x: Math.max(-8, Math.min(8, dx * 0.4)),
      y: Math.max(-8, Math.min(8, dy * 0.4)),
    })
  }

  const onLeave = () => setOffset({ x: 0, y: 0 })

  return (
    <Link
      ref={ref}
      href={href}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="px-4 py-2 text-xs font-semibold font-body transition-all duration-200"
      style={{
        background: '#C9A84C',
        color: '#000000',
        borderRadius: '2px',
        transform: `translate(${offset.x}px, ${offset.y}px)`,
        display: 'inline-block',
      }}
    >
      {children}
    </Link>
  )
}

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    setMounted(true)
    const fn = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => { setOpen(false) }, [pathname])

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={mounted ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled ? 'rgba(0,0,0,0.9)' : 'transparent',
          backdropFilter: scrolled ? 'blur(24px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(201,168,76,0.1)' : '1px solid transparent',
          height: scrolled ? '48px' : '56px',
        }}
      >
        <div className="max-w-5xl mx-auto px-6 h-full flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <img src="/logo.svg" alt="" width={30} height={30} aria-hidden="true" />
            <span
              className="font-display text-sm tracking-wide"
              style={{ color: '#F5F5F0', fontWeight: 400 }}
            >
              Atlas Scales
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="px-3 py-1.5 text-xs font-body font-medium transition-colors duration-200"
                style={{ color: pathname === l.href ? '#C9A84C' : '#666660' }}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Instagram + CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://instagram.com/atlascales"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-2 py-1.5 text-xs font-body font-medium transition-colors duration-200 hover:text-gold"
              style={{ color: '#555550' }}
            >
              <Instagram className="w-3 h-3" />
              <span>@atlascales</span>
            </a>
            <MagneticButton href="/contact">Book a call</MagneticButton>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden w-8 h-8 flex items-center justify-center rounded-sm transition-colors"
            style={{ color: '#666660', background: open ? 'rgba(201,168,76,0.06)' : 'transparent' }}
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed top-14 left-0 right-0 z-40 p-4"
            style={{
              background: 'rgba(0,0,0,0.97)',
              backdropFilter: 'blur(24px)',
              borderBottom: '1px solid rgba(201,168,76,0.1)',
            }}
          >
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="flex items-center px-3 py-3 text-sm font-body font-medium transition-colors"
                style={{ color: pathname === l.href ? '#C9A84C' : '#666660' }}
              >
                {l.label}
              </Link>
            ))}
            <a
              href="https://instagram.com/atlascales"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-3 text-sm font-body font-medium transition-colors"
              style={{ color: '#555550' }}
            >
              <Instagram className="w-4 h-4" />
              @atlascales
            </a>
            <Link
              href="/contact"
              className="mt-2 flex items-center justify-center py-3 text-sm font-semibold font-body"
              style={{
                background: '#C9A84C',
                color: '#000000',
                borderRadius: '2px',
              }}
            >
              Book a call
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
