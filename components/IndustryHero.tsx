import Image from 'next/image'
import Link from 'next/link'

export interface IndustryHeroFeature {
  label: string
  active?: boolean
}

export interface IndustryHeroProps {
  eyebrow: string
  headline: string
  description: string
  features: IndustryHeroFeature[]
  image: {
    src: string
    alt: string
    width: number
    height: number
    priority?: boolean
  }
  primaryCta: {
    label: string
    href: string
  }
  secondaryCta?: {
    label: string
    href: string
  }
  badgeLabel?: string
}

export default function IndustryHero({
  eyebrow,
  headline,
  description,
  features,
  image,
  primaryCta,
  secondaryCta,
  badgeLabel,
}: IndustryHeroProps) {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="absolute inset-x-0 top-[-180px] -z-10 h-[420px] bg-gradient-to-r from-blue-200/40 via-transparent to-transparent blur-3xl" />

      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 pb-20 pt-16 sm:px-6 lg:flex-row lg:items-center lg:gap-16 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="flex-1 space-y-8 lg:max-w-md motion-safe:animate-fade-in">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#4D7CEB]">{eyebrow}</p>
            <h1 className="text-4xl font-bold leading-tight text-slate-900 sm:text-[42px]">{headline}</h1>
            <p className="text-base leading-relaxed text-slate-700 sm:text-lg">{description}</p>
          </div>

          <div className="flex flex-wrap gap-4">
            <Link
              href={primaryCta.href}
              className="inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
            >
              {primaryCta.label}
            </Link>
            {secondaryCta ? (
              <Link
              href={secondaryCta.href}
                className="inline-flex items-center justify-center rounded-full border border-blue-600 px-6 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
              >
                {secondaryCta.label}
              </Link>
            ) : null}
          </div>
        </div>

        <div className="relative flex flex-1 justify-center lg:justify-end">
          <div className="relative w-full max-w-[520px] motion-safe:animate-float">
            <div className="relative overflow-hidden rounded-[2.5rem] bg-slate-100 shadow-[0_35px_120px_-45px_rgba(15,23,42,0.5)] motion-safe:animate-fade-in-up">
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                priority={image.priority}
                className="h-full w-full object-cover object-right"
              />
            </div>

            {features.length > 0 ? (
              <div className="absolute left-0 top-1/2 hidden -translate-y-1/2 flex-col gap-4 lg:flex motion-safe:animate-fade-in-up">
                {features.map((feature) => (
                  <article
                    key={feature.label}
                    className="flex w-[280px] items-center justify-between rounded-2xl bg-white px-5 py-4 shadow-2xl shadow-blue-900/10"
                  >
                    <span className="text-sm font-semibold text-slate-900">{feature.label}</span>
                    <span
                      className={`relative flex h-4 w-8 items-center rounded-full ${
                        feature.active ? 'bg-blue-600/80' : 'bg-slate-400/80'
                      }`}
                    >
                      <span
                        className={`absolute h-4 w-4 rounded-full bg-white shadow transition ${
                          feature.active ? 'right-0 translate-x-1' : 'left-0 -translate-x-1'
                        }`}
                      />
                    </span>
                  </article>
                ))}
              </div>
            ) : null}

            {badgeLabel ? (
              <div className="absolute right-4 top-4 flex items-center gap-3 rounded-full bg-slate-900/80 px-4 py-2 text-sm text-white shadow-lg backdrop-blur lg:hidden">
                <span className="font-medium">{badgeLabel}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}
