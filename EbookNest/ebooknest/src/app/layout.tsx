import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'
import { Toaster } from 'react-hot-toast'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const poppins = Poppins({ 
  subsets: ['latin'], 
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins' 
})

export const metadata: Metadata = {
  title: 'EbookNest - Affordable Digital Textbooks for Students',
  description: 'Access verified eBooks, Test Banks, and Study Guides instantly. Pay with USDT and save up to 80% on textbooks.',
  keywords: 'ebooks, textbooks, study guides, test banks, digital books, student discounts, USDT payments',
  openGraph: {
    title: 'EbookNest - Empowering Students with Affordable Knowledge',
    description: 'Access verified eBooks, Test Banks, and Study Guides instantly — pay with USDT.',
    type: 'website',
    url: 'https://ebooknest.vercel.app',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'EbookNest - Digital Bookstore',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EbookNest - Affordable Digital Textbooks',
    description: 'Access verified eBooks, Test Banks, and Study Guides instantly — pay with USDT.',
    images: ['/twitter-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${poppins.variable} font-inter`}>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <Toaster position="top-right" />
      </body>
    </html>
  )
}