import Link from 'next/link'
import Image from 'next/image'
import type { BlogPost } from '@/lib/blog'

type BlogPostCardProps = {
  post: BlogPost
}

export default function BlogPostCard({ post }: BlogPostCardProps) {
  return (
    <article className="group flex h-full flex-col justify-between rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-card">
      <div>
        {post.coverImage && (
          <div className="mb-4 overflow-hidden rounded-2xl border border-slate-100">
            <div className="relative aspect-[16/9]">
              <Image
                src={post.coverImage}
                alt={post.title}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 90vw"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
          </div>
        )}
        <p className="text-xs font-semibold uppercase tracking-wide text-blue-600/90">{new Date(post.date).toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
        <h3 className="mt-3 text-lg font-semibold text-slate-900">{post.title}</h3>
        <p className="mt-3 text-sm text-slate-600">{post.excerpt}</p>
      </div>
      <div className="mt-6 flex items-center justify-between">
        <p className="text-xs text-slate-500">Por {post.author}</p>
        <Link href={`/blog/${post.slug}`} className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition hover:text-blue-700">
          Leer más
          <svg className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3.5 8h9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M8.5 3.5 13 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>
    </article>
  )
}

