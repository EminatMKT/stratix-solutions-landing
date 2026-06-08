'use client'

import { useLanguage } from '@/lib/i18n'
import { APP_URL } from '@/lib/content'
import Reveal from './Reveal'

export default function FinalCTA() {
  const { t } = useLanguage()
  const c = t.finalCta
  return (
    <section
      id="contact"
      className="relative overflow-hidden py-28 text-white md:py-36"
    >
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy-800 to-indigo-700" />
        <div className="absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-violet/30 blur-3xl" />
        <div className="absolute -left-40 bottom-0 h-[24rem] w-[24rem] rounded-full bg-indigo/30 blur-3xl" />
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1440 720"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden
        >
          <path
            d="M-100 120 L1540 580 L1540 640 L-100 180 Z"
            fill="white"
            fillOpacity="0.05"
          />
          <path
            d="M-100 260 L1540 680 L1540 712 L-100 292 Z"
            fill="white"
            fillOpacity="0.04"
          />
        </svg>
      </div>

      <div className="container-x text-center">
        <Reveal>
          <p className="section-tag-light justify-center">{c.eyebrow}</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="section-title-light mx-auto mt-5 max-w-3xl">{c.title}</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mx-auto mt-7 h-px w-16 bg-indigo-300/70" />
        </Reveal>
        <Reveal delay={0.15}>
          <p className="section-sub-light mx-auto mt-6 text-center text-white/85">{c.sub}</p>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href={APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              {c.primary} →
            </a>
            <a href={`mailto:${t.footer.email}`} className="btn-ghost-light">
              {c.secondary}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
