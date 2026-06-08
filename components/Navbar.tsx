'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useLanguage } from '@/lib/i18n'
import { APP_URL } from '@/lib/content'
import Logo from './Logo'
import LanguageToggle from './LanguageToggle'

export default function Navbar() {
  const { t } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
  }, [menuOpen])

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-black/95 shadow-[0_1px_0_0_rgba(255,255,255,0.06)] backdrop-blur'
          : 'bg-black'
      }`}
    >
      <div className="container-x flex h-20 items-center justify-between">
        <Logo variant="light" />

        <nav className="hidden items-center gap-8 lg:flex">
          <a href="#features" className="text-sm font-semibold text-white/85 hover:text-white">
            {t.nav.features}
          </a>
          <a href="#modules" className="text-sm font-semibold text-white/85 hover:text-white">
            {t.nav.modules}
          </a>
          <a href="#for-who" className="text-sm font-semibold text-white/85 hover:text-white">
            {t.nav.forWho}
          </a>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageToggle variant="navbar" />
          <a
            href={APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            {t.nav.cta} →
          </a>
        </div>

        <button
          aria-label={t.nav.openMenu}
          className="grid h-10 w-10 place-items-center rounded-lg border border-white/20 lg:hidden"
          onClick={() => setMenuOpen(true)}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden>
            <path d="M3 6h14M3 10h14M3 14h14" stroke="#ffffff" strokeWidth="1.6" />
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="fixed inset-0 z-[60] flex flex-col bg-black px-6 py-6 text-white lg:hidden">
          <div className="flex items-center justify-between">
            <Logo variant="light" />
            <div className="flex items-center gap-3">
              <LanguageToggle variant="mobile" />
              <button
                aria-label={t.nav.closeMenu}
                className="grid h-10 w-10 place-items-center rounded-lg border border-white/20"
                onClick={() => setMenuOpen(false)}
              >
                <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden>
                  <path d="M3 3l12 12M15 3 3 15" stroke="#ffffff" strokeWidth="1.6" />
                </svg>
              </button>
            </div>
          </div>

          <nav className="mt-10 flex flex-1 flex-col gap-1">
            {[
              { href: '#features', label: t.nav.features },
              { href: '#modules', label: t.nav.modules },
              { href: '#for-who', label: t.nav.forWho },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="border-b border-white/10 py-4 text-xl font-bold"
                onClick={() => setMenuOpen(false)}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <a
            href={APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-full"
            onClick={() => setMenuOpen(false)}
          >
            {t.nav.cta} →
          </a>
        </div>
      )}
    </header>
  )
}
