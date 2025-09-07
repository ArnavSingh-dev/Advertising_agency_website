import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/app/components/ui/Header'
import Footer from '@/app/components/ui/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Ranjeet Outdoor Advertising | Premier Outdoor Media Solutions',
  description: 'Leading outdoor advertising agency providing innovative billboard, transit, and digital media solutions across multiple cities.',
  keywords: 'outdoor advertising, billboards, transit ads, digital media, hoardings, branding',
  authors: [{ name: 'Ranjeet Outdoor Advertising' }],
  viewport: 'width=device-width, initial-scale=1',
  robots: 'index, follow',
  openGraph: {
    title: 'Ranjeet Outdoor Advertising',
    description: 'Premier outdoor advertising agency with innovative media solutions',
    type: 'website',
    locale: 'en_IN',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  )
}