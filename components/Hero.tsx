'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { useLanguage } from '@/lib/i18n'
import { APP_URL } from '@/lib/content'
import ProductShot from './ProductShot'

export default function Hero() {
  const { t } = useLanguage()
  const h = t.hero
  const reduce = useReducedMotion()

  return (
    <section className="relative overflow-hidden pt-32 pb-20 text-white md:pt-40 md:pb-28">
      {/* Flat black with a hint of surface — electric-violet decorative orbs */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black to-surface" />
        <div className="absolute -left-32 top-10 h-[28rem] w-[28rem] rounded-full bg-violet/30 blur-3xl" />
        <div className="absolute -right-40 top-40 h-[34rem] w-[34rem] rounded-full bg-lilac/20 blur-3xl" />
        {/* Subtle diagonal slash bands */}
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden
        >
          <path
            d="M-100 720 L1540 200 L1540 270 L-100 790 Z"
            fill="white"
            fillOpacity="0.04"
          />
          <path
            d="M-100 560 L1540 100 L1540 132 L-100 592 Z"
            fill="white"
            fillOpacity="0.05"
          />
        </svg>
      </div>

      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 backdrop-blur"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-lilac" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/85">
            {h.eyebrow}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="mt-7 max-w-5xl font-display text-[2.75rem] font-extrabold leading-[1.02] tracking-tight text-white md:text-[4.5rem] lg:text-[5.5rem]"
        >
          {h.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.18 }}
          className="mt-7 max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl"
        >
          {h.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href={APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            {h.primary} →
          </a>
          <a href="#contact" className="btn-ghost-light">
            {h.secondary}
          </a>
        </motion.div>

        {/* Hero ProductShot with subtle float */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.4, ease: 'easeOut' }}
          className="mt-16 md:mt-20"
        >
          <motion.div
            animate={
              reduce
                ? undefined
                : { y: [0, -8, 0] }
            }
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="mx-auto max-w-5xl"
          >
            {/* REAL SCREENSHOT? Drop it into /public/screenshots/dashboard.png and pass src below. */}
            <ProductShot alt="Stratix Solutions dashboard" variant="dashboard" aspect="wide" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
