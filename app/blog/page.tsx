import Link from 'next/link'
import { getAllPosts } from '@/lib/blog'
import BlogPostCard from '@/components/BlogPostCard'

export default function BlogPage() {
  const posts = getAllPosts()

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <header className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-blue-600">BLOG</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">Blog de Konfío</h1>
        <p className="mt-3 max-w-2xl text-base text-slate-600">Recursos, historias y mejores prácticas para PyMEs.</p>
      </header>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <BlogPostCard key={post.slug} post={post} />
        ))}
      </div>
      <div className="mt-10">
        <Link href="/" className="text-sm font-semibold text-blue-600 hover:text-blue-700">← Volver al inicio</Link>
      </div>
    </div>
  )
}


