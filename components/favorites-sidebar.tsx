'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Card, CardContent } from '@/components/ui/card'
import { Heart, X, MapPin, Bed, Bath, Square, Eye, Trash2, ExternalLink } from 'lucide-react'
import { useFavorites } from '@/lib/favorites'
import { useTranslation } from '@/lib/language'

interface FavoritesSidebarProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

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
    publishedDate: '২০২৪-০১-০৮'
  }
]

export function FavoritesSidebar({ open, onOpenChange }: FavoritesSidebarProps) {
  const { favorites, removeFromFavorites } = useFavorites()
  const { t } = useTranslation()

  const favoriteProperties = allProperties.filter(property => 
    favorites.includes(property.id)
  )

  const handleRemoveFavorite = (propertyId: string, e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    removeFromFavorites(propertyId)
  }

return (
  <>
    {/* Overlay with staggered animation */}
    <div 
      className={`fixed inset-0 z-40 transition-all duration-700 ease-out ${
        open 
          ? 'bg-black/40 opacity-100' 
          : 'bg-black/0 opacity-0 pointer-events-none'
      }`}
      onClick={() => onOpenChange(false)}
    />

    {/* Sidebar - Enhanced Smooth Animation */}
    <div className={`fixed right-0 top-0 h-full bg-background border-l shadow-2xl z-50 flex flex-col transition-all duration-700 ease-out transform ${
      open 
        ? 'translate-x-0 opacity-100 scale-100' 
        : 'translate-x-full opacity-0 scale-95'
    } w-full sm:w-96 sm:top-16 sm:h-[calc(100vh-4rem)]`}>
      {/* Header - Enhanced with slide animation */}
      <div className={`flex items-center justify-between p-4 sm:p-4 border-b bg-gradient-to-r from-red-50 via-pink-50 to-rose-50 dark:from-red-950/20 dark:via-pink-950/20 dark:to-rose-950/20 transition-all duration-500 ${
        open ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'
      }`} style={{ transitionDelay: open ? '200ms' : '0ms' }}>
        <div className="flex items-center gap-3">
          <div className={`p-2 bg-red-100 dark:bg-red-900/30 rounded-full transition-all duration-500 ${
            open ? 'scale-100 rotate-0' : 'scale-0 rotate-180'
          }`} style={{ transitionDelay: open ? '400ms' : '0ms' }}>
            <Heart className="h-5 w-5 text-red-500 fill-current" />
          </div>
          <div className={`transition-all duration-500 ${
            open ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'
          }`} style={{ transitionDelay: open ? '500ms' : '0ms' }}>
            <h2 className="text-lg font-bold text-gray-800 dark:text-gray-200">পছন্দের তালিকা</h2>
            {favoriteProperties.length > 0 && (
              <p className="text-xs text-gray-600 dark:text-gray-400">
                {favoriteProperties.length}টি মেস সংরক্ষিত
              </p>
            )}
          </div>
        </div>
        <Button 
          variant="ghost" 
          size="icon"
          className={`hover:bg-red-100 dark:hover:bg-red-900/30 rounded-full transition-all duration-500 hover:scale-110 ${
            open ? 'rotate-0 opacity-100' : 'rotate-90 opacity-0'
          }`}
          style={{ transitionDelay: open ? '600ms' : '0ms' }}
          onClick={() => onOpenChange(false)}
        >
          <X className="h-5 w-5" />
        </Button>
      </div>

      {/* Content - Enhanced with staggered animations */}
      <ScrollArea className={`flex-1 p-3 sm:p-4 transition-all duration-500 ${
        open ? 'opacity-100' : 'opacity-0'
      }`} style={{ transitionDelay: open ? '300ms' : '0ms' }}>
        {favoriteProperties.length > 0 ? (
          <div className="space-y-3">
            {favoriteProperties.map((property, index) => (
              <Card 
                key={property.id} 
                className={`overflow-hidden hover:shadow-xl transition-all duration-700 group border-0 shadow-md hover:shadow-red-100 dark:hover:shadow-red-900/20 transform hover:scale-[1.02] ${
                  open 
                    ? 'translate-x-0 opacity-100 scale-100' 
                    : 'translate-x-8 opacity-0 scale-95'
                }`}
                style={{ 
                  transitionDelay: open ? `${600 + (index * 150)}ms` : `${index * 50}ms`,
                  transitionDuration: '600ms'
                }}
              >
                <CardContent className="p-0">
                  <div className="relative">
                    <Image
                      src={property.images[0] || "/placeholder.svg"}
                      alt={property.title}
                      width={400}
                      height={160}
                      className="w-full h-32 sm:h-28 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                    
                    {/* Action Buttons with delayed animation */}
                    <div className={`absolute top-2 right-2 flex gap-1 transition-all duration-500 ${
                      open ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0'
                    }`} style={{ transitionDelay: open ? `${800 + (index * 150)}ms` : '0ms' }}>
                      <Button 
                        size="sm" 
                        variant="ghost" 
                        className="bg-white/90 hover:bg-white shadow-sm text-red-500 h-7 w-7 p-0 rounded-full backdrop-blur-sm transition-all duration-300 hover:scale-110"
                        onClick={(e) => handleRemoveFavorite(property.id, e)}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                    
                    {/* Status Badge with animation */}
                    <div className={`absolute top-2 left-2 transition-all duration-500 ${
                      open ? 'translate-y-0 opacity-100 scale-100' : '-translate-y-2 opacity-0 scale-75'
                    }`} style={{ transitionDelay: open ? `${750 + (index * 150)}ms` : '0ms' }}>
                      <Badge className={`${property.available 
                        ? "bg-green-500 hover:bg-green-600 shadow-lg" 
                        : "bg-gray-500 shadow-lg"} text-xs font-medium transition-all duration-300`}>
                        {property.available ? '✓ উপলব্ধ' : '✗ ভাড়া হয়ে গেছে'}
                      </Badge>
                    </div>

                    {/* Price Badge with animation */}
                    <div className={`absolute bottom-2 left-2 transition-all duration-500 ${
                      open ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-2 opacity-0 scale-75'
                    }`} style={{ transitionDelay: open ? `${850 + (index * 150)}ms` : '0ms' }}>
                      <Badge className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg font-bold transition-all duration-300 hover:scale-105">
                        ৳{property.price.toLocaleString()}
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="p-3 space-y-3">
                    <div className={`transition-all duration-500 ${
                      open ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
                    }`} style={{ transitionDelay: open ? `${700 + (index * 150)}ms` : '0ms' }}>
                      <h3 className="font-bold text-sm line-clamp-2 group-hover:text-blue-600 transition-colors leading-tight">
                        {property.title}
                      </h3>
                      <div className="flex items-center text-muted-foreground text-xs mt-1">
                        <MapPin className="h-3 w-3 mr-1 text-red-400" />
                        <span className="truncate">{property.location}</span>
                      </div>
                    </div>
                    
                    {/* Property Info - Full Width with animation */}
                    <div className={`grid grid-cols-3 gap-2 transition-all duration-500 ${
                      open ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
                    }`} style={{ transitionDelay: open ? `${750 + (index * 150)}ms` : '0ms' }}>
                      <div className="flex items-center justify-center bg-blue-50 dark:bg-blue-900/20 px-2 py-1 rounded-full transform hover:scale-105 transition-transform">
                        <Bed className="h-3 w-3 mr-1 text-blue-500" />
                        <span className="font-medium text-xs">{property.bedrooms}</span>
                      </div>
                      <div className="flex items-center justify-center bg-green-50 dark:bg-green-900/20 px-2 py-1 rounded-full transform hover:scale-105 transition-transform">
                        <Bath className="h-3 w-3 mr-1 text-green-500" />
                        <span className="font-medium text-xs">{property.bathrooms}</span>
                      </div>
                      <div className="flex items-center justify-center bg-purple-50 dark:bg-purple-900/20 px-2 py-1 rounded-full transform hover:scale-105 transition-transform">
                        <Square className="h-3 w-3 mr-1 text-purple-500" />
                        <span className="font-medium text-xs">{property.area}</span>
                      </div>
                    </div>

                    {/* Property Type - Full Width with animation */}
                    <div className={`flex justify-center transition-all duration-500 ${
                      open ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
                    }`} style={{ transitionDelay: open ? `${800 + (index * 150)}ms` : '0ms' }}>
                      <Badge variant="outline" className="text-xs font-medium border-gray-300 dark:border-gray-600 w-full text-center hover:bg-muted/50 transition-colors">
                        {property.type}
                      </Badge>
                    </div>
                    
                    {/* Action Buttons - Full Width with animation */}
                    <div className={`grid grid-cols-2 gap-2 pt-1 transition-all duration-500 ${
                      open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                    }`} style={{ transitionDelay: open ? `${850 + (index * 150)}ms` : '0ms' }}>
                      <Button asChild size="sm" className="h-8 text-xs font-medium bg-blue-600 hover:bg-blue-700 shadow-md transition-all duration-300 hover:scale-105">
                        <Link href={`/property/${property.id}`}>
                          <Eye className="h-3 w-3 mr-1" />
                          বিস্তারিত
                        </Link>
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="h-8 text-xs text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 border-red-200 dark:border-red-800 font-medium transition-all duration-300 hover:scale-105"
                        onClick={(e) => handleRemoveFavorite(property.id, e)}
                      >
                        <Heart className="h-3 w-3 mr-1 fill-current" />
                        সরান
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className={`text-center py-12 sm:py-16 transition-all duration-700 ${
            open ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-8 opacity-0 scale-95'
          }`} style={{ transitionDelay: open ? '800ms' : '0ms' }}>
            <div className="mb-6">
              <div className={`w-20 h-20 mx-auto bg-red-50 dark:bg-red-900/20 rounded-full flex items-center justify-center mb-4 transition-all duration-700 ${
                open ? 'scale-100 rotate-0' : 'scale-0 rotate-180'
              }`} style={{ transitionDelay: open ? '1000ms' : '0ms' }}>
                <Heart className="h-10 w-10 text-red-300 dark:text-red-600" />
              </div>
              <h3 className={`text-xl font-bold mb-2 text-gray-800 dark:text-gray-200 transition-all duration-500 ${
                open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`} style={{ transitionDelay: open ? '1200ms' : '0ms' }}>পছন্দের তালিকা খালি</h3>
              <p className={`text-muted-foreground text-sm mb-6 px-4 transition-all duration-500 ${
                open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`} style={{ transitionDelay: open ? '1300ms' : '0ms' }}>
                আপনার পছন্দের মেসগুলো এখানে সংরক্ষণ করুন এবং সহজেই খুঁজে নিন
              </p>
            </div>
            <Button 
              variant="default" 
              size="sm"
              className={`bg-blue-600 hover:bg-blue-700 shadow-lg transition-all duration-500 hover:scale-105 ${
                open ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-4 opacity-0 scale-75'
              }`}
              style={{ transitionDelay: open ? '1400ms' : '0ms' }}
              onClick={() => onOpenChange(false)}
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              মেস খুঁজুন
            </Button>
          </div>
        )}
      </ScrollArea>

      {/* Footer - Enhanced with slide up animation */}
      {favoriteProperties.length > 0 && (
        <div className={`p-4 border-t bg-gradient-to-r from-gray-50 to-blue-50 dark:from-gray-900/50 dark:to-blue-900/20 transition-all duration-700 ${
          open ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`} style={{ transitionDelay: open ? `${900 + (favoriteProperties.length * 150)}ms` : '0ms' }}>
          <div className="text-center space-y-3">
            <div className="flex items-center justify-center gap-2">
              <div className={`w-2 h-2 bg-red-500 rounded-full transition-all duration-500 ${
                open ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
              }`} style={{ transitionDelay: open ? `${1000 + (favoriteProperties.length * 150)}ms` : '0ms' }}>
              </div>
              <p className={`text-sm font-medium text-gray-700 dark:text-gray-300 transition-all duration-500 ${
                open ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'
              }`} style={{ transitionDelay: open ? `${1100 + (favoriteProperties.length * 150)}ms` : '0ms' }}>
                মোট {favoriteProperties.length}টি মেস পছন্দের তালিকায়
              </p>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              className={`w-full border-blue-200 dark:border-blue-800 hover:bg-blue-50 dark:hover:bg-blue-900/20 font-medium transition-all duration-500 hover:scale-105 ${
                open ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-4 opacity-0 scale-95'
              }`}
              style={{ transitionDelay: open ? `${1200 + (favoriteProperties.length * 150)}ms` : '0ms' }}
              asChild
            >
              <Link href="/favorites">
                <ExternalLink className="h-4 w-4 mr-2" />
                সব দেখুন
              </Link>
            </Button>
          </div>
        </div>
      )}
    </div>
  </>
)
}
