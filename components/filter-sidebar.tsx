'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Filter, X, MapPin, Home, Bed, Bath, Zap, ChevronRight, ChevronDown, DollarSign } from 'lucide-react'
import { useFilters, locationData } from '@/lib/filters'
import { useTranslation } from '@/lib/language'

export function FilterSidebar() {
  const [isOpen, setIsOpen] = useState(false)
  const [expandedSections, setExpandedSections] = useState({
    location: true,
    propertyType: true,
    rooms: true,
    price: true,
    amenities: false
  })

  const { t } = useTranslation()
  const {
    division, district, thana, propertyTypes, priceRange, bedrooms, bathrooms, amenities,
    setDivision, setDistrict, setThana, setPropertyTypes, setPriceRange, setBedrooms, setBathrooms, setAmenities, clearFilters
  } = useFilters()

  // Listen for toggle filter event from header
  useEffect(() => {
    const handleToggleFilter = () => {
      setIsOpen(prev => !prev)
    }

    window.addEventListener('toggleFilter', handleToggleFilter)
    return () => window.removeEventListener('toggleFilter', handleToggleFilter)
  }, [])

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
    { id: 'intercom', label: 'ইন্টারকম', icon: '📞' },
    { id: 'rooftop', label: 'রুফটপ', icon: '🏠' },
    { id: 'gym', label: 'জিম', icon: '💪' }
  ]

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

  const handleDivisionChange = (value: string) => {
    const actualValue = value === "any" ? "" : value
    setDivision(actualValue)
    setDistrict('')
    setThana('')
  }

  const handleDistrictChange = (value: string) => {
    const actualValue = value === "any" ? "" : value
    setDistrict(actualValue)
    setThana('')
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

  const activeFilterCount = getActiveFilterCount()

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed top-16 left-0 h-[calc(100vh-4rem)] w-80 bg-background border-r shadow-lg z-50
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static lg:h-auto lg:shadow-none
      `}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b">
            <div className="flex items-center gap-2">
              <Filter className="h-5 w-5 text-blue-600" />
              <h2 className="text-lg font-semibold">ফিল্টার</h2>
              {activeFilterCount > 0 && (
                <Badge variant="secondary" className="text-xs">
                  {activeFilterCount}
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={clearFilters}>
                <X className="h-4 w-4" />
              </Button>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => setIsOpen(false)}
                className="lg:hidden"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Content */}
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-6">
              {/* Location Section */}
              <div className="space-y-3">
                <Button
                  variant="ghost"
                  className="w-full justify-between p-0 h-auto"
                  onClick={() => toggleSection('location')}
                >
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-blue-600" />
                    <span className="font-medium">অবস্থান</span>
                  </div>
                  {expandedSections.location ? 
                    <ChevronDown className="h-4 w-4" /> : 
                    <ChevronRight className="h-4 w-4" />
                  }
                </Button>

                {expandedSections.location && (
                  <div className="space-y-3 pl-6">
                    <Select value={division || "any"} onValueChange={handleDivisionChange}>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="বিভাগ নির্বাচন করুন" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="any">সব বিভাগ</SelectItem>
                        {Object.keys(locationData).map((div) => (
                          <SelectItem key={div} value={div}>
                            {div}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    {division && (
                      <Select value={district || "any"} onValueChange={handleDistrictChange}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="জেলা নির্বাচন করুন" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="any">সব জেলা</SelectItem>
                          {Object.keys(locationData[division as keyof typeof locationData] || {}).map((dist) => (
                            <SelectItem key={dist} value={dist}>
                              {dist}
                            </SelectItem>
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
                            <SelectItem key={th} value={th}>
                              {th}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  </div>
                )}
              </div>

              <Separator />

              {/* Property Type Section */}
              <div className="space-y-3">
                <Button
                  variant="ghost"
                  className="w-full justify-between p-0 h-auto"
                  onClick={() => toggleSection('propertyType')}
                >
                  <div className="flex items-center gap-2">
                    <Home className="h-4 w-4 text-blue-600" />
                    <span className="font-medium">মেসের ধরন</span>
                  </div>
                  {expandedSections.propertyType ? 
                    <ChevronDown className="h-4 w-4" /> : 
                    <ChevronRight className="h-4 w-4" />
                  }
                </Button>

                {expandedSections.propertyType && (
                  <div className="space-y-2 pl-6">
                    {propertyTypeOptions.map((type) => (
                      <div key={type.id} className="flex items-center space-x-2">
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
                  </div>
                )}
              </div>

              <Separator />

              {/* Room Configuration */}
              <div className="space-y-3">
                <Button
                  variant="ghost"
                  className="w-full justify-between p-0 h-auto"
                  onClick={() => toggleSection('rooms')}
                >
                  <div className="flex items-center gap-2">
                    <Bed className="h-4 w-4 text-blue-600" />
                    <span className="font-medium">রুম কনফিগারেশন</span>
                  </div>
                  {expandedSections.rooms ? 
                    <ChevronDown className="h-4 w-4" /> : 
                    <ChevronRight className="h-4 w-4" />
                  }
                </Button>

                {expandedSections.rooms && (
                  <div className="space-y-3 pl-6">
                    <div>
                      <Label className="text-xs font-medium mb-1 block">বেডরুম</Label>
                      <Select value={bedrooms || "any"} onValueChange={(value) => setBedrooms(value === "any" ? "" : value)}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="যেকোনো" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="any">যেকোনো</SelectItem>
                          <SelectItem value="1">১+</SelectItem>
                          <SelectItem value="2">২+</SelectItem>
                          <SelectItem value="3">৩+</SelectItem>
                          <SelectItem value="4">৪+</SelectItem>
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
                          <SelectItem value="1">১+</SelectItem>
                          <SelectItem value="2">২+</SelectItem>
                          <SelectItem value="3">৩+</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                )}
              </div>

              <Separator />

              {/* Price Range */}
              <div className="space-y-3">
                <Button
                  variant="ghost"
                  className="w-full justify-between p-0 h-auto"
                  onClick={() => toggleSection('price')}
                >
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4 text-blue-600" />
                    <span className="font-medium">মূল্য পরিসীমা</span>
                  </div>
                  {expandedSections.price ? 
                    <ChevronDown className="h-4 w-4" /> : 
                    <ChevronRight className="h-4 w-4" />
                  }
                </Button>

                {expandedSections.price && (
                  <div className="space-y-3 pl-6">
                    <div className="text-center">
                      <div className="text-sm font-medium text-blue-600">
                        ৳{priceRange[0].toLocaleString()} - ৳{priceRange[1].toLocaleString()}
                      </div>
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
                  </div>
                )}
              </div>

              <Separator />

              {/* Amenities */}
              <div className="space-y-3">
                <Button
                  variant="ghost"
                  className="w-full justify-between p-0 h-auto"
                  onClick={() => toggleSection('amenities')}
                >
                  <div className="flex items-center gap-2">
                    <Zap className="h-4 w-4 text-blue-600" />
                    <span className="font-medium">সুবিধাসমূহ</span>
                  </div>
                  {expandedSections.amenities ? 
                    <ChevronDown className="h-4 w-4" /> : 
                    <ChevronRight className="h-4 w-4" />
                  }
                </Button>

                {expandedSections.amenities && (
                  <div className="space-y-2 pl-6 max-h-48 overflow-y-auto">
                    {amenityOptions.map((amenity) => (
                      <div key={amenity.id} className="flex items-center space-x-2">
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
                )}
              </div>

              {/* Active Filters */}
              {activeFilterCount > 0 && (
                <>
                  <Separator />
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium">সক্রিয় ফিল্টার</h4>
                    <div className="flex flex-wrap gap-1">
                      {division && (
                        <Badge variant="secondary" className="text-xs">
                          📍 {division}
                          <X className="h-3 w-3 ml-1 cursor-pointer" onClick={() => setDivision('')} />
                        </Badge>
                      )}
                      {district && (
                        <Badge variant="secondary" className="text-xs">
                          🏙️ {district}
                          <X className="h-3 w-3 ml-1 cursor-pointer" onClick={() => setDistrict('')} />
                        </Badge>
                      )}
                      {thana && (
                        <Badge variant="secondary" className="text-xs">
                          🏘️ {thana}
                          <X className="h-3 w-3 ml-1 cursor-pointer" onClick={() => setThana('')} />
                        </Badge>
                      )}
                      {propertyTypes.map(type => (
                        <Badge key={type} variant="secondary" className="text-xs">
                          🏠 {propertyTypeOptions.find(t => t.id === type)?.label}
                          <X className="h-3 w-3 ml-1 cursor-pointer" onClick={() => setPropertyTypes(propertyTypes.filter(t => t !== type))} />
                        </Badge>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </ScrollArea>
        </div>
      </div>
    </>
  )
}
