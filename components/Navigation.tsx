'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { KonfioWordmark } from './Logo'

type NavChild = { label: string; href: string }
type NavItem = {
  label: string
  href?: string
  external?: boolean
  children?: NavChild[]
}

const navItems: NavItem[] = [
  {
    label: 'Productos',
    children: [
      { label: 'Crédito Empresarial', href: '/credito/' },
      { label: 'Tarjeta Empresarial', href: '/tarjetas/' },
      { label: 'Terminales de Pago', href: '/pagos/terminales/' },
    ],
  },
  {
    label: 'Simulador de crédito',
    href: '/credito/simulador/',
  },
  {
    label: 'Secciones',
    children: [
      { label: 'Mayoristas', href: '/#mayoreo' },
      { label: 'Cómo funciona', href: '/#como-funciona' },
      { label: 'Soluciones', href: '/#soluciones' },
      { label: 'Blog en portada', href: '/#blog' },
    ],
  },
  {
    label: 'Industrias',
    children: [
      { label: 'Construcción', href: '/industrias/construccion/' },
      { label: 'Servicios profesionales', href: '/industrias/servicios-profesionales/' },
      { label: 'Mayoristas', href: '/industrias/mayoreo/' },
      { label: 'Ver todas las industrias', href: '/industrias/' },
    ],
  },
  {
    label: 'Blog',
    href: '/blog',
  },
  {
    label: 'Sobre Konfío',
    children: [
      { label: 'Conócenos', href: '/conocenos/que-es-konfio/' },
      { label: 'Trabaja en Konfío', href: '/vacantes/' },
      { label: 'Centro de ayuda', href: '/centro-de-ayuda/' },
    ],
  },
]

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState<Record<string, boolean>>({})

  const desktopItems = useMemo(() => navItems, [])

  const toggleMobileSection = (label: string) => {
    setMobileOpen((prev) => ({ ...prev, [label]: !prev[label] }))
  }

  const closeMenus = () => {
    setOpenDropdown(null)
    setIsMenuOpen(false)
  }

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-100 bg-white/90 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Link href="/" aria-label="Inicio" className="block">
              <KonfioWordmark className="h-7 w-auto text-slate-900" />
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {desktopItems.map((item) => {
              const hasChildren = Boolean(item.children)
              if (!hasChildren && item.href) {
                const linkProps = item.external
                  ? { href: item.href, target: '_blank', rel: 'noopener noreferrer' as const }
                  : { href: item.href }

                return (
                  <Link
                    key={item.label}
                    {...linkProps}
                    className="text-sm font-medium text-slate-700 transition-colors hover:text-blue-600 hover:underline underline-offset-4 decoration-2 decoration-blue-600/50"
                  >
                    {item.label}
                  </Link>
                )
              }

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    className="flex items-center gap-2 text-sm font-medium text-slate-700 transition-colors hover:text-blue-600"
                    onFocus={() => setOpenDropdown(item.label)}
                    onBlur={() => setOpenDropdown(null)}
                    type="button"
                  >
                    <span>{item.label}</span>
                    <span className={`transition-transform ${openDropdown === item.label ? 'rotate-180 text-blue-600' : ''}`}>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10.5 3.81 6.199 8.113a.3.3 0 0 1-.426 0L1.472 3.81" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </button>

                  {openDropdown === item.label && item.children && (
                    <div className="absolute left-0 mt-3 min-w-[220px] rounded-2xl border border-slate-100 bg-white p-4 shadow-xl origin-top-left motion-safe:animate-scale-in">
                      <ul className="space-y-3 text-sm text-slate-600">
                        {item.children.map((child) => (
                          <li key={child.label}>
                            <Link
                              href={child.href}
                              className="block rounded-lg px-2 py-2 transition-colors hover:bg-blue-50 hover:text-blue-700"
                              onClick={closeMenus}
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/centro-de-ayuda/"
              className="text-sm font-medium text-blue-600 transition-colors hover:text-blue-700"
            >
              Ayuda
            </Link>
            <Link
              href="/mi/login"
              className="text-sm font-semibold text-blue-700 underline-offset-4 transition-colors hover:underline"
            >
              Ingresar
            </Link>
            <Link
              href="https://konfio.mx/mi/registro/?utm_source=offline&utm_medium=kam&utm_campaign=kam_cdmx_vajg"
              className="rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
            >
              Crear tu cuenta
            </Link>
          </div>

          <button
            className="relative flex h-12 w-12 items-center justify-center md:hidden"
            aria-label="Abrir menú"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            <span
              className={`absolute h-[2px] w-6 origin-center rounded bg-blue-600 transition-transform ${
                isMenuOpen ? 'translate-y-0 rotate-45' : '-translate-y-2'
              }`}
            />
            <span
              className={`absolute h-[2px] w-6 rounded bg-blue-600 transition-opacity ${
                isMenuOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`absolute h-[2px] w-6 origin-center rounded bg-blue-600 transition-transform ${
                isMenuOpen ? 'translate-y-0 -rotate-45' : 'translate-y-2'
              }`}
            />
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white motion-safe:animate-fade-in-up">
          <div className="space-y-2 px-4 py-4">
            {navItems.map((item) => {
              const hasChildren = Boolean(item.children)

              if (!hasChildren && item.href) {
                const linkProps = item.external
                  ? { href: item.href, target: '_blank', rel: 'noopener noreferrer' as const }
                  : { href: item.href }

                return (
                  <Link
                    key={item.label}
                    {...linkProps}
                    className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                )
              }

              return (
                <div key={item.label} className="rounded-lg border border-slate-100">
                  <button
                    className="flex w-full items-center justify-between px-3 py-2 text-left text-sm font-medium text-slate-800"
                    onClick={() => toggleMobileSection(item.label)}
                    type="button"
                  >
                    <span>{item.label}</span>
                    <svg
                      className={`h-4 w-4 transition-transform ${mobileOpen[item.label] ? 'rotate-180' : ''}`}
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M12.5 6 8 10.5 3.5 6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  {mobileOpen[item.label] && item.children && (
                    <ul className="space-y-2 border-t border-slate-100 bg-slate-50 px-3 py-3 text-sm text-slate-700">
                      {item.children.map((child) => (
                        <li key={child.label}>
                          <Link
                            href={child.href}
                            className="block rounded-md px-2 py-2 transition hover:bg-white"
                            onClick={() => setIsMenuOpen(false)}
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )
            })}

            <div className="space-y-2 pt-2">
              <Link
                href="/centro-de-ayuda/"
                className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                onClick={() => setIsMenuOpen(false)}
              >
                Ayuda
              </Link>
              <Link
                href="/mi/login"
                className="block rounded-lg px-3 py-2 text-center text-sm font-semibold text-blue-700"
                onClick={() => setIsMenuOpen(false)}
              >
                Ingresar
              </Link>
              <Link
                href="https://konfio.mx/mi/registro/?utm_source=offline&utm_medium=kam&utm_campaign=kam_cdmx_vajg"
                className="block rounded-full bg-blue-600 px-4 py-3 text-center text-sm font-semibold text-white shadow-sm"
                onClick={() => setIsMenuOpen(false)}
              >
                Crear tu cuenta
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}

