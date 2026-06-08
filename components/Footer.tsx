'use client'

import Link from 'next/link'
import { useLanguage } from '@/lib/i18n'
import { APP_URL, LINKEDIN_URL } from '@/lib/content'
import Logo from './Logo'

export default function Footer() {
  const { t } = useLanguage()
  const f = t.footer
  return (
    <footer className="bg-black text-white/80">
      <div className="container-x py-20">
        <div className="grid gap-12 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <Logo variant="light" />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-white/65">{f.tagline}</p>
            <div className="mt-6 flex gap-3">
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white/70 transition hover:border-violet hover:text-violet"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
                  <path d="M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2zM8.3 18.3H5.7v-8h2.6v8zM7 9.2A1.5 1.5 0 117 6.2a1.5 1.5 0 010 3zM18.3 18.3h-2.6V14c0-1-.4-1.7-1.4-1.7-.8 0-1.2.5-1.4 1-.1.2-.1.5-.1.7v4.3h-2.6s0-7.3 0-8h2.6v1.1c.3-.5 1-1.3 2.5-1.3 1.8 0 3.1 1.2 3.1 3.6v4.6z" />
                </svg>
              </a>
            </div>
          </div>

          <Col title={f.colProduct}>
            <FLink href="#features">{t.nav.features}</FLink>
            <FLink href="#modules">{t.nav.modules}</FLink>
            <FLink href="#for-who">{t.nav.forWho}</FLink>
            <a
              href={APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-white/65 transition hover:text-white"
            >
              {t.nav.cta} →
            </a>
          </Col>

          <Col title={f.colCompany}>
            <a
              href={`mailto:${f.email}`}
              className="text-sm text-white/65 transition hover:text-white"
            >
              {f.email}
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-white/65 transition hover:text-white"
            >
              LinkedIn
            </a>
          </Col>

          <Col title={f.colLegal}>
            <FLink href="#">{f.privacy}</FLink>
            <FLink href="#">{f.terms}</FLink>
            <FLink href="#contact">{f.contact}</FLink>
          </Col>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/50 md:flex-row md:items-center">
          <span>{f.poweredBy}</span>
          <span className="text-white/40">Stratix Solutions · Eminat Group Holding</span>
        </div>
      </div>
    </footer>
  )
}

function Col({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-white/40">{title}</h4>
      <div className="flex flex-col gap-2">{children}</div>
    </div>
  )
}

function FLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="text-sm text-white/65 transition hover:text-white">
      {children}
    </Link>
  )
}
