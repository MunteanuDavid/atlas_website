import Footer from '@/components/Footer'
import PageHero from '@/components/PageHero'
import AboutContent from '@/components/AboutContent'
import CTASection from '@/components/sections/CTASection'

export const metadata = {
  title: 'About — Atlas Scales',
  description: 'We are a team of AI builders and operators obsessed with making B2B companies run better.',
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        badge="Who We Are"
        title="We are builders, not"
        titleAccent="salespeople."
        subtitle="We don't pitch AI. We identify problems, design solutions, and build things that work."
      />
      <AboutContent />
      <CTASection />
      <Footer />
    </>
  )
}
