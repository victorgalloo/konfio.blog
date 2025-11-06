import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import FloatingWhatsApp from '@/components/FloatingWhatsApp'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Konfío para Mayoristas',
  description: 'Escala tu negocio con Konfío para mayoristas',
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
        <FloatingWhatsApp />
      </body>
    </html>
  )
}


