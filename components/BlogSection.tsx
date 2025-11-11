import Link from 'next/link'
import { getFeaturedPosts } from '@/lib/blog'
import BlogPostCard from '@/components/BlogPostCard'

export default async function BlogSection() {
  const posts = await getFeaturedPosts()

  return (
    <section className="bg-white py-16 motion-safe:animate-fade-in-up">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-blue-600">DEL BLOG</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">Historias y guías para tu negocio</h2>
            <p className="mt-3 max-w-2xl text-base text-slate-600">Contenido práctico sobre crecimiento, flujo de efectivo y herramientas digitales.</p>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center justify-center rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-600 hover:text-blue-600"
          >
            Ver todo el blog
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <BlogPostCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  )
}


