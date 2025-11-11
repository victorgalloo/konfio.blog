import Image from 'next/image'

export interface IndustryTestimonialProps {
  quote: string | string[]
  author: string
  company?: string
  avatarSrc?: string
}

export default function IndustryTestimonial({ quote, author, company, avatarSrc }: IndustryTestimonialProps) {
  const paragraphs = Array.isArray(quote) ? quote : [quote]
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <figure className="rounded-3xl border border-slate-200 bg-slate-50 p-8 shadow-sm">
          <blockquote className="space-y-4 text-slate-700">
            {paragraphs.map((p, idx) => (
              <p key={idx} className="text-lg leading-relaxed">
                {p}
              </p>
            ))}
          </blockquote>
          <figcaption className="mt-6 flex items-center gap-3">
            {avatarSrc ? (
              <Image src={avatarSrc} alt={author} width={40} height={40} className="h-10 w-10 rounded-full object-cover" />
            ) : null}
            <div className="text-sm">
              <div className="font-semibold text-slate-900">{author}</div>
              {company ? <div className="text-slate-600">{company}</div> : null}
            </div>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}


