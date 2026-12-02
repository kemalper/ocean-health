import type { Metadata } from 'next'
import { Suspense } from 'react'
import Nav from '@/app/components/Nav'
import Footer from '@/app/components/Footer'
import QuickEnquiry, { QuickEnquiryFallback } from '@/app/components/QuickEnquiry'

export const metadata: Metadata = {
  title: 'Request a Package Quote | Ocean Health & Travel',
  description: 'Five short questions about your treatment, dates and travel, so we can prepare a package quote with our partner hospital in Istanbul.',
  alternates: { canonical: '/quote' },
  robots: { index: false, follow: true },
}

export default function Page() {
  return (
    <div style={{ background: '#FFFFFF', minHeight: '100vh', color: '#14213D', fontFamily: "'Inter',sans-serif" }}>
      <Nav />
      <main style={{ maxWidth: 760, margin: '0 auto', padding: '48px 1.25rem 72px' }}>
        <div style={{ fontSize: 12, letterSpacing: '.12em', textTransform: 'uppercase', color: '#0559F0', fontWeight: 600, marginBottom: '1rem' }}>Package quote</div>
        <h1 style={{ fontFamily: "'DM Serif Display',serif", fontWeight: 400, fontSize: 'clamp(30px,4vw,44px)', lineHeight: 1.1, margin: '0 0 1rem' }}>
          Request a package quote.
        </h1>
        <p style={{ color: '#475569', fontSize: 17, lineHeight: 1.6, maxWidth: 620, margin: '0 0 2rem' }}>
          Five short questions about your treatment, dates and travel. We use your answers to prepare a package quote with our partner hospital. You do not need to upload anything, and this is not a medical consultation.
        </p>
        <Suspense fallback={<QuickEnquiryFallback />}>
          <QuickEnquiry />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
