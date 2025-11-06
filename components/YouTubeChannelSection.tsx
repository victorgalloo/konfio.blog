import YouTubeEmbed from '@/components/YouTubeEmbed'
import Link from 'next/link'
import dynamic from 'next/dynamic'

const YouTubeChannelClient = dynamic(() => import('@/components/YouTubeChannelClient'), { ssr: false })

type VideoItem = {
  id: string
  title: string
}

type YouTubeChannelSectionProps = {
  handle?: string
  maxResults?: number
}

async function fetchChannelIdForHandle(handle: string, apiKey: string): Promise<string | null> {
  const url = new URL('https://www.googleapis.com/youtube/v3/channels')
  url.searchParams.set('part', 'id')
  url.searchParams.set('forHandle', `@${handle.replace(/^@/, '')}`)
  url.searchParams.set('key', apiKey)

  const res = await fetch(url.toString(), { next: { revalidate: 60 * 60 } })
  if (!res.ok) return null
  const data = await res.json()
  const channelId: string | undefined = data?.items?.[0]?.id
  return channelId ?? null
}

async function fetchLatestVideos(channelId: string, apiKey: string, maxResults: number): Promise<VideoItem[]> {
  const url = new URL('https://www.googleapis.com/youtube/v3/search')
  url.searchParams.set('part', 'snippet')
  url.searchParams.set('channelId', channelId)
  url.searchParams.set('order', 'date')
  url.searchParams.set('type', 'video')
  url.searchParams.set('maxResults', String(maxResults))
  url.searchParams.set('key', apiKey)

  const res = await fetch(url.toString(), { next: { revalidate: 15 * 60 } })
  if (!res.ok) return []
  const data = await res.json()
  const items: VideoItem[] = (data?.items ?? [])
    .map((it: any) => ({ id: it?.id?.videoId as string, title: it?.snippet?.title as string }))
    .filter((v: VideoItem) => Boolean(v.id))
  return items
}

export default async function YouTubeChannelSection({ handle = 'konfio', maxResults = 9 }: YouTubeChannelSectionProps) {
  const apiKey = process.env.YOUTUBE_API_KEY

  if (!apiKey) {
    return (
      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight text-slate-950">Videos de nuestro canal</h2>
              <p className="mt-3 max-w-2xl text-base text-slate-600">
                Explora consejos y casos de éxito para impulsar tu empresa.
              </p>
            </div>
            <Link
              href={`https://www.youtube.com/@${handle}`}
              className="inline-flex items-center justify-center rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-600 hover:text-blue-600"
              target="_blank"
            >
              Ver canal en YouTube
            </Link>
          </div>
          <YouTubeChannelClient handle={handle} maxResults={maxResults} />
        </div>
      </section>
    )
  }

  const channelId = await fetchChannelIdForHandle(handle, apiKey)
  const videos = channelId ? await fetchLatestVideos(channelId, apiKey, maxResults) : []

  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-950">Videos de nuestro canal</h2>
            <p className="mt-3 max-w-2xl text-base text-slate-600">
              Explora consejos y casos de éxito para impulsar tu empresa.
            </p>
          </div>
          <Link
            href={`https://www.youtube.com/@${handle}`}
            className="inline-flex items-center justify-center rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-600 hover:text-blue-600"
            target="_blank"
          >
            Ver canal en YouTube
          </Link>
        </div>

        {videos.length > 0 ? (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {videos.map((v) => (
              <div key={v.id} className="flex flex-col gap-3">
                <YouTubeEmbed videoId={v.id} title={v.title} />
                <p className="line-clamp-2 text-sm font-medium text-slate-900">{v.title}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-600">
            No pudimos cargar videos en este momento. Intenta nuevamente más tarde.
          </div>
        )}
      </div>
    </section>
  )
}


