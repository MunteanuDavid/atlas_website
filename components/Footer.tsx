'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { Instagram } from 'lucide-react'

const navLinks = [
  { href: '/how-it-works', label: 'How it works' },
  { href: '/case-studies', label: 'Case studies' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export default function Footer() {
  const sectionRef = useRef<HTMLElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <footer
      ref={sectionRef}
      className="py-12 relative"
      style={{ borderTop: '1px solid rgba(255,255,255,0.04)', background: '#000000' }}
    >
      {/* Gold reveal line */}
      <div
        ref={lineRef}
        style={{
          height: '1px',
          background: 'linear-gradient(to right, transparent, #8A7035, transparent)',
          width: visible ? '100%' : '0%',
          transition: 'width 1.2s ease',
          marginBottom: '40px',
        }}
      />

      <div className="max-w-3xl mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-3"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 0.7s ease 0.2s, transform 0.7s ease 0.2s',
          }}
        >
          <img src="/logo.svg" alt="" width={38} height={38} aria-hidden="true" />
          <span
            className="font-display text-base tracking-wide"
            style={{ color: '#C9A84C', fontWeight: 400 }}
          >
            Atlas Scales
          </span>
        </Link>

        {/* Nav links with stagger */}
        <nav className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {navLinks.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-xs font-body transition-colors duration-200 hover:text-gold"
              style={{
                color: '#444440',
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(12px)',
                transition: `opacity 0.6s ease ${0.3 + i * 0.08}s, transform 0.6s ease ${0.3 + i * 0.08}s, color 0.2s ease`,
                display: 'inline-block',
              }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div
          className="flex flex-col items-end gap-2"
          style={{
            opacity: visible ? 1 : 0,
            transition: 'opacity 0.7s ease 0.7s',
          }}
        >
          <a
            href="https://instagram.com/atlascales"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-body transition-colors duration-200 hover:text-gold"
            style={{ color: '#555550' }}
          >
            <Instagram className="w-3.5 h-3.5" />
            @atlascales
          </a>
          <p className="text-xs font-body" style={{ color: '#444440' }}>
            © {new Date().getFullYear()} Atlas Scales
          </p>
        </div>
      </div>
    </footer>
  )
}
