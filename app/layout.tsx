import type { Metadata } from 'next'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import dynamic from 'next/dynamic'
import './globals.css'
import Navigation from '@/components/Navigation'
import ChatBot from '@/components/ChatBot'
// Cursor disabled — using default browser cursor

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

const PageTransition = dynamic(() => import('@/components/PageTransition'), { ssr: false })

export const metadata: Metadata = {
  title: 'Atlas Scales — AI Systems That Run Your Business',
  description:
    'We build custom AI ecosystems for B2B companies. Audit your business, eliminate inefficiencies, and unlock growth — without adding headcount.',
  keywords: 'AI automation, B2B AI systems, business automation, AI agents, workflow automation, custom AI',
  icons: {
    icon: [{ url: '/logo.svg', type: 'image/svg+xml' }],
  },
  openGraph: {
    title: 'Atlas Scales — AI Systems That Run Your Business',
    description: 'Custom AI ecosystems for B2B companies. We sell results, not software.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable} dark`}>
      <body className="font-body bg-black text-[#F5F5F0] antialiased">
        <PageTransition />
        <Navigation />
        <main>{children}</main>
        <ChatBot />
      </body>
    </html>
  )
}
