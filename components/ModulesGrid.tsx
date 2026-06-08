'use client'

import { useLanguage } from '@/lib/i18n'
import ModuleIcon from './ModuleIcon'
import Reveal from './Reveal'

export default function ModulesGrid() {
  const { t, modules } = useLanguage()
  return (
    <section id="modules" className="bg-cream py-24 md:py-32">
      <div className="container-x">
        <Reveal>
          <p className="section-tag">{t.modules.eyebrow}</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="section-title mt-4 max-w-3xl">{t.modules.title}</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="section-sub mt-5">{t.modules.sub}</p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {modules.map((m, i) => (
            <Reveal key={m.key} delay={(i % 4) * 0.06}>
              <div className="group flex h-full flex-col rounded-2xl border border-slate-line bg-white p-7 transition hover:-translate-y-1 hover:border-violet/40 hover:shadow-glow">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-mist text-violet transition group-hover:bg-violet group-hover:text-white">
                  <ModuleIcon iconKey={m.key} />
                </span>
                <h3 className="mt-6 font-display text-lg font-bold text-slate-ink">
                  {m.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">{m.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
