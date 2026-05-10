'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

interface GlowButtonProps {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  href?: string
  onClick?: () => void
  className?: string
}

export default function GlowButton({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  className,
}: GlowButtonProps) {
  const base =
    'relative inline-flex items-center justify-center font-medium rounded-xl overflow-hidden transition-all duration-300 cursor-pointer'

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  }

  const variants = {
    primary:
      'bg-accent-blue text-white shadow-lg shadow-accent-blue/25 hover:shadow-accent-blue/40 hover:shadow-xl',
    secondary:
      'bg-transparent border border-accent-blue/30 text-accent-blue-light hover:border-accent-blue/60 hover:bg-accent-blue/5',
    ghost:
      'bg-transparent text-text-secondary hover:text-text-primary',
  }

  const Component = href ? motion.a : motion.button

  return (
    <Component
      href={href}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      className={cn(base, sizes[size], variants[variant], className)}
    >
      {variant === 'primary' && (
        <span className="absolute inset-0 bg-gradient-to-r from-blue-500 to-blue-600 opacity-0 hover:opacity-100 transition-opacity duration-300" />
      )}
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </Component>
  )
}
