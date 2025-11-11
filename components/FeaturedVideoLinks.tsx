import Link from 'next/link'

export type FeaturedLink = {
  url: string
  title: string
}

type Props = {
  title?: string
  links: FeaturedLink[]
}

export default function FeaturedVideoLinks({ title = 'Videos destacados', links }: Props) {
  return (
    <section className="bg-white py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-950">{title}</h2>
          <Link
            href="https://www.youtube.com/@konfio"
            target="_blank"
            className="hidden rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-600 hover:text-blue-600 sm:inline-flex"
          >
            Ver canal
          </Link>
        </div>

        <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {links.map((l) => (
            <li key={l.url} className="group rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-blue-600">
              <Link href={l.url} target="_blank" className="flex items-start gap-3">
                <span className="mt-0.5 text-blue-600">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
                <span className="text-sm font-medium text-slate-900 group-hover:text-blue-700">{l.title}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-6 text-right sm:hidden">
          <Link
            href="https://www.youtube.com/@konfio"
            target="_blank"
            className="inline-flex rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-600 hover:text-blue-600"
          >
            Ver canal
          </Link>
        </div>
      </div>
    </section>
  )
}







