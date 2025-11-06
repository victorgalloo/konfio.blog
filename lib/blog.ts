export type BlogPost = {
  slug: string
  title: string
  date: string
  excerpt: string
  author: string
  coverImage?: string
}

const posts: BlogPost[] = [
  {
    slug: 'pre-render-con-nextjs',
    title: 'Aprende a pre-renderizar páginas con Static Generation en Next.js',
    date: '2020-03-16',
    excerpt:
      'Conoce cómo generar páginas estáticas para obtener máximo rendimiento y una gran experiencia de usuario.',
    author: 'Equipo Konfío',
    coverImage: undefined,
  },
  {
    slug: 'preview-mode-nextjs',
    title: 'Preview Mode para contenido estático',
    date: '2020-03-16',
    excerpt:
      'Activa Vista previa para validar cambios de contenido antes de publicarlos en producción.',
    author: 'Equipo Konfío',
    coverImage: undefined,
  },
  {
    slug: 'routing-dinamico-nextjs',
    title: 'Ruteo dinámico y generación estática',
    date: '2020-03-16',
    excerpt:
      'Implementa rutas dinámicas con páginas estáticas para escalar tu blog fácilmente.',
    author: 'Equipo Konfío',
    coverImage: undefined,
  },
]

export function getFeaturedPosts(): BlogPost[] {
  return posts.slice(0, 3)
}

export function getAllPosts(): BlogPost[] {
  return posts
}


