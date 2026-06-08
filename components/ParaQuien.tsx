'use client'

import { useLanguage } from '@/lib/i18n'
import Reveal from './Reveal'

export default function ParaQuien() {
  const { t } = useLanguage()
  const f = t.forWho
  return (
    <section id="for-who" className="bg-white py-24 md:py-32">
      <div className="container-x">
        <Reveal>
          <p className="section-tag">{f.eyebrow}</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="section-title mt-4 max-w-3xl">{f.title}</h2>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {f.columns.map((col, i) => (
            <Reveal key={col.title} delay={i * 0.08}>
              <article className="h-full rounded-2xl border border-slate-line bg-cream p-8 transition hover:-translate-y-1 hover:shadow-glow">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-violet/15 font-display text-sm font-extrabold text-violet">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-slate-ink">
                  {col.title}
                </h3>
                <div className="mt-3 h-px w-10 bg-violet/60" />
                <p className="mt-4 text-sm leading-relaxed text-slate">{col.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
