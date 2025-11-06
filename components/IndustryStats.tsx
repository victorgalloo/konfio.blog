import type { ReactNode } from 'react'

export interface IndustryStatCard {
  headline: string
  description: string
  caption?: string
  icon?: ReactNode
}

export interface IndustryStatsProps {
  title: string
  description?: string
  items: IndustryStatCard[]
}

export default function IndustryStats({ title, description, items }: IndustryStatsProps) {
  return (
    <section className="bg-slate-950 py-16 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-blue-300">Resultados reales</p>
          <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>
          {description ? <p className="text-base text-blue-100/80 sm:text-lg">{description}</p> : null}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {items.map((item) => (
            <article
              key={item.headline}
              className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-500/10 via-blue-500/5 to-transparent p-8 shadow-[0_35px_120px_-45px_rgba(15,23,42,0.6)] transition hover:bg-blue-500/15"
            >
              <div className="relative space-y-4">
                <p className="text-4xl font-semibold text-white sm:text-[42px]">{item.headline}</p>
                <p className="text-base text-blue-100/80">{item.description}</p>
                {item.caption ? <p className="text-xs uppercase tracking-[0.3em] text-blue-200/80">{item.caption}</p> : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
