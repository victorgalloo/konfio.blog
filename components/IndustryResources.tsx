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
    <section className="bg-white py-16 motion-safe:animate-fade-in-up">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-blue-600">Recursos</p>
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">{title}</h2>
            {subtitle ? <p className="max-w-2xl text-base text-slate-600">{subtitle}</p> : null}
          </div>
          {cta ? (
            cta.external ? (
              <a
                href={cta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
              >
                {cta.label}
              </a>
            ) : (
              <Link
                href={cta.href}
                className="inline-flex items-center rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
              >
                {cta.label}
              </Link>
            )
          ) : null}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {posts.map((post) => (
            <BlogPostCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  )
}
