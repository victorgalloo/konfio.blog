import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getAllSlugs, getPostBySlug } from '@/lib/blog'
import type { Metadata } from 'next'

export const revalidate = 3600

type PageProps = {
  params: {
    slug: string
  }
}

export async function generateStaticParams() {
  const slugs = await getAllSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const post = await getPostBySlug(params.slug)
  if (!post) {
    return {
      title: 'Artículo no encontrado | Blog de Konfío',
    }
  }
  return {
    title: `${post.title} | Blog de Konfío`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
    },
  }
}

export default async function BlogPostPage({ params }: PageProps) {
  const post = await getPostBySlug(params.slug)
  if (!post) {
    notFound()
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-8">
        <Link href="/blog" className="text-sm font-semibold text-blue-600 hover:text-blue-700">
          ← Volver al blog
        </Link>
      </div>
      <header>
        <p className="eyebrow">BLOG</p>
        <h1 className="mt-2 headline">{post.title}</h1>
        <div className="mt-3 flex items-center gap-3 text-sm text-slate-600">
          <span>{new Date(post.date).toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
          <span aria-hidden>•</span>
          <span>Por {post.author}</span>
        </div>
      </header>
      <article className="mt-8 space-y-5 text-base leading-7 text-slate-700">
        {post.content.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </article>
    </div>
  )
}


