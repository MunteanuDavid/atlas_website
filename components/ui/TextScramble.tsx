'use client'

import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&!?'

interface Props {
  text: string
  className?: string
  delay?: number
  speed?: number
}

export default function TextScramble({ text, className, delay = 0, speed = 0.38 }: Props) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const frameRef = useRef<number>()
  const iterRef = useRef(0)
  const startedRef = useRef(false)

  const scrambled = text
    .split('')
    .map((c) => (c === ' ' ? ' ' : CHARS[Math.floor(Math.random() * CHARS.length)]))
    .join('')

  const [display, setDisplay] = useState(scrambled)

  useEffect(() => {
    if (!inView || startedRef.current) return
    startedRef.current = true
    iterRef.current = 0

    const startAt = performance.now() + delay * 1000

    const tick = (now: number) => {
      if (now < startAt) {
        frameRef.current = requestAnimationFrame(tick)
        return
      }

      const chars = text.split('').map((char, i) => {
        if (char === ' ') return ' '
        if (i < iterRef.current) return char
        return CHARS[Math.floor(Math.random() * CHARS.length)]
      })

      setDisplay(chars.join(''))
      iterRef.current += speed

      if (iterRef.current < text.length) {
        frameRef.current = requestAnimationFrame(tick)
      } else {
        setDisplay(text)
      }
    }

    frameRef.current = requestAnimationFrame(tick)
    return () => { if (frameRef.current) cancelAnimationFrame(frameRef.current) }
  }, [inView, text, delay, speed])

  return (
    <span ref={ref} className={className} aria-label={text}>
      {display}
    </span>
  )
}
