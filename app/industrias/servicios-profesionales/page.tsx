import type { Metadata } from 'next'
import Navigation from '@/components/Navigation'
import IndustryHero from '@/components/IndustryHero'
import IndustryBenefits from '@/components/Benefits'
import IndustryTestimonial from '@/components/Testimonial'
import Footer from '@/components/Footer'
import FloatingHelpCTA from '@/components/FloatingHelpCTA'
import { serviciosProfesionalesIndustry } from '@/lib/industries'

export const metadata: Metadata = {
  title: 'Konfío para Servicios Profesionales | Financiamiento Ágil',
  description:
    '¡Crece tu cartera de clientes o trabaja con grandes marcas! Obtén financiamiento ágil para ejecutar proyectos de último momento. Difiere tus compras y establece límites de gasto.',
  openGraph: {
    title: 'Konfío para Servicios Profesionales',
    description:
      '¡Crece tu cartera de clientes o trabaja con grandes marcas! Obtén financiamiento ágil para ejecutar proyectos de último momento.',
    url: 'https://konfio.mx/industrias/servicios-profesionales/',
    type: 'website',
    images: [
      {
        url: 'https://cdn.konfio.mx/static/static/d08a49f9bedbd489a757c859c4024b70/open_graph_agosto_2023_c2f45c581f.png',
        width: 1200,
        height: 630,
        alt: 'Konfío para Servicios Profesionales',
      },
    ],
  },
}

export default function ServiciosProfesionalesPage() {
  const { hero, benefits, testimonial } = serviciosProfesionalesIndustry

  return (
    <div className="flex min-h-screen flex-col">
      <Navigation />
      <FloatingHelpCTA />
      <main className="flex-grow">
        <IndustryHero {...hero} />
        <IndustryBenefits {...benefits} />
        <IndustryTestimonial {...testimonial} />
      </main>
      <Footer />
    </div>
  )
}
