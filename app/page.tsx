import type { Metadata } from 'next'
import { siteConfig } from '@/lib/site'
import { SiteHeader } from '@/components/SiteHeader'
import { HeroSection } from '@/components/HeroSection'
import { ScreensShowcase } from '@/components/ScreensShowcase'
import { FeatureBento } from '@/components/FeatureBento'
import { SpatialRadarShowcase } from '@/components/SpatialRadarShowcase'
import { FaqSection } from '@/components/FaqSection'
import { EcosystemDirectorySection } from '@/components/EcosystemDirectorySection'
import { BetaSignupSection } from '@/components/BetaSignupSection'
import { SiteFooter } from '@/components/SiteFooter'
import { AdSenseSlot } from '@/components/AdSenseSlot'

export const metadata: Metadata = {
  alternates: { canonical: siteConfig.url },
}

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main id="top" className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
        {/* World-Class 2-Column Hero with 3-Device Cascade Carousel */}
        <HeroSection />

        <div className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-4 pb-24 sm:gap-24 sm:px-6 lg:px-8">
          {/* Inside the Sanctuary App Showcase with Real Android Screenshots */}
          <ScreensShowcase />

          {/* Feature Bento Architecture with Authentic Visual Cards */}
          <FeatureBento />

          {/* 3D Spatial Radar & Offline Tile Maps */}
          <SpatialRadarShowcase />

          <div className="mx-auto max-w-6xl px-6 my-6">
            <AdSenseSlot slot="systemDesign" variant="wide" />
          </div>

          {/* Comprehensive FAQ Section */}
          <FaqSection />

          {/* Ecosystem Apps & Beta Community */}
          <EcosystemDirectorySection />

          {/* Beta Waitlist Registration */}
          <BetaSignupSection />

          <div className="mx-auto max-w-6xl px-6 my-6">
            <AdSenseSlot slot="feed" variant="wide" />
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
