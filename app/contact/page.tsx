import Footer from '@/components/Footer'
import ContactForm from '@/components/ContactForm'

export const metadata = {
  title: 'Book a Call — Atlas Scales',
  description: 'Book a free 15-minute AI audit call with the Atlas Scales team.',
}

export default function ContactPage() {
  return (
    <>
      <ContactForm />
      <Footer />
    </>
  )
}
