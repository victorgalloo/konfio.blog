import YouTubeEmbed from '@/components/YouTubeEmbed'

type VideoSlotProps = {
  title?: string
  videoId?: string
  id?: string
}

export default function VideoSlot({ title = 'Espacio para video', videoId, id }: VideoSlotProps) {
  return (
    <section id={id} className="bg-white py-10 scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {title ? (
          <h2 className="mb-4 text-lg font-semibold tracking-tight text-slate-900">{title}</h2>
        ) : null}
        {videoId ? (
          <YouTubeEmbed videoId={videoId} title={title} />
        ) : (
          <div
            className="flex aspect-video w-full items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 text-slate-500"
            aria-label="Espacio reservado para video"
          >
            <div className="flex items-center gap-2">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M8 5v14l11-7z" />
              </svg>
              <span className="text-sm font-medium">{title}</span>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}




