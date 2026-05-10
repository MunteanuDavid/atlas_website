import Footer from '@/components/Footer'
import PageHero from '@/components/PageHero'
import CaseStudies from '@/components/CaseStudies'
import CTASection from '@/components/sections/CTASection'

export const metadata = {
  title: 'Case Studies — Atlas Scales',
  description: 'Real results from B2B companies that automated with Atlas Scales.',
}

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        badge="Proof of Work"
        title="Real businesses."
        titleAccent="Real results."
        subtitle="See how companies like yours removed the bottlenecks and unlocked growth."
      />
      <CaseStudies />
      <CTASection />
      <Footer />
    </>
  )
}
