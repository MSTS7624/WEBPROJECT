import { Suspense } from 'react'
import { PropertyGrid } from '@/components/property-grid'
import { HeroSection } from '@/components/hero-section'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background relative bg-gradient-to-r from-[#eef3fd] to-[#f9fcff]  dark:from-gray-900 dark:to-gray-950 min-h-[75vh]">
      <HeroSection />
      
      <div className="container mx-auto px-4 py-8">
        {/* Full width content - no sidebar */}
        <Suspense fallback={<div>Loading properties...</div>}>
          <PropertyGrid />

        </Suspense>
      </div>
    </div>
  )
}
