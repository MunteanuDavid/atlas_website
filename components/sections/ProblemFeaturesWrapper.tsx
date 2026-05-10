'use client'

import { useRef } from 'react'
import ProblemSection from './ProblemSection'
import FeaturesSection from './FeaturesSection'
import FloatingThreads from '@/components/FloatingThreads'

export default function ProblemFeaturesWrapper() {
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <div ref={containerRef} className="relative" style={{ overflow: 'visible' }}>
      <FloatingThreads containerRef={containerRef} />
      <ProblemSection />
      <FeaturesSection />
    </div>
  )
}
