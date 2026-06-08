'use client'

import Image from 'next/image'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { useRef } from 'react'
import ProductShot from './ProductShot'
import Reveal from './Reveal'

type BulletItem = string

type MediaDashboard = { kind: 'dashboard' }
type MediaModule = { kind: 'module' }
type MediaImage = { kind: 'image'; src: string; alt: string }

export type FeatureBlockProps = {
  index: number
  eyebrow: string
  title: string
  body: string
  bullets: BulletItem[]
  media: MediaDashboard | MediaModule | MediaImage
}

export default function FeatureBlock({
  index,
  eyebrow,
  title,
  body,
  bullets,
  media,
}: FeatureBlockProps) {
  const reverse = index % 2 === 1
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [40, -40])

  return (
    <section ref={ref} className="bg-white py-24 md:py-32">
      <div
        className={`container-x grid gap-12 lg:items-center ${
          reverse ? 'lg:grid-cols-[1fr_1.15fr]' : 'lg:grid-cols-[1.15fr_1fr]'
        }`}
      >
        <Reveal className={reverse ? 'lg:order-2' : ''}>
          <p className="section-tag">{eyebrow}</p>
          <h2 className="section-title mt-4 max-w-2xl">{title}</h2>
          <div className="mt-6 h-px w-16 bg-violet" />
          <p className="section-sub mt-6">{body}</p>
          <ul className="mt-7 space-y-2.5">
            {bullets.map((b) => (
              <li key={b} className="flex items-start gap-3 text-sm text-slate-ink">
                <span className="mt-1 grid h-5 w-5 flex-shrink-0 place-items-center rounded-full bg-violet/15 text-violet">
                  <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden>
                    <path
                      d="M2 5l2 2 4-4"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      fill="none"
                    />
                  </svg>
                </span>
                {b}
              </li>
            ))}
          </ul>
        </Reveal>

        <motion.div
          style={reduce ? undefined : { y }}
          className={reverse ? 'lg:order-1' : ''}
        >
          {media.kind === 'image' ? (
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-product">
              <Image
                src={media.src}
                alt={media.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          ) : (
            <ProductShot
              alt={title}
              variant={media.kind === 'module' ? 'module' : 'dashboard'}
              aspect={media.kind === 'dashboard' ? 'wide' : 'standard'}
            />
          )}
        </motion.div>
      </div>
    </section>
  )
}
