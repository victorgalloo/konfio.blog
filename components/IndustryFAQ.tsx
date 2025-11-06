export interface IndustryFaqItem {
  question: string
  answer: string[]
}

export interface IndustryFaqProps {
  title: string
  items: IndustryFaqItem[]
}

export default function IndustryFAQ({ title, items }: IndustryFaqProps) {
  return (
    <section className="bg-slate-50 py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 space-y-3 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-blue-600">Resuelve tus dudas</p>
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">{title}</h2>
          <p className="text-base text-slate-600">
            Obtén respuestas claras sobre cómo Konfío impulsa las empresas del sector construcción.
          </p>
        </div>

        <div className="space-y-4">
          {items.map((item) => (
            <details key={item.question} className="group overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <summary className="cursor-pointer select-none text-left text-lg font-semibold text-slate-900 outline-none transition group-open:text-blue-600">
                {item.question}
              </summary>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
                {item.answer.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
