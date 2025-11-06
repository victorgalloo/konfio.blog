import Link from 'next/link'
import BlogPostCard from './BlogPostCard'
import type { BlogPost } from '@/lib/blog'

export interface IndustryResourcesProps {
  title: string
  subtitle?: string
  cta?: {
    label: string
    href: string
    external?: boolean
  }
  posts: BlogPost[]
}

export default function IndustryResources({ title, subtitle, cta, posts }: IndustryResourcesProps) {
  return (
    <section className="bg-black py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-black">Recursos</p>
            <h2 className="text-3xl font-bold text-black sm:text-4xl">{title}</h2>
            {subtitle ? <p className="max-w-2xl text-base text-black">{subtitle}</p> : null}
          </div>
          {cta ? (
            cta.external ? (
              <a
                href={cta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-black shadow-sm transition hover:bg-slate-100"
              >
                {cta.label}
              </a>
            ) : (
              <Link
                href={cta.href}
                className="inline-flex items-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-black shadow-sm transition hover:bg-slate-100"
              >
                {cta.label}
              </Link>
            )
          ) : null}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {posts.map((post) => (
            <BlogPostCard key={post.title} post={post} />
          ))}
        </div>
      </div>
    </section>
  )
}
