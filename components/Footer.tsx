import Image from 'next/image'
import Link from 'next/link'
import { KonfioWordmark } from './Logo'
import type { SVGProps } from 'react'

const columns = [
  {
    title: 'Crédito Empresarial',
    links: [
      { label: 'Sobre el Crédito Empresarial', href: '/credito/' },
      { label: 'Simula tu crédito', href: '/credito/simulador/' },
      { label: 'Centro de ayuda', href: '/centro-de-ayuda/credito/' },
      { label: 'Intereses y comisiones', href: '/credito/intereses-y-comisiones/' },
    ],
  },
  {
    title: 'Tarjeta Empresarial',
    links: [
      { label: 'Sobre la Tarjeta Empresarial', href: '/tarjetas/' },
      { label: 'Controla gastos', href: '/tarjetas/control-de-gastos/' },
      { label: 'Transfiere por SPEI', href: '/tarjetas/transferencias-con-tarjeta-de-credito/' },
      { label: 'Paga impuestos y servicios', href: '/tarjetas/pagos-de-impuestos/' },
      { label: 'Promociones', href: '/tarjetas/promociones/' },
      { label: 'Centro de ayuda', href: '/centro-de-ayuda/tarjetas/' },
      { label: 'Intereses y comisiones', href: '/credito/intereses-y-comisiones/' },
    ],
  },
  {
    title: 'Terminales de Pago',
    links: [
      { label: 'Sobre Konfío Pagos', href: '/pagos/' },
      { label: 'Nuestras Terminales de Pago', href: '/pagos/terminales/' },
      { label: 'Centro educativo', href: '/pagos/centro-educativo-nuevos-usuarios/' },
      { label: 'Centro de ayuda', href: '/centro-de-ayuda/pagos/' },
      { label: 'Intereses y comisiones', href: '/credito/intereses-y-comisiones/' },
    ],
  },
  {
    title: 'Nosotros',
    links: [
      { label: 'Conócenos', href: '/conocenos/que-es-konfio/' },
      { label: 'Trabaja en Konfío', href: '/vacantes/' },
      { label: 'Centro de ayuda', href: '/centro-de-ayuda/' },
      {
        label: 'Buzón de ética',
        href: 'https://secure.ethicspoint.com/domain/media/es/gui/82607/index.html',
        external: true,
      },
      { label: 'Contacto', href: '/contacto/' },
    ],
  },
]

const socialLinks = [
  { href: 'https://www.facebook.com/konfio', icon: FacebookIcon, label: 'Facebook' },
  { href: 'https://twitter.com/konfiomx', icon: TwitterIcon, label: 'Twitter' },
  { href: 'https://www.instagram.com/konfio.mx', icon: InstagramIcon, label: 'Instagram' },
  { href: 'https://www.youtube.com/c/konfiomx', icon: YoutubeIcon, label: 'YouTube' },
  {
    href: 'https://www.linkedin.com/company/konfio/mycompany',
    icon: LinkedinIcon,
    label: 'LinkedIn',
  },
]

