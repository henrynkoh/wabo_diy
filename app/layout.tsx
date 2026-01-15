import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Home Search Monitor - 98092',
  description: 'Real-time home listings monitor for zip code 98092',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

