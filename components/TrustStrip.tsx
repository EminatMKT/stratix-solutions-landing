'use client'

import { useLanguage } from '@/lib/i18n'
import Reveal from './Reveal'

export default function TrustStrip() {
  const { t } = useLanguage()
  return (
    <section className="border-y border-slate-line bg-cream py-12">
      <div className="container-x">
        <Reveal>
          <p className="text-center text-xs font-semibold uppercase tracking-[0.22em] text-slate-mute">
            {t.trust.label}
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            {t.trust.badges.map((b) => (
              <span
                key={b}
                className="text-sm font-bold tracking-tight text-slate-ink/70 transition hover:text-slate-ink md:text-base"
              >
                {b}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
