import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { LanguageProvider } from '@/lib/i18n'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://stratixsolutions.us'),
  title: {
    default: 'Stratix Solutions — The operating system of Eminat Group Holding',
    template: '%s · Stratix Solutions',
  },
  description:
    'One operating system to run marketing, billing, HR, medical, research and more — built by Eminat Group Holding.',
  openGraph: {
    title: 'Stratix Solutions — The operating system of Eminat Group Holding',
    description:
      'One operating system to run marketing, billing, HR, medical, research and more.',
    url: 'https://stratixsolutions.us',
    siteName: 'Stratix Solutions',
    locale: 'en_US',
    alternateLocale: ['es_EC'],
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body>
        <LanguageProvider>
          <Navbar />
          <main className="min-h-[60vh]">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  )
}
