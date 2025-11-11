import Link from 'next/link'
import type { SVGProps } from 'react'

export default function FloatingHelpCTA() {
  return (
    <Link
      href="https://api.whatsapp.com/send?phone=524779083304"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed left-[-3rem] top-72 z-40 hidden -rotate-90 rounded-b-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-blue-700 sm:flex"
      aria-label="Contactar por WhatsApp"
    >
      <span className="flex items-center gap-3">
        <HelpIcon className="h-5 w-5" />
        <span className="underline-offset-4">Ayuda</span>
      </span>
    </Link>
  )
}

function HelpIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
      <path
        d="M9.5 9.75A2.5 2.5 0 0 1 12 7.25a2.5 2.5 0 0 1 2.5 2.5c0 1.105-.68 2.053-1.62 2.382a1 1 0 0 0-.63.928V14"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="17" r="0.75" fill="currentColor" />
      <circle cx="12" cy="12" r="9" strokeWidth={1.5} />
    </svg>
  )
}
