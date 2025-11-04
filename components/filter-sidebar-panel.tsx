'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Filter, X, MapPin, Home, Bed, DollarSign, Zap, ChevronDown, ChevronUp } from 'lucide-react'
import { useFilters, locationData } from '@/lib/filters'
import { useTranslation } from '@/lib/language'

interface FilterSidebarPanelProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  focusSection?: string | null
  onFocusChange?: (section: string | null) => void
}

export function FilterSidebarPanel({ open, onOpenChange, focusSection, onFocusChange }: FilterSidebarPanelProps) {
  const [expandedSections, setExpandedSections] = useState({
    location: true,
    propertyType: true,
    rooms: true,
    price: true,
    amenities: false
  })
  const [searchTerm, setSearchTerm] = useState('')

  const { t } = useTranslation()
  const {
    division, district, thana, propertyTypes, priceRange, bedrooms, bathrooms, amenities,
    setDivision, setDistrict, setThana, setPropertyTypes, setPriceRange, setBedrooms, setBathrooms, setAmenities
  } = useFilters()

  // Auto-expand focused section and scroll to it
  useEffect(() => {
    if (focusSection && open) {
      setExpandedSections(prev => ({
        ...prev,
        [focusSection]: true
      }))
      
      // Scroll to focused section after a short delay
      setTimeout(() => {
        const element = document.getElementById(`filter-section-${focusSection}`)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' })
          // Add highlight animation
          element.classList.add('animate-pulse')
          setTimeout(() => {
            element.classList.remove('animate-pulse')
            // Clear focus after animation
            if (onFocusChange) {
              onFocusChange(null)
            }
          }, 2000)
        }
      }, 300)
    }
  }, [focusSection, open, onFocusChange])

  const propertyTypeOptions = [
    { id: 'bachelor', label: t('bachelor'), icon: '🏠' },
    { id: 'family', label: t('family'), icon: '🏡' },
    { id: 'sublet', label: t('sublet'), icon: '🏢' },
    { id: 'hostel', label: t('hostel'), icon: '🏨' },
    { id: 'office', label: t('office'), icon: '🏢' }
  ]

  const amenityOptions = [
    { id: 'wifi', label: 'ওয়াইফাই', icon: '📶' },
    { id: 'parking', label: 'পার্কিং', icon: '🚗' },
    { id: 'lift', label: 'লিফট', icon: '🛗' },
    { id: 'generator', label: 'জেনারেটর', icon: '⚡' },
    { id: 'gas', label: 'গ্যাস লাইন', icon: '🔥' },
    { id: 'security', label: 'নিরাপত্তা', icon: '🛡️' },
    { id: 'cctv', label: 'সিসি ক্যামেরা', icon: '📹' },
    { id: 'intercom', label: 'ইন্টারকম', icon: '📞' }
  ]

  const filteredAmenities = amenityOptions.filter(amenity =>
    amenity.label.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }))
  }

  const handlePropertyTypeChange = (typeId: string, checked: boolean) => {
    if (checked) {
      setPropertyTypes([...propertyTypes, typeId])
    } else {
      setPropertyTypes(propertyTypes.filter(t => t !== typeId))
    }
  }

  const handleAmenityChange = (amenityId: string, checked: boolean) => {
    const amenityLabel = amenityOptions.find(a => a.id === amenityId)?.label || amenityId
    if (checked) {
      setAmenities([...amenities, amenityLabel])
    } else {
      setAmenities(amenities.filter(a => a !== amenityLabel))
    }
  }

  const getActiveFilterCount = () => {
    let count = 0
    if (division) count++
    if (district) count++
    if (thana) count++
    if (propertyTypes.length > 0) count++
    if (bedrooms) count++
    if (bathrooms) count++
    if (amenities.length > 0) count++
    if (priceRange[0] !== 1000 || priceRange[1] !== 50000) count++
    return count
  }

  if (!open) return null

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black/30 z-40 transition-opacity duration-300"
        onClick={() => onOpenChange(false)}
      />

      {/* Sidebar - Enhanced Mobile Animation */}
      <div className={`fixed z-50 bg-background border shadow-2xl flex flex-col transform transition-all duration-500 ease-out
        ${open ? 'animate-in slide-in-from-left-10' : 'animate-out slide-out-to-left-10'}
        lg:left-20 lg:top-1/2 lg:-translate-y-1/2 lg:w-96 lg:h-[90vh] lg:rounded-lg
        inset-x-0 top-0 h-full w-full
        sm:left-0 sm:w-80 sm:rounded-r-lg
      `}>
        {/* Header - Enhanced */}
        <div className="flex items-center justify-between p-4 sm:p-4 border-b bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 dark:from-blue-950/20 dark:via-purple-950/20 dark:to-pink-950/20">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-full">
              <Filter className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-800 dark:text-gray-200">সব ফিল্টার</h2>
              {getActiveFilterCount() > 0 && (
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  {getActiveFilterCount()}টি ফিল্টার সক্রিয়
                </p>
              )}
            </div>
          </div>
          <Button 
            variant="ghost" 
            size="icon"
            className="hover:bg-red-100 dark:hover:bg-red-900/30 rounded-full"
            onClick={() => onOpenChange(false)}
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Content - Full height scrollable */}
        <ScrollArea className="flex-1 p-3 sm:p-4 pb-6">
          <div className="space-y-4">
            {/* Location Section */}
            <Card 
              id="filter-section-location"
              className={`transition-all duration-500 ${focusSection === 'location' ? 'ring-2 ring-blue-300 bg-blue-50/50 shadow-lg' : 'hover:shadow-md'}`}
            >
              <CardHeader className="pb-2">
                <CardTitle 
                  className="text-sm flex items-center justify-between cursor-pointer hover:text-blue-600 transition-colors"
                  onClick={() => toggleSection('location')}
                >
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-blue-600" />
                    <span>অবস্থান</span>
                    {(division || district || thana) && (
                      <Badge variant="outline" className="text-xs">
                        {division && '📍'} {district && '🏙️'} {thana && '🏘️'}
                      </Badge>
                    )}
                  </div>
                  {expandedSections.location ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </CardTitle>
              </CardHeader>
              {expandedSections.location && (
                <CardContent className="space-y-3 animate-in slide-in-from-top-2 duration-300">
                  <Select value={division || "any"} onValueChange={(value) => {
                    const actualValue = value === "any" ? "" : value
                    setDivision(actualValue)
                    setDistrict('')
                    setThana('')
                  }}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="বিভাগ নির্বাচন করুন" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="any">সব বিভাগ</SelectItem>
                      {Object.keys(locationData).map((div) => (
                        <SelectItem key={div} value={div}>📍 {div}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {division && (
                    <Select value={district || "any"} onValueChange={(value) => {
                      const actualValue = value === "any" ? "" : value
                      setDistrict(actualValue)
                      setThana('')
                    }}>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="জেলা নির্বাচন করুন" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="any">সব জেলা</SelectItem>
                        {Object.keys(locationData[division as keyof typeof locationData] || {}).map((dist) => (
                          <SelectItem key={dist} value={dist}>🏙️ {dist}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}

                  {district && locationData[division as keyof typeof locationData]?.[district as keyof typeof locationData[keyof typeof locationData]] && (
                    <Select value={thana || "any"} onValueChange={(value) => setThana(value === "any" ? "" : value)}>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="থানা/এলাকা নির্বাচন করুন" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="any">সব থানা/এলাকা</SelectItem>
                        {locationData[division as keyof typeof locationData][district as keyof typeof locationData[keyof typeof locationData]]?.map((th) => (
                          <SelectItem key={th} value={th}>🏘️ {th}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                </CardContent>
              )}
            </Card>

            {/* Property Type Section */}
            <Card 
              id="filter-section-propertyType"
              className={`transition-all duration-500 ${focusSection === 'propertyType' ? 'ring-2 ring-green-300 bg-green-50/50 shadow-lg' : 'hover:shadow-md'}`}
            >
              <CardHeader className="pb-2">
                <CardTitle 
                  className="text-sm flex items-center justify-between cursor-pointer hover:text-green-600 transition-colors"
                  onClick={() => toggleSection('propertyType')}
                >
                  <div className="flex items-center gap-2">
                    <Home className="h-4 w-4 text-green-600" />
                    <span>মেসের ধরন</span>
                    {propertyTypes.length > 0 && (
                      <Badge variant="outline" className="text-xs">
                        {propertyTypes.length}টি নির্বাচিত
                      </Badge>
                    )}
                  </div>
                  {expandedSections.propertyType ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </CardTitle>
              </CardHeader>
              {expandedSections.propertyType && (
                <CardContent className="space-y-2 animate-in slide-in-from-top-2 duration-300">
                  {propertyTypeOptions.map((type) => (
                    <div key={type.id} className="flex items-center space-x-2 p-2 rounded hover:bg-muted/50 transition-colors">
                      <Checkbox 
                        id={type.id}
                        checked={propertyTypes.includes(type.id)}
                        onCheckedChange={(checked) => handlePropertyTypeChange(type.id, checked as boolean)}
                      />
                      <span className="text-sm">{type.icon}</span>
                      <Label htmlFor={type.id} className="text-sm cursor-pointer flex-1">
                        {type.label}
                      </Label>
                    </div>
                  ))}
                </CardContent>
              )}
            </Card>

            {/* Room Configuration */}
            <Card 
              id="filter-section-rooms"
              className={`transition-all duration-500 ${focusSection === 'rooms' ? 'ring-2 ring-purple-300 bg-purple-50/50 shadow-lg' : 'hover:shadow-md'}`}
            >
              <CardHeader className="pb-2">
                <CardTitle 
                  className="text-sm flex items-center justify-between cursor-pointer hover:text-purple-600 transition-colors"
                  onClick={() => toggleSection('rooms')}
                >
                  <div className="flex items-center gap-2">
                    <Bed className="h-4 w-4 text-purple-600" />
                    <span>রুম কনফিগারেশন</span>
                    {(bedrooms || bathrooms) && (
                      <Badge variant="outline" className="text-xs">
                        {bedrooms && `🛏️${bedrooms}+`} {bathrooms && `🚿${bathrooms}+`}
                      </Badge>
                    )}
                  </div>
                  {expandedSections.rooms ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </CardTitle>
              </CardHeader>
              {expandedSections.rooms && (
                <CardContent className="space-y-3 animate-in slide-in-from-top-2 duration-300">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label className="text-xs font-medium mb-1 block">বেডরুম</Label>
                      <Select value={bedrooms || "any"} onValueChange={(value) => setBedrooms(value === "any" ? "" : value)}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="যেকোনো" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="any">যেকোনো</SelectItem>
                          <SelectItem value="1">🛏️ ১+</SelectItem>
                          <SelectItem value="2">🛏️ ২+</SelectItem>
                          <SelectItem value="3">🛏️ ৩+</SelectItem>
                          <SelectItem value="4">🛏️ ৪+</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div>
                      <Label className="text-xs font-medium mb-1 block">বাথরুম</Label>
                      <Select value={bathrooms || "any"} onValueChange={(value) => setBathrooms(value === "any" ? "" : value)}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="যেকোনো" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="any">যেকোনো</SelectItem>
                          <SelectItem value="1">🚿 ১+</SelectItem>
                          <SelectItem value="2">🚿 ২+</SelectItem>
                          <SelectItem value="3">🚿 ৩+</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardContent>
              )}
            </Card>

            {/* Price Range */}
            <Card 
              id="filter-section-price"
              className={`transition-all duration-500 ${focusSection === 'price' ? 'ring-2 ring-orange-300 bg-orange-50/50 shadow-lg' : 'hover:shadow-md'}`}
            >
              <CardHeader className="pb-2">
                <CardTitle 
                  className="text-sm flex items-center justify-between cursor-pointer hover:text-orange-600 transition-colors"
                  onClick={() => toggleSection('price')}
                >
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-orange-600" />
                    <span>মূল্য পরিসীমা</span>
                    {(priceRange[0] !== 1000 || priceRange[1] !== 50000) && (
                      <Badge variant="outline" className="text-xs">
                        ৳{priceRange[0]/1000}K-{priceRange[1]/1000}K
                      </Badge>
                    )}
                  </div>
                  {expandedSections.price ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </CardTitle>
              </CardHeader>
              {expandedSections.price && (
                <CardContent className="space-y-3 animate-in slide-in-from-top-2 duration-300">
                  <div className="text-center">
                    <div className="text-lg font-bold text-orange-600">
                      ৳{priceRange[0].toLocaleString()} - ৳{priceRange[1].toLocaleString()}
                    </div>
                    <div className="text-xs text-muted-foreground">প্রতি মাসে</div>
                  </div>
                  
                  <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    max={100000}
                    min={1000}
                    step={1000}
                    className="w-full"
                  />
                  
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>৳১K</span>
                    <span>৳১০০K</span>
                  </div>
                </CardContent>
              )}
            </Card>

            {/* Amenities */}
            <Card 
              id="filter-section-amenities"
              className={`transition-all duration-500 ${focusSection === 'amenities' ? 'ring-2 ring-red-300 bg-red-50/50 shadow-lg' : 'hover:shadow-md'}`}
            >
              <CardHeader className="pb-2">
                <CardTitle 
                  className="text-sm flex items-center justify-between cursor-pointer hover:text-red-600 transition-colors"
                  onClick={() => toggleSection('amenities')}
                >
                  <div className="flex items-center gap-2">
                    <Zap className="h-4 w-4 text-red-600" />
                    <span>সুবিধাসমূহ</span>
                    {amenities.length > 0 && (
                      <Badge variant="outline" className="text-xs">
                        {amenities.length}টি নির্বাচিত
                      </Badge>
                    )}
                  </div>
                  {expandedSections.amenities ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                </CardTitle>
              </CardHeader>
              {expandedSections.amenities && (
                <CardContent className="space-y-3 animate-in slide-in-from-top-2 duration-300">
                  <Input
                    placeholder="সুবিধা খুঁজুন..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="text-sm"
                  />
                  
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {filteredAmenities.map((amenity) => (
                      <div key={amenity.id} className="flex items-center space-x-2 p-2 rounded hover:bg-muted/50 transition-colors">
                        <Checkbox 
                          id={amenity.id}
                          checked={amenities.includes(amenity.label)}
                          onCheckedChange={(checked) => handleAmenityChange(amenity.id, checked as boolean)}
                        />
                        <span className="text-sm">{amenity.icon}</span>
                        <Label htmlFor={amenity.id} className="text-sm cursor-pointer flex-1">
                          {amenity.label}
                        </Label>
                      </div>
                    ))}
                  </div>
                </CardContent>
              )}
            </Card>
          </div>
        </ScrollArea>
      </div>
    </>
  )
}
