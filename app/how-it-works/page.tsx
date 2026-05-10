import ProcessSection from '@/components/sections/ProcessSection'
import FeaturesSection from '@/components/sections/FeaturesSection'
import CTASection from '@/components/sections/CTASection'
import Footer from '@/components/Footer'
import PageHero from '@/components/PageHero'

export const metadata = {
  title: 'How It Works — Atlas Scales',
  description: 'Discover how we audit, build, and scale custom AI systems for your B2B business in 6 weeks.',
}

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        badge="The Process"
        title="How we turn chaos into"
        titleAccent="an AI-powered machine."
        subtitle="Six weeks. Full audit. Custom-built AI system. Real results — or we don't get paid."
      />
      <ProcessSection />
      <FeaturesSection />
      <CTASection />
      <Footer />
    </>
  )
}
