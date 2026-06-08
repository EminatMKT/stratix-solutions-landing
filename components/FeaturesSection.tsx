'use client'

import { useLanguage } from '@/lib/i18n'
import FeatureBlock from './FeatureBlock'

export default function FeaturesSection() {
  const { t } = useLanguage()
  return (
    <div id="features">
      {t.features.blocks.map((b, i) => (
        <FeatureBlock
          key={i}
          index={i}
          eyebrow={b.eyebrow}
          title={b.title}
          body={b.body}
          bullets={b.bullets}
          media={b.media}
        />
      ))}
    </div>
  )
}