const legalLinks = [
  { label: 'Avisos de privacidad', href: '/aviso-de-privacidad/' },
  { label: 'Términos y Condiciones', href: '/terminos-y-condiciones/' },
  { label: 'CONDUSEF / Buró de Entidades Financieras', href: '/buro-de-entidades-financieras/' },
]

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white relative">
      <a
        href="https://konfio.mx/mi/registro/?utm_source=offline&utm_medium=kam&utm_campaign=kam_cdmx_vajg"
        aria-label="Ir al registro de Konfío"
        className="absolute inset-0 z-10 pointer-events-none"
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-4">
          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="mb-4 text-lg font-semibold text-white/90">{column.title}</h3>
              <ul className="space-y-3 text-sm text-slate-300">
                {column.links.map((link) => {
                  const className = 'hover:text-white transition-colors'
                  if (link.external) {
                    return (
                      <li key={link.label}>
                        <a href={link.href} target="_blank" rel="noopener noreferrer" className={className}>
                          {link.label}
                        </a>
                      </li>
                    )
                  }
                  return (
                    <li key={link.label}>
                      <Link href={link.href} className={className}>
                        {link.label}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-white/10 pt-10">
          <div className="flex flex-col gap-12 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl space-y-6">
              <KonfioWordmark className="h-10 w-40 text-white" />
              <p className="text-sm text-slate-300">
                Boulevard Manuel Ávila Camacho 137, piso 6 oficina 601, Colonia Polanco V Sección, Alcaldía Miguel Hidalgo,
                C.P 11560, Ciudad de México.
              </p>
              <div>
                <p className="text-sm font-medium text-white/90">Descarga la app</p>
                <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                  <a
                    href="https://apps.apple.com/mx/app/konf%C3%ADo/id1499151815"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex rounded-xl bg-white/5 px-4 py-3 backdrop-blur transition hover:bg-white/10 transform hover:-translate-y-0.5"
                    aria-label="Descargar en App Store"
                  >
                    <Image
                      src="/images/app-store-badge.svg"
                      alt="Disponible en App Store"
                      width={128}
                      height={38}
                      unoptimized
                    />
                  </a>
                  <a
                    href="https://play.google.com/store/apps/details?id=com.konfio.credito&hl=es_MX&gl=US"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex rounded-xl bg-white/5 px-4 py-3 backdrop-blur transition hover:bg-white/10 transform hover:-translate-y-0.5"
                    aria-label="Descargar en Google Play"
                  >
                    <Image
                      src="/images/google-play-badge.svg"
                      alt="Disponible en Google Play"
                      width={128}
                      height={38}
                      unoptimized
                    />
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex gap-5">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="text-white/80 transition hover:text-white"
                  >
                    <social.icon className="h-7 w-7" />
                  </a>
                ))}
              </div>
              <div className="flex flex-col gap-4 text-xs text-white/70 md:flex-row md:flex-wrap">
                {legalLinks.map((link) => (
                  <Link key={link.label} href={link.href} className="hover:text-white">
                    {link.label}
                  </Link>
                ))}
              </div>
              <div className="flex justify-end">
                <Image
                  src="https://cdn.konfio.mx/static/static/2b6926c3d01d12ec64c7dabecbe07fa0/buro_3187fcced6.png"
                  alt="Buró de Entidades Financieras"
                  width={48}
                  height={48}
                />
              </div>
            </div>
          </div>

          <div className="mt-10 space-y-4 text-xs text-white/60">
            <p>
              Red Amigo DAL, Sociedad Anónima Promotora de Inversión de Capital Variable, Sociedad Financiera de Objeto Múltiple,
              Entidad No Regulada (&quot;Konfío&quot;), para su constitución y operación con tal carácter, no requiere de autorización de la
              Secretaría de Hacienda y Crédito Público, no obstante, se encuentra sujeta a la supervisión de la Comisión Nacional
              Bancaria y de Valores, únicamente para efectos de lo dispuesto por el artículo 56 de la Ley General de Organizaciones
              y Actividades Auxiliares del Crédito.
            </p>
            <p>
              Konfío ©. Todos los derechos reservados. Prohibida la reproducción total o parcial del contenido de este sitio.
            </p>
            <p>* Datos obtenidos de análisis realizados por Konfío.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M24 12.073C24 5.446 18.627 0 12 0S0 5.446 0 12.073c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073Z" />
    </svg>
  )
}

function TwitterIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M23.953 4.57a10 10 0 0 1-2.825.775 4.958 4.958 0 0 0 2.163-2.723c-.951.555-2.005.959-3.127 1.184A4.92 4.92 0 0 0 8.98 7.287C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 0 0-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 0 1-2.228-.616v.06a4.923 4.923 0 0 0 3.946 4.827 4.996 4.996 0 0 1-2.212.085 4.936 4.936 0 0 0 4.604 3.417 9.867 9.867 0 0 1-6.102 2.105 10.054 10.054 0 0 1-1.17-.067A13.995 13.995 0 0 0 7.557 21c9.053 0 14-7.496 14-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0 0 24 4.59Z" />
    </svg>
  )
}

function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069Zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324Zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4Zm6.406-11.845a1.44 1.44 0 0 0-1.441 1.44c0 .795.645 1.44 1.441 1.44.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44Z" />
    </svg>
  )
}

function YoutubeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
    </svg>
  )
}

function LinkedinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.063 2.063 0 1 1 0-4.126 2.063 2.063 0 0 1 0 4.126Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
    </svg>
  )
}

