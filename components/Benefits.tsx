import Image from 'next/image'

export interface IndustryBenefitItem {
  title: string
  description?: string
  icon?: string
}

export interface IndustryBenefitsProps {
  title?: string
  subtitle?: string
  items?: IndustryBenefitItem[]
}

export default function IndustryBenefits({ title, subtitle, items = [] }: IndustryBenefitsProps) {
  if (!title && items.length === 0) {
    return null
  }
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 space-y-3">
          {title ? <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">{title}</h2> : null}
          {subtitle ? <p className="max-w-2xl text-base text-slate-600">{subtitle}</p> : null}
        </div>

        {items.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {items.map((item) => (
              <article
                key={item.title}
                className="flex items-start gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                {item.icon ? (
                  <Image src={item.icon} alt={item.title} width={48} height={48} className="h-12 w-12 object-contain" />
                ) : null}
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                  {item.description ? <p className="mt-1 text-sm text-slate-600">{item.description}</p> : null}
                </div>
              </article>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  )
}


