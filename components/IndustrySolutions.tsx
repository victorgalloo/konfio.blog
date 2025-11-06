import Image from 'next/image'
import Link from 'next/link'

export interface IndustrySolutionCard {
  tag: string
  title: string
  description: string
  icon: string
  cta: {
    label: string
    href: string
  }
}

export interface IndustrySolutionsProps {
  title: string
  items: IndustrySolutionCard[]
}

export default function IndustrySolutions({ title, items }: IndustrySolutionsProps) {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-blue-600">Soluciones Konfío</p>
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">{title}</h2>
          <p className="text-base text-slate-600">
            Conecta tu empresa con productos diseñados para responder a las dinámicas del sector construcción.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {items.map((item) => (
            <article
              key={item.title}
              className="flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-[0_35px_120px_-45px_rgba(15,23,42,0.2)] transition hover:-translate-y-1 hover:shadow-blue-200/60"
            >
              <div className="space-y-6">
                <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-700">
                  {item.tag}
                </span>
                <div className="flex items-start gap-4">
                  <Image src={item.icon} alt={item.title} width={56} height={56} className="h-14 w-14 object-contain" />
                  <div className="space-y-3">
                    <h3 className="text-xl font-semibold text-slate-900">{item.title}</h3>
                    <p className="text-sm text-slate-600">{item.description}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <Link
                  href={item.cta.href}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition hover:text-blue-700"
                >
                  {item.cta.label}
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M4 8h8m0 0-3-3m3 3-3 3"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
