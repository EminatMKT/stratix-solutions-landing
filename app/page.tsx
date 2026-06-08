import Hero from '@/components/Hero'
import TrustStrip from '@/components/TrustStrip'
import FeatureBlock from '@/components/FeatureBlock'
import ModulesGrid from '@/components/ModulesGrid'
import ParaQuien from '@/components/ParaQuien'
import Stats from '@/components/Stats'
import FinalCTA from '@/components/FinalCTA'
import FeaturesSection from '@/components/FeaturesSection'

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <FeaturesSection />
      <ModulesGrid />
      <ParaQuien />
      <Stats />
      <FinalCTA />
    </>
  )
}
