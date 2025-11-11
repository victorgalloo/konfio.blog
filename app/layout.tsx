import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import dynamic from 'next/dynamic'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

const FloatingWhatsAppLazy = dynamic(() => import('@/components/FloatingWhatsApp'), { ssr: false })

export const metadata: Metadata = {
  title: 'Konfío para Mayoristas',
  description: 'Escala tu negocio con Konfío para mayoristas',
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <Navigation />
        {children}
        <Footer />
        <FloatingWhatsAppLazy />
      </body>
    </html>
  )
}


