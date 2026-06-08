import Link from 'next/link'
import { useLanguage } from '@/lib/i18n'

type Props = {
  variant?: 'light' | 'dark'
  href?: string | null
}

export default function Logo({ variant = 'light', href = '/' }: Props) {
  const { t } = useLanguage()
  const text = variant === 'light' ? 'text-white' : 'text-slate-ink'
  const sub = variant === 'light' ? 'text-white/55' : 'text-slate-mute'

  const inner = (
    <span className="flex flex-col leading-none">
      <span className={`font-display text-xl font-extrabold tracking-tight ${text} md:text-2xl`}>
        Stratix<span className="text-violet"> Solutions</span>
      </span>
      <span
        className={`mt-1 text-[10px] font-semibold uppercase tracking-[0.28em] ${sub}`}
      >
        {t.brand.sub}
      </span>
    </span>
  )

  if (!href) return inner
  return <Link href={href}>{inner}</Link>
}
