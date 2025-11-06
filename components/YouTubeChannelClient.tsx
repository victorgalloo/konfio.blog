"use client"

import { useEffect, useState } from 'react'
import Link from 'next/link'
import YouTubeEmbed from '@/components/YouTubeEmbed'

type VideoItem = {
  id: string
  title: string
}

type Props = {
  handle: string
  maxResults?: number
  order?: 'date' | 'viewCount'
}

export default function YouTubeChannelClient({ handle, maxResults = 9, order = 'date' }: Props) {
  const [videos, setVideos] = useState<VideoItem[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const apiKey = process.env.NEXT_PUBLIC_YOUTUBE_API_KEY
    if (!apiKey) {
      setError('Sin API key pública configurada')
      return
    }

    async function load() {
      const key = apiKey as string
      try {
        // Resolve channelId by handle
        const channelsUrl = new URL('https://www.googleapis.com/youtube/v3/channels')
        channelsUrl.searchParams.set('part', 'id')
        channelsUrl.searchParams.set('forHandle', `@${handle.replace(/^@/, '')}`)
        channelsUrl.searchParams.set('key', key)

        const channelsRes = await fetch(channelsUrl.toString())
        if (!channelsRes.ok) throw new Error('No se pudo resolver el canal')
        const channelsData = await channelsRes.json()
        const channelId: string | undefined = channelsData?.items?.[0]?.id
        if (!channelId) throw new Error('Canal no encontrado')

        const searchUrl = new URL('https://www.googleapis.com/youtube/v3/search')
        searchUrl.searchParams.set('part', 'snippet')
        searchUrl.searchParams.set('channelId', channelId)
        searchUrl.searchParams.set('order', order)
        searchUrl.searchParams.set('type', 'video')
        searchUrl.searchParams.set('maxResults', String(maxResults))
        searchUrl.searchParams.set('key', key)

        const searchRes = await fetch(searchUrl.toString())
        if (!searchRes.ok) throw new Error('No se pudieron cargar los videos')
        const searchData = await searchRes.json()
        const items: VideoItem[] = (searchData?.items ?? [])
          .map((it: any) => ({ id: it?.id?.videoId as string, title: it?.snippet?.title as string }))
          .filter((v: VideoItem) => Boolean(v.id))
        setVideos(items)
      } catch (e: any) {
        setError(e?.message || 'Error cargando videos')
      }
    }

    load()
  }, [handle, maxResults, order])

  return (
    <div>
      {videos && videos.length > 0 ? (
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {videos.map((v) => (
            <div key={v.id} className="flex flex-col gap-3">
              <YouTubeEmbed videoId={v.id} title={v.title} />
              <p className="line-clamp-2 text-sm font-medium text-slate-900">{v.title}</p>
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-600">
          No pudimos cargar videos en este momento. {process.env.NEXT_PUBLIC_YOUTUBE_API_KEY ? '' : 'Configura NEXT_PUBLIC_YOUTUBE_API_KEY.'}
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-48 animate-pulse rounded-2xl bg-slate-200" />
          ))}
        </div>
      )}

      <div className="mt-8 text-right">
        <Link
          href={`https://www.youtube.com/@${handle}`}
          className="inline-flex items-center justify-center rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-600 hover:text-blue-600"
          target="_blank"
        >
          Ver canal en YouTube
        </Link>
      </div>
    </div>
  )
}


