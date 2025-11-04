'use client'

import { useMemo } from 'react'
import { PropertyCard } from '@/components/property-card'
import { Button } from '@/components/ui/button'
import { Heart } from 'lucide-react'
import { useFavorites } from '@/lib/favorites'
import { useTranslation } from '@/lib/language'
import Link from 'next/link'

// Sample properties data (same as in property-grid)
const allProperties = [
  {
    id: '1',
    title: 'সুন্দর ব্যাচেলর মেস - ধানমন্ডি',
    location: 'ধানমন্ডি, ঢাকা',
    price: 15000,
    type: 'ব্যাচেলর মেস',
    bedrooms: 2,
    bathrooms: 1,
    area: 800,
    images: ['/modern-apartment-dhaka.png'],
    amenities: ['ওয়াইফাই', 'পার্কিং', 'লিফট'],
    available: true,
    publishedDate: '২০২৪-০১-১৫'
  },
  {
    id: '2',
    title: 'ফ্যামিলি মেস - গুলশান',
    location: 'গুলশান-২, ঢাকা',
    price: 35000,
    type: 'ফ্যামিলি মেস',
    bedrooms: 3,
    bathrooms: 2,
    area: 1200,
    images: ['/family-apartment-gulshan.png'],
    amenities: ['ওয়াইফাই', 'পার্কিং', 'লিফট', 'জেনারেটর'],
    available: true,
    publishedDate: '২০২৪-০১-১০'
  }
]

export default function FavoritesPage() {
  const { favorites } = useFavorites()
  const { t } = useTranslation()

  const favoriteProperties = useMemo(() => {
    return allProperties.filter(property => favorites.includes(property.id))
  }, [favorites])

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2 flex items-center">
            <Heart className="h-8 w-8 mr-3 text-red-500" />
            {t('favorites')}
          </h1>
          <p className="text-muted-foreground">আপনার পছন্দের মেসগুলো এখানে সংরক্ষিত আছে</p>
        </div>

        {favoriteProperties.length > 0 ? (
          <>
            <div className="mb-6">
              <p className="text-muted-foreground">
                {favoriteProperties.length}টি মেস পছন্দের তালিকায় আছে
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {favoriteProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-16">
            <Heart className="h-16 w-16 mx-auto text-muted-foreground mb-6" />
            <h2 className="text-2xl font-semibold mb-4">পছন্দের তালিকা খালি</h2>
            <p className="text-muted-foreground mb-8">
              আপনার পছন্দের মেসগুলো এখানে সংরক্ষণ করুন
            </p>
            <Button asChild>
              <Link href="/">মেস খুঁজুন</Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
