'use client'

import { useMemo } from 'react'
import { PropertyCard } from '@/components/property-card'
import { useFilters } from '@/lib/filters'
import { useTranslation } from '@/lib/language'
import { FilterIconBar } from '@/components/filter-icon-bar'

// Sample data - এটা পরে ডাটাবেস থেকে আসবে
const sampleProperties = [
  {
    id: '1',
    title: 'সুন্দর ব্যাচেলর ফ্ল্যাট - ধানমন্ডি',
    location: 'ধানমন্ডি, ঢাকা',
    price: 15000,
    type: 'ব্যাচেলর',
    bedrooms: 2,
    bathrooms: 1,
    area: 800,
    images: ['/modern-apartment-dhaka.png'],
    amenities: ['ওয়াইফাই', 'পার্কিং', 'লিফট'],
    available: true,
    publishedDate: '২০২৪-০১-১৫',
    division: 'ঢাকা',
    district: 'ঢাকা',
    thana: 'ধানমন্ডি',
    propertyType: 'bachelor'
  },
  {
    id: '2',
    title: 'ফ্যামিলি ফ্ল্যাট - গুলশান',
    location: 'গুলশান-২, ঢাকা',
    price: 35000,
    type: 'ফ্যামিলি',
    bedrooms: 3,
    bathrooms: 2,
    area: 1200,
    images: ['/family-apartment-gulshan.png'],
    amenities: ['ওয়াইফাই', 'পার্কিং', 'লিফট', 'জেনারেটর'],
    available: true,
    publishedDate: '২০২৪-০১-১০',
    division: 'ঢাকা',
    district: 'ঢাকা',
    thana: 'গুলশান',
    propertyType: 'family'
  },
  {
    id: '3',
    title: 'সাবলেট রুম - উত্তরা',
    location: 'উত্তরা সেক্টর-৭, ঢাকা',
    price: 8000,
    type: 'সাবলেট',
    bedrooms: 1,
    bathrooms: 1,
    area: 400,
    images: ['/sublet-room-uttara.png'],
    amenities: ['ওয়াইফাই', 'গ্যাস লাইন'],
    available: true,
    publishedDate: '২০২৪-০১-০৮',
    division: 'ঢাকা',
    district: 'ঢাকা',
    thana: 'উত্তরা',
    propertyType: 'sublet'
  }
]

export function PropertyGrid() {


  const { t } = useTranslation()
  const { division, district, thana, propertyTypes, priceRange, bedrooms, bathrooms, amenities } = useFilters()

  const filteredProperties = useMemo(() => {
    return sampleProperties.filter(property => {
      
      // Division filter
      if (division && property.division !== division) return false
      
      // District filter
      if (district && property.district !== district) return false
      
      // Thana filter
      if (thana && property.thana !== thana) return false
      
      // Property type filter
      if (propertyTypes.length > 0 && !propertyTypes.includes(property.propertyType)) return false
      
      // Price range filter
      if (property.price < priceRange[0] || property.price > priceRange[1]) return false
      
      // Bedrooms filter
      if (bedrooms && property.bedrooms < parseInt(bedrooms)) return false
      
      // Bathrooms filter
      if (bathrooms && property.bathrooms < parseInt(bathrooms)) return false
      
      // Amenities filter
      if (amenities.length > 0) {
        const hasAllAmenities = amenities.every(amenity => 
          property.amenities.includes(amenity)
        )
        if (!hasAllAmenities) return false
      }
      
      return true
    })
  }, [division, district, thana, propertyTypes, priceRange, bedrooms, bathrooms, amenities])

  return (
    <>
      <FilterIconBar />
      {/* Responsive container with proper spacing */}
      <div className="lg:pl-20 px-4 lg:px-0">
        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4 sm:gap-6 pb-24 lg:pb-8">
            {filteredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold mb-2">কোনো প্রপার্টি পাওয়া যায়নি</h3>
            <p className="text-muted-foreground mb-4">
              আপনার ফিল্টার অনুযায়ী কোনো প্রপার্টি খুঁজে পাওয়া যায়নি
            </p>
          </div>
        )}
      </div>
    </>
  )
}
