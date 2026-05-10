'use client'

import { useEffect, useRef, useState } from 'react'

export default function Cursor() {
  return null
  // eslint-disable-next-line no-unreachable
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const mousePos = useRef({ x: -100, y: -100 })
  const ringPos = useRef({ x: -100, y: -100 })
  const rafRef = useRef<number>(0)
  const [hovering, setHovering] = useState(false)
  const [pressing, setPressing] = useState(false)
  const [active, setActive] = useState(false)

  useEffect(() => {
    // Only activate on hover-capable devices
    if (window.matchMedia('(hover: none)').matches) return

    setActive(true)

    const onMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY }
    }

    const onOver = (e: MouseEvent) => {
      const target = e.target as Element
      const isInteractive = target.closest('a, button, [role="button"]')
      setHovering(!!isInteractive)
    }

    const onDown = () => setPressing(true)
    const onUp = () => setPressing(false)

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseover', onOver)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)

    const loop = () => {
      const dot = dotRef.current
      const ring = ringRef.current
      if (dot && ring) {
        // Dot snaps instantly
        dot.style.transform = `translate(${mousePos.current.x - 4}px, ${mousePos.current.y - 4}px) scale(${pressing ? 0.7 : 1})`

        // Ring lerps
        ringPos.current.x += (mousePos.current.x - ringPos.current.x) * 0.15
        ringPos.current.y += (mousePos.current.y - ringPos.current.y) * 0.15
        ring.style.transform = `translate(${ringPos.current.x - 22}px, ${ringPos.current.y - 22}px) scale(${hovering ? 1.6 : 1})`
      }
      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      cancelAnimationFrame(rafRef.current)
    }
  }, [hovering, pressing])

  if (!active) return null

  return (
    <>
      {/* Dot */}
      <div
        ref={dotRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 8,
          height: 8,
          borderRadius: '50%',
          backgroundColor: '#C9A84C',
          pointerEvents: 'none',
          zIndex: 9999,
          willChange: 'transform',
          transition: 'transform 0.1s ease',
        }}
      />
      {/* Ring */}
      <div
        ref={ringRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 44,
          height: 44,
          borderRadius: '50%',
          border: '1px solid #C9A84C',
          backgroundColor: hovering ? 'rgba(201,168,76,0.12)' : 'transparent',
          pointerEvents: 'none',
          zIndex: 9999,
          willChange: 'transform',
          transition: 'transform 0.2s ease, background-color 0.2s ease, border-color 0.2s ease',
        }}
      />
    </>
  )
}
