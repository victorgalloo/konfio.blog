import Image from 'next/image'
import Link from 'next/link'
import FloatingHelpCTA from '@/components/FloatingHelpCTA'
import BlogSection from '@/components/BlogSection'
import VideoSlot from '@/components/VideoSlot'

const solutions = [
  {
    title: 'Crédito empresarial',
    description: 'Obtén financiamiento flexible para hacer crecer tu empresa con respuesta rápida y asesoría personalizada.',
    href: '/credito/',
  },
  {
    title: 'Tarjeta empresarial',
    description: 'Administra los gastos de tu negocio con controles en tiempo real y beneficios exclusivos para tu equipo.',
    href: '/tarjetas/',
  },
  {
    title: 'Terminales de pago',
    description: 'Acepta pagos en cualquier lugar con terminales inteligentes y soporte dedicado para tus operaciones diarias.',
    href: '/pagos/terminales/',
  },
]

const highlights = [
  {
    value: '+60,000',
    label: 'Empresas impulsadas',
  },
  {
    value: '$1,000 MDP',
    label: 'Colocados en soluciones de crédito',
  },
  {
    value: '48 horas',
    label: 'Tiempo promedio de respuesta',
  },
]

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <FloatingHelpCTA />
      <main className="flex-grow">
        

        {/* Sección de "Videos destacados" removida por solicitud */}

        {/* Konfío para Mayoristas - seccion completa de la página de industria */}
        <section id="mayoreo" className="relative bg-white">
          <div className="pointer-events-none absolute inset-x-0 top-[-140px] -z-10 h-[360px] bg-gradient-to-r from-blue-200/40 via-transparent to-transparent blur-3xl" />
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="grid items-start gap-10 lg:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-blue-600">KONFÍO PARA MAYORISTAS</p>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">Escala tu negocio</h2>
                <p className="mt-4 text-base text-slate-600">
                  ¡Crece tus ventas ofreciendo precios competitivos! Obtén hasta 5 millones para garantizar un suministro
                  constante y variado de productos.
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                    <Image src="/images/icon-invoice.svg" alt="Conciliación de facturas" width={32} height={32} unoptimized />
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Concilia facturas de proveedores</p>
                      <p className="mt-1 text-sm text-slate-600">Centraliza y concilia tus pagos para mantener control.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                    <Image src="/images/icon-spei.svg" alt="Transferencia SPEI" width={32} height={32} unoptimized />
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Paga con Transferencia SPEI</p>
                      <p className="mt-1 text-sm text-slate-600">Liquida compras con transferencias rápidas y seguras.</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="https://konfio.mx/mi/registro/?utm_source=offline&utm_medium=kam&utm_campaign=kam_cdmx_vajg"
                    className="inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
                  >
                    Crear tu cuenta
                  </Link>
                  <Link
                    href="http://api.whatsapp.com/send?phone=524779083304"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full border border-blue-600 px-6 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
                  >
                    Habla con un asesor
                  </Link>
                </div>
              </div>

              <div className="space-y-5">
                <div className="relative overflow-hidden rounded-[2rem] bg-slate-100 shadow-[0_35px_120px_-45px_rgba(15,23,42,0.5)]">
                  <Image
                    src="/images/mayoreo-hero.svg"
                    alt="Mayoristas escalando su operación con Konfío"
                    width={640}
                    height={420}
                    priority
                    unoptimized
                    className="h-auto w-full object-cover"
                  />
                  <div className="absolute right-4 top-4 rounded-full bg-slate-900/80 px-4 py-2 text-xs font-medium text-white backdrop-blur">
                    Para negocios mayoristas
                  </div>
                </div>
                <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
                  <figure className="flex items-start gap-4">
                    <Image src="/images/testimonial-user.svg" alt="Cliente Konfío" width={48} height={48} className="shrink-0" unoptimized />
                    <figcaption className="space-y-2">
                      <blockquote className="text-slate-700">
                        <p>
                          "Estaba en un punto en que no sabía si iba a poder operar o no, pero subí mi información y ese día me
                          depositaron y no sabes el aire que me dio ese financiamiento"
                        </p>
                      </blockquote>
                      <p className="text-sm font-semibold text-slate-900">CARLOS PACHECO, MERQ</p>
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>

            <div className="mt-14 border-t border-slate-100 pt-10">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight text-slate-950">Crece con Konfío</h3>
                  <p className="mt-2 text-sm text-slate-600">
                    Crédito empresarial, tarjeta y terminales para impulsar tu operación mayorista.
                  </p>
                </div>
                <Link
                  href="https://konfio.mx/mi/registro/?utm_source=offline&utm_medium=kam&utm_campaign=kam_cdmx_vajg"
                  className="inline-flex w-fit items-center justify-center rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-600 hover:text-blue-600"
                >
                  Crear tu cuenta
                </Link>
              </div>

              <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <div className="flex h-full flex-col justify-between rounded-3xl border border-slate-100 p-6 shadow-sm">
                  <div>
                    <h4 className="text-lg font-semibold text-slate-900">Crédito Empresarial</h4>
                    <p className="mt-2 text-sm text-slate-600">
                      Sobre el Crédito Empresarial, simula tu crédito y conoce intereses y comisiones.
                    </p>
                  </div>
                  <Link href="/credito/" className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-semibold text-blue-600 transition hover:text-blue-700">
                    Descubrir más
                    <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M3.5 8h9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M8.5 3.5 13 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                </div>
                <div className="flex h-full flex-col justify-between rounded-3xl border border-slate-100 p-6 shadow-sm">
                  <div>
                    <h4 className="text-lg font-semibold text-slate-900">Tarjeta Empresarial</h4>
                    <p className="mt-2 text-sm text-slate-600">
                      Controla gastos, transfiere por SPEI, paga impuestos y servicios.
                    </p>
                  </div>
                  <Link href="/tarjetas/" className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-semibold text-blue-600 transition hover:text-blue-700">
                    Descubrir más
                    <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M3.5 8h9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M8.5 3.5 13 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                </div>
                <div className="flex h-full flex-col justify-between rounded-3xl border border-slate-100 p-6 shadow-sm">
                  <div>
                    <h4 className="text-lg font-semibold text-slate-900">Terminales de Pago</h4>
                    <p className="mt-2 text-sm text-slate-600">Conoce nuestras terminales, centro educativo y ayuda.</p>
                  </div>
                  <Link href="/pagos/terminales/" className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-semibold text-blue-600 transition hover:text-blue-700">
                    Descubrir más
                    <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M3.5 8h9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M8.5 3.5 13 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <VideoSlot title="Cómo funciona Konfío" videoId="JZWxV-2J8J0" />

        {/* Hero general movido debajo del nuevo hero de Mayoreo */}
        <section className="bg-gradient-to-br from-blue-700 via-blue-600 to-blue-500 text-white">
          <div className="mx-auto flex max-w-6xl flex-col gap-12 px-4 py-20 sm:px-6 lg:px-8 lg:flex-row lg:items-center">
            <div className="lg:w-3/5">
              <span className="rounded-full bg-white/15 px-4 py-1 text-sm font-medium tracking-wide uppercase text-blue-100">
                Crédito, tarjetas y terminales para PyMEs mexicanas
              </span>
              <h2 className="mt-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
                Finanzas ágiles para que tu negocio crezca sin fricciones
              </h2>
              <p className="mt-6 max-w-2xl text-lg text-blue-100">
                En Konfío encontrarás soluciones diseñadas para que administres, financies y cobres mejor. Todo desde un mismo
                lugar y con expertos que te acompañan en cada paso.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="https://konfio.mx/mi/registro/?utm_source=offline&utm_medium=kam&utm_campaign=kam_cdmx_vajg"
                  className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-blue-700 shadow-sm transition hover:bg-blue-100"
                >
                  Crear tu cuenta
                </Link>
                <Link
                  href="http://api.whatsapp.com/send?phone=524779083304"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-white/60 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Habla con un asesor
                </Link>
              </div>
            </div>
            <div className="grid w-full gap-6 rounded-3xl bg-white/10 p-8 backdrop-blur lg:w-2/5">
              <h3 className="text-lg font-semibold text-white/90">¿Por qué Konfío?</h3>
              <ul className="space-y-4 text-sm text-blue-100">
                <li className="rounded-2xl bg-white/10 p-4">
                  <p className="font-semibold text-white">Sin complicaciones</p>
                  <p>Aplica en minutos y recibe una respuesta rápida desde nuestra plataforma.</p>
                </li>
                <li className="rounded-2xl bg-white/10 p-4">
                  <p className="font-semibold text-white">Soluciones integrales</p>
                  <p>Centraliza tu crédito, tarjeta y cobros para tener visibilidad total del flujo de efectivo.</p>
                </li>
                <li className="rounded-2xl bg-white/10 p-4">
                  <p className="font-semibold text-white">Acompañamiento experto</p>
                  <p>Contamos con especialistas que te guían para aprovechar al máximo cada solución.</p>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <VideoSlot title="Historia de clientes" videoId="enp74rdvPuk" />

        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-6 rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-100">
            <div className="grid gap-6 lg:grid-cols-3">
              {highlights.map((highlight) => (
                <div key={highlight.label} className="rounded-2xl bg-slate-50 p-6">
                  <p className="text-3xl font-bold text-blue-700">{highlight.value}</p>
                  <p className="mt-2 text-sm text-slate-600">{highlight.label}</p>
                </div>
              ))}
            </div>
            <p className="text-sm text-slate-500">
              *Datos basados en la experiencia de nuestros clientes y resultados históricos. Los tiempos de respuesta pueden variar
              dependiendo de la evaluación de cada negocio.
            </p>
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <h2 className="text-3xl font-semibold tracking-tight text-slate-950">Soluciones que se adaptan a tu etapa</h2>
                <p className="mt-3 max-w-2xl text-base text-slate-600">
                  Desde capital de trabajo hasta herramientas de cobro, elige la opción que mejor se ajuste a tus planes de
                  crecimiento.
                </p>
              </div>
              <Link
                href="https://konfio.mx/mi/registro/?utm_source=offline&utm_medium=kam&utm_campaign=kam_cdmx_vajg"
                className="inline-flex items-center justify-center rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-600 hover:text-blue-600"
              >
                Crear tu cuenta
              </Link>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {solutions.map((solution) => (
                <div key={solution.title} className="flex h-full flex-col justify-between rounded-3xl border border-slate-100 p-6 shadow-sm">
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900">{solution.title}</h3>
                    <p className="mt-3 text-sm text-slate-600">{solution.description}</p>
                  </div>
                  <Link
                    href={solution.href}
                    className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-semibold text-blue-600 transition hover:text-blue-700"
                  >
                    Descubrir más
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M3.5 8h9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      <path
                        d="M8.5 3.5 13 8l-4.5 4.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Sección de más vistos removida por solicitud */}

        <section className="bg-slate-900 py-16 text-white">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 md:grid-cols-2 md:items-center">
              <div>
                <h2 className="text-3xl font-semibold tracking-tight">Potencia el flujo de efectivo de tu negocio</h2>
                <p className="mt-4 text-base text-slate-200">
                  Consolida información financiera, controla gastos y accede a capital cuando lo necesites. Con Konfío tienes una
                  plataforma pensada para la realidad de los negocios mexicanos.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-white/10 p-5">
                  <p className="text-sm uppercase tracking-wide text-blue-200">Gestión</p>
                  <p className="mt-3 text-lg font-semibold">Controla tus gastos</p>
                  <p className="mt-2 text-sm text-slate-100">Configura límites, categorías y reportes para cada área.</p>
                </div>
                <div className="rounded-3xl bg-white/10 p-5">
                  <p className="text-sm uppercase tracking-wide text-blue-200">Cobranza</p>
                  <p className="mt-3 text-lg font-semibold">Acepta pagos al instante</p>
                  <p className="mt-2 text-sm text-slate-100">Con terminales inteligentes y conciliación automática.</p>
                </div>
                <div className="rounded-3xl bg-white/10 p-5">
                  <p className="text-sm uppercase tracking-wide text-blue-200">Capital</p>
                  <p className="mt-3 text-lg font-semibold">Financiamiento flexible</p>
                  <p className="mt-2 text-sm text-slate-100">Solicita crédito según tus proyectos y flujo de ventas.</p>
                </div>
                <div className="rounded-3xl bg-white/10 p-5">
                  <p className="text-sm uppercase tracking-wide text-blue-200">Soporte</p>
                  <p className="mt-3 text-lg font-semibold">Acompañamiento experto</p>
                  <p className="mt-2 text-sm text-slate-100">Recibe asesoría personalizada para aprovechar cada producto.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sección de "Testimonios y demostraciones" removida por solicitud */}

        {/* Blog antes del footer */}
        <BlogSection />
      </main>
    </div>
  )
}

