import type { Metadata } from 'next'
import Navigation from '@/components/Navigation'
import './globals.css'

export const metadata: Metadata = {
  title: 'WABO DIY - AFH Permit Application Assistant',
  description: 'Complete guide for Phase 1 WABO-ready building compliance for Adult Family Homes in Longview, WA',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Navigation />
        {children}
      </body>
    </html>
  )
}

