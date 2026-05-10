import Hero from '@/components/Hero'
import ProblemFeaturesWrapper from '@/components/sections/ProblemFeaturesWrapper'
import ProcessSection from '@/components/sections/ProcessSection'
import ResultsSection from '@/components/sections/ResultsSection'
import CTASection from '@/components/sections/CTASection'
import Footer from '@/components/Footer'
import ScrollReveal from '@/components/ui/ScrollReveal'

export default function HomePage() {
  return (
    <>
      <Hero />
      <ScrollReveal direction="up">
        <ProblemFeaturesWrapper />
      </ScrollReveal>
      <ScrollReveal direction="up">
        <ProcessSection />
      </ScrollReveal>
      <ScrollReveal direction="up">
        <ResultsSection />
      </ScrollReveal>
      <ScrollReveal direction="up">
        <CTASection />
      </ScrollReveal>
      <ScrollReveal direction="up">
        <Footer />
      </ScrollReveal>
    </>
  )
}
