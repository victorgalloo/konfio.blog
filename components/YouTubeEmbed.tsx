"use client"

import { useCallback, useEffect, useMemo, useState } from 'react'
import Image from 'next/image'

type YouTubeEmbedProps = {
  videoId: string
  title: string
}

export default function YouTubeEmbed({ videoId, title }: YouTubeEmbedProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [thumbIndex, setThumbIndex] = useState(0)
  const fallbackOrder = useMemo(
    () => [
      `https://i.ytimg.com/vi_webp/${videoId}/maxresdefault.webp`,
      `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`,
      `https://i.ytimg.com/vi_webp/${videoId}/hq720.webp`,
      `https://i.ytimg.com/vi/${videoId}/hq720.jpg`,
      `https://i.ytimg.com/vi/${videoId}/sddefault.jpg`,
      `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
      `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`,
    ],
    [videoId],
  )

  const advanceThumb = useCallback(
    () => setThumbIndex((current) => (current < fallbackOrder.length - 1 ? current + 1 : current)),
    [fallbackOrder.length],
  )

  useEffect(() => {
    setThumbIndex(0)
  }, [videoId])

  if (isPlaying) {
    return (
      <div className="relative w-full overflow-hidden rounded-2xl shadow-sm"
           style={{ paddingBottom: '56.25%' }}>
        <iframe
          title={title}
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="absolute left-0 top-0 h-full w-full"
        />
      </div>
    )
  }

  return (
    <button
      type="button"
      aria-label={`Reproducir video: ${title}`}
      onClick={() => setIsPlaying(true)}
      className="group relative block w-full overflow-hidden rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-600"
      style={{ lineHeight: 0 }}
    >
      <div className="relative aspect-video w-full">
        <Image
          src={fallbackOrder[thumbIndex]}
          alt={title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          onError={advanceThumb}
          onLoadingComplete={({ naturalWidth, naturalHeight }) => {
            if (naturalWidth <= 120 || naturalHeight <= 120) {
              advanceThumb()
            }
          }}
          priority={false}
        />
        <div className="absolute inset-0 bg-slate-900/10 transition-colors duration-200 group-hover:bg-slate-900/20" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex items-center gap-3 rounded-full bg-white/95 px-4 py-2 text-slate-900 shadow">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
              <path d="M8 5v14l11-7z" />
            </svg>
            <span className="text-sm font-semibold">Reproducir</span>
          </div>
        </div>
      </div>
    </button>
  )
}


