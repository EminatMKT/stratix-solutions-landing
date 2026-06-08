import Image from 'next/image'
import DashboardMockup from './DashboardMockup'

/**
 * ProductShot — browser-window frame around the product UI.
 *
 *  ┌─────────────────────────────────────┐
 *  │ ● ● ●   app.stratixsolutions.us     │  ← chrome bar
 *  ├─────────────────────────────────────┤
 *  │                                     │
 *  │   (real screenshot OR mockup)       │
 *  │                                     │
 *  └─────────────────────────────────────┘
 *
 * ─────────────────────────────────────────────────────────────────
 * REPLACING THE MOCKUP WITH REAL SCREENSHOTS
 * ─────────────────────────────────────────────────────────────────
 * 1. Drop a PNG/JPG into /public, e.g.:
 *      /public/screenshots/dashboard.png
 *      /public/screenshots/module-marketing.png
 * 2. Pass the path as the `src` prop:
 *      <ProductShot src="/screenshots/dashboard.png" alt="..." />
 * 3. Recommended aspect ratio: 16 / 10. Width >= 1600px for retina.
 *
 * Until then, leave `src` undefined and the component renders a stylized
 * CSS+SVG mockup (DashboardMockup) in the brand palette.
 */

type Variant = 'dashboard' | 'module'

type Props = {
  src?: string
  alt: string
  variant?: Variant
  aspect?: 'wide' | 'standard'
  className?: string
}

export default function ProductShot({
  src,
  alt,
  variant = 'dashboard',
  aspect = 'standard',
  className,
}: Props) {
  const aspectClass = aspect === 'wide' ? 'aspect-[16/9]' : 'aspect-[16/10]'

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-slate-line bg-white shadow-product ${className ?? ''}`}
    >
      {/* Chrome bar */}
      <div className="flex items-center gap-2 border-b border-slate-line bg-slate-line/30 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
        <div className="ml-3 hidden flex-1 sm:block">
          <div className="mx-auto h-5 max-w-sm rounded-md bg-white px-3 text-center text-[10px] font-medium leading-5 text-slate-mute shadow-inner">
            app.stratixsolutions.us
          </div>
        </div>
      </div>

      {/* Canvas */}
      <div className={`relative ${aspectClass} bg-white`}>
        {src ? (
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 1024px) 100vw, 1100px"
            className="object-cover object-top"
            priority={variant === 'dashboard'}
          />
        ) : (
          <DashboardMockup variant={variant} />
        )}
      </div>
    </div>
  )
}
