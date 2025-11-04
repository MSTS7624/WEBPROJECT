'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { Filter, MapPin, Home, Bed, DollarSign, Zap, X } from 'lucide-react'
import { useFilters } from '@/lib/filters'
import { FilterSidebarPanel } from '@/components/filter-sidebar-panel'

export function FilterIconBar() {
  const [showSidebar, setShowSidebar] = useState(false)
  const [focusSection, setFocusSection] = useState<string | null>(null)
  const { division, district, thana, propertyTypes, priceRange, bedrooms, bathrooms, amenities, clearFilters } = useFilters()

  const getLocationFilterCount = () => {
    let count = 0
    if (division) count++
    if (district) count++
    if (thana) count++
    return count
  }

  const getRoomFilterCount = () => {
    let count = 0
    if (bedrooms) count++
    if (bathrooms) count++
    return count
  }

  const getPriceFilterCount = () => {
    return (priceRange[0] !== 1000 || priceRange[1] !== 50000) ? 1 : 0
  }

  const getTotalFilterCount = () => {
    return getLocationFilterCount() + propertyTypes.length + getRoomFilterCount() + getPriceFilterCount() + amenities.length
  }

  const filterIcons = [
    {
      id: 'location',
      icon: MapPin,
      label: 'অবস্থান',
      count: getLocationFilterCount(),
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 hover:bg-blue-100'
    },
    {
      id: 'propertyType',
      icon: Home,
      label: 'মেসের ধরন',
      count: propertyTypes.length,
      color: 'text-green-600',
      bgColor: 'bg-green-50 hover:bg-green-100'
    },
    {
      id: 'rooms',
      icon: Bed,
      label: 'রুম কনফিগারেশন',
      count: getRoomFilterCount(),
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 hover:bg-purple-100'
    },
    {
      id: 'price',
      icon: DollarSign,
      label: 'মূল্য পরিসীমা',
      count: getPriceFilterCount(),
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 hover:bg-orange-100'
    },
    {
      id: 'amenities',
      icon: Zap,
      label: 'সুবিধাসমূহ',
      count: amenities.length,
      color: 'text-red-600',
      bgColor: 'bg-red-50 hover:bg-red-100'
    }
  ]

  const handleIconClick = (filterId: string) => {
    // Open sidebar and focus on specific section
    setFocusSection(filterId)
    setShowSidebar(true)
  }

  const handleMainFilterClick = () => {
    // Toggle sidebar without focusing on specific section
    setFocusSection(null)
    setShowSidebar(!showSidebar)
  }

  return (
    <TooltipProvider>
      {/* Desktop Filter Icons - Left Side */}
      <div className="hidden lg:block fixed left-4 top-1/2 -translate-y-1/2 z-50">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant={showSidebar ? "default" : "outline"}
              size="icon"
              className={`relative h-14 w-14 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 mb-4 ${
                getTotalFilterCount() > 0 ? 'ring-2 ring-blue-200' : ''
              }`}
              onClick={handleMainFilterClick}
            >
              <Filter className="h-6 w-6 text-blue-600" />
              {getTotalFilterCount() > 0 && (
                <Badge className="absolute -top-2 -right-2 h-6 w-6 rounded-full p-0 flex items-center justify-center text-xs">
                  {getTotalFilterCount()}
                </Badge>
              )}
            </Button>
          </TooltipTrigger>
          <TooltipContent side="right">
            <p>সব ফিল্টার {showSidebar ? 'লুকান' : 'দেখান'}</p>
          </TooltipContent>
        </Tooltip>

        {/* Individual Filter Icons - Desktop Only */}
        <div className="flex flex-col gap-3">
          {filterIcons.map((filter) => (
            <Tooltip key={filter.id}>
              <TooltipTrigger asChild>
                <Button
                  variant={focusSection === filter.id && showSidebar ? "default" : "outline"}
                  size="icon"
                  className={`relative h-12 w-12 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 ${
                    filter.count > 0 ? 'ring-2 ring-opacity-50' : ''
                  } ${filter.bgColor}`}
                  onClick={() => handleIconClick(filter.id)}
                >
                  <filter.icon className={`h-5 w-5 ${filter.color}`} />
                  {filter.count > 0 && (
                    <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                      {filter.count}
                    </Badge>
                  )}
                </Button>
              </TooltipTrigger>
              <TooltipContent side="right">
                <p>{filter.label}</p>
              </TooltipContent>
            </Tooltip>
          ))}

          {/* Clear All Button - Desktop Only */}
          {getTotalFilterCount() > 0 && (
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-10 w-10 rounded-full shadow-md hover:shadow-lg transition-all duration-300 bg-gray-100 hover:bg-gray-200 transform hover:scale-105"
                  onClick={clearFilters}
                >
                  <X className="h-4 w-4 text-gray-600" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="right">
                <p>সব ফিল্টার মুছুন</p>
              </TooltipContent>
            </Tooltip>
          )}
        </div>
      </div>

      {/* Mobile Filter Icon - Bottom Left Corner */}
      <div className="lg:hidden fixed left-4 bottom-6 z-50">
        <div className="flex flex-col items-center gap-3">
          {/* Clear All Button - Mobile (Above main button) */}
          {getTotalFilterCount() > 0 && (
            <Button
              variant="ghost"
              size="icon"
              className="h-10 w-10 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 bg-red-50 hover:bg-red-100 dark:bg-red-900/20 dark:hover:bg-red-900/40 border border-red-200 dark:border-red-800 animate-bounce"
              onClick={clearFilters}
            >
              <X className="h-4 w-4 text-red-600 dark:text-red-400" />
            </Button>
          )}

          {/* Main Filter Button */}
          <Button
            variant={showSidebar ? "default" : "outline"}
            size="icon"
            className={`relative h-16 w-16 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-500 bg-white dark:bg-gray-800 border-2 transform ${
              getTotalFilterCount() > 0 ? 'ring-4 ring-blue-300 border-blue-400 animate-pulse' : 'border-gray-200 dark:border-gray-700'
            } ${showSidebar ? 'scale-110 rotate-180' : 'hover:scale-105 active:scale-95'}`}
            onClick={handleMainFilterClick}
          >
            <Filter className={`h-7 w-7 transition-all duration-300 ${showSidebar ? 'text-white rotate-180' : 'text-blue-600'}`} />
            {getTotalFilterCount() > 0 && (
              <Badge className="absolute -top-3 -right-3 h-7 w-7 rounded-full p-0 flex items-center justify-center text-sm bg-red-500 hover:bg-red-600 animate-pulse shadow-lg">
                {getTotalFilterCount()}
              </Badge>
            )}
          </Button>
        </div>
      </div>

      {/* Sidebar Panel */}
      <FilterSidebarPanel 
        open={showSidebar} 
        onOpenChange={setShowSidebar}
        focusSection={focusSection}
        onFocusChange={setFocusSection}
      />
    </TooltipProvider>
  )
}
