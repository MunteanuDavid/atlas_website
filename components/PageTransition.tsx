'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

type Phase = 'covered' | 'revealing' | 'done'

export default function PageTransition() {
  const pathname = usePathname()
  const [phase, setPhase] = useState<Phase>('done')
  const prevPath = useRef(pathname)
  const t1 = useRef<ReturnType<typeof setTimeout>>()
  const t2 = useRef<ReturnType<typeof setTimeout>>()

  useEffect(() => {
    if (pathname === prevPath.current) return
    prevPath.current = pathname

    clearTimeout(t1.current)
    clearTimeout(t2.current)

    setPhase('covered')

    t1.current = setTimeout(() => {
      setPhase('revealing')
    }, 80)

    t2.current = setTimeout(() => {
      setPhase('done')
    }, 980)

    return () => {
      clearTimeout(t1.current)
      clearTimeout(t2.current)
    }
  }, [pathname])

  if (phase === 'done') return null

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: '#000000',
        zIndex: 99998,
        pointerEvents: 'none',
        clipPath: phase === 'covered' ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)',
        transition: phase === 'revealing'
          ? 'clip-path 0.75s cubic-bezier(0.76,0,0.24,1)'
          : 'none',
      }}
    />
  )
}
