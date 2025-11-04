'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { MapPin, Bed, Bath, Square, Heart } from 'lucide-react'
import { useFavorites } from '@/lib/favorites'
import { useTranslation } from '@/lib/language'

interface Property {
  id: string
  title: string
  location: string
  price: number
  type: string
  bedrooms: number
  bathrooms: number
  area: number
  images: string[]
  amenities: string[]
  available: boolean
  publishedDate: string
}

interface PropertyCardProps {
  property: Property
}

export function PropertyCard({ property }: PropertyCardProps) {
  const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites()
  const { t } = useTranslation()
  const isPropertyFavorite = isFavorite(property.id)

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    if (isPropertyFavorite) {
      removeFromFavorites(property.id)
    } else {
      addToFavorites(property.id)
    }
  }

  return (
    <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 group w-full">
      <div className="relative">
        <Image
          src={property.images[0] || "/placeholder.svg"}
          alt={property.title}
          width={400}
          height={240}
          className="w-full h-48 sm:h-52 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 right-3">
          <Button 
            size="sm" 
            variant="ghost" 
            className={`bg-white/90 hover:bg-white shadow-sm ${isPropertyFavorite ? 'text-red-500' : 'text-gray-500'}`}
            onClick={toggleFavorite}
          >
            <Heart className={`h-4 w-4 ${isPropertyFavorite ? 'fill-current' : ''}`} />
          </Button>
        </div>
        <div className="absolute top-3 left-3">
          <Badge className={property.available ? "bg-green-500 hover:bg-green-600" : "bg-gray-500"}>
            {property.available ? t('available') : t('rented')}
          </Badge>
        </div>
      </div>
      
      <CardContent className="p-4">
        <div className="space-y-3">
          <div>
            <h3 className="font-semibold text-lg line-clamp-2 group-hover:text-blue-600 transition-colors leading-tight">
              {property.title}
            </h3>
            <div className="flex items-center text-muted-foreground text-sm mt-1">
              <MapPin className="h-4 w-4 mr-1" />
              <span className="truncate">{property.location}</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-blue-600">
              ৳{property.price.toLocaleString()}
            </span>
            <Badge variant="outline">{property.type}</Badge>
          </div>
          
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center">
              <Bed className="h-4 w-4 mr-1" />
              {property.bedrooms}
            </div>
            <div className="flex items-center">
              <Bath className="h-4 w-4 mr-1" />
              {property.bathrooms}
            </div>
            <div className="flex items-center">
              <Square className="h-4 w-4 mr-1" />
              {property.area} {t('sqft')}
            </div>
          </div>
          
          <Button asChild className="w-full">
            <Link href={`/property/${property.id}`}>
              {t('viewDetails')}
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
