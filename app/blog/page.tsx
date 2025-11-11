import Link from 'next/link'
import { getAllPosts } from '@/lib/blog'
import BlogPostCard from '@/components/BlogPostCard'

export const revalidate = 3600

type PageProps = {
  searchParams?: {
    page?: string
  }
}

export default async function BlogPage({ searchParams }: PageProps) {
  const currentPage = Math.max(1, Number(searchParams?.page ?? '1') || 1)
  const perPage = 12
  const posts = await getAllPosts({ page: currentPage, perPage })

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <header className="mb-8">
        <p className="eyebrow">BLOG</p>
        <h1 className="mt-2 headline">Blog de Konfío</h1>
        <p className="mt-3 max-w-2xl lead">Recursos, historias y mejores prácticas para PyMEs.</p>
      </header>
      {posts.length === 0 ? (
        <div className="rounded-lg border border-slate-200 bg-white p-6 text-slate-600">
          No hay artículos disponibles en este momento. Intenta de nuevo más tarde.
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <BlogPostCard key={post.slug} post={post} />
          ))}
        </div>
      )}
      <nav className="mt-10 flex items-center justify-between">
        <Link
          href={currentPage > 1 ? `/blog?page=${currentPage - 1}` : '/blog'}
          className={`text-sm font-semibold ${currentPage > 1 ? 'text-blue-600 hover:text-blue-700' : 'text-slate-300 pointer-events-none'}`}
          aria-disabled={currentPage <= 1}
        >
          ← Anteriores
        </Link>
        <Link
          href={`/blog?page=${currentPage + 1}`}
          className="text-sm font-semibold text-blue-600 hover:text-blue-700"
        >
          Más recientes →
        </Link>
      </nav>
      <div className="mt-6">
        <Link href="/" className="text-sm font-semibold text-blue-600 hover:text-blue-700">← Volver al inicio</Link>
      </div>
    </div>
  )
}

