'use client'

import React, { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

interface Props {
  text: string
  className?: string
  style?: React.CSSProperties
  delay?: number
  speed?: number
  onDone?: () => void
}

export default function Typewriter({ text, className, style, delay = 0, speed = 30, onDone }: Props) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!inView) return
    let i = 0
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        setDisplayed(text.slice(0, i + 1))
        i++
        if (i >= text.length) {
          clearInterval(interval)
          setDone(true)
          onDone?.()
        }
      }, speed)
      return () => clearInterval(interval)
    }, delay * 1000)
    return () => clearTimeout(timer)
  }, [inView, text, delay, speed, onDone])

  return (
    <span ref={ref} className={className} style={style}>
      {displayed}
      {!done && (
        <span className="cursor-blink ml-0.5 inline-block w-[2px] h-[0.85em] bg-current align-middle" />
      )}
    </span>
  )
}
