'use client'

import { useState, useEffect } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Filter, X, MapPin, Home, Bed, Bath, Zap } from 'lucide-react'
import { useFilters, locationData } from '@/lib/filters'
import { useTranslation } from '@/lib/language'

interface FilterDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function FilterDialog({ open, onOpenChange }: FilterDialogProps) {
  const { t } = useTranslation()
  const {
    division, district, thana, propertyTypes, priceRange, bedrooms, bathrooms, amenities,
    setDivision, setDistrict, setThana, setPropertyTypes, setPriceRange, setBedrooms, setBathrooms, setAmenities, clearFilters
  } = useFilters()

  const [localPriceRange, setLocalPriceRange] = useState(priceRange)

  // Reset local price range when dialog opens
  useEffect(() => {
    if (open) {
      setLocalPriceRange(priceRange)
    }
  }, [open, priceRange])

  const propertyTypeOptions = [
    { id: 'bachelor', label: t('bachelor'), icon: Home },
    { id: 'family', label: t('family'), icon: Home },
    { id: 'sublet', label: t('sublet'), icon: Home },
    { id: 'hostel', label: t('hostel'), icon: Home },
    { id: 'office', label: t('office'), icon: Home }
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

  const applyFilters = () => {
    setPriceRange(localPriceRange)
    onOpenChange(false)
  }

  const handleDivisionChange = (value: string) => {
    const actualValue = value === "none" ? "" : value
    setDivision(actualValue)
    setDistrict('') // Reset district when division changes
    setThana('') // Reset thana when division changes
  }

  const handleDistrictChange = (value: string) => {
    const actualValue = value === "none" ? "" : value
    setDistrict(actualValue)
    setThana('') // Reset thana when district changes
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
    if (localPriceRange[0] !== 1000 || localPriceRange[1] !== 50000) count++
    return count
  }

  const activeFilterCount = getActiveFilterCount()

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="flex items-center text-xl">
              <Filter className="h-6 w-6 mr-3 text-blue-600" />
              ফিল্টার এবং সার্চ
            </DialogTitle>
            <div className="flex items-center gap-2">
              {activeFilterCount > 0 && (
                <Badge variant="secondary" className="text-sm">
                  {activeFilterCount}টি ফিল্টার সক্রিয়
                </Badge>
              )}
              <Button variant="ghost" size="sm" onClick={clearFilters}>
                <X className="h-4 w-4 mr-1" />
                সব মুছুন
              </Button>
            </div>
          </div>
        </DialogHeader>
        
        <div className="flex-1 overflow-y-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-1">
            {/* Left Column */}
            <div className="space-y-6">
              {/* Location Section */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-4">
                  <MapPin className="h-5 w-5 text-blue-600" />
                  <h3 className="text-lg font-semibold">অবস্থান নির্বাচন</h3>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <Label className="text-sm font-medium mb-2 block">বিভাগ</Label>
                    <Select value={division || "none"} onValueChange={(value) => handleDivisionChange(value === "none" ? "" : value)}>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="বিভাগ নির্বাচন করুন" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">সব বিভাগ</SelectItem>
                        {Object.keys(locationData).map((div) => (
                          <SelectItem key={div} value={div}>
                            {div}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {division && (
                    <div>
                      <Label className="text-sm font-medium mb-2 block">জেলা</Label>
                      <Select value={district || "none"} onValueChange={(value) => handleDistrictChange(value === "none" ? "" : value)}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="জেলা নির্বাচন করুন" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="none">সব জেলা</SelectItem>
                          {Object.keys(locationData[division as keyof typeof locationData] || {}).map((dist) => (
                            <SelectItem key={dist} value={dist}>
                              {dist}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}

                  {district && locationData[division as keyof typeof locationData]?.[district as keyof typeof locationData[keyof typeof locationData]] && (
                    <div>
                      <Label className="text-sm font-medium mb-2 block">থানা/এলাকা</Label>
                      <Select value={thana || "none"} onValueChange={(value) => setThana(value === "none" ? "" : value)}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="থানা/এলাকা নির্বাচন করুন" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="none">সব থানা/এলাকা</SelectItem>
                          {locationData[division as keyof typeof locationData][district as keyof typeof locationData[keyof typeof locationData]]?.map((th) => (
                            <SelectItem key={th} value={th}>
                              {th}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}
                </div>
              </div>

              <Separator />

              {/* Property Type Section */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-4">
                  <Home className="h-5 w-5 text-blue-600" />
                  <h3 className="text-lg font-semibold">মেসের ধরন</h3>
                </div>
                
                <div className="grid grid-cols-1 gap-3">
                  {propertyTypeOptions.map((type) => (
                    <div key={type.id} className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-muted/50 transition-colors">
                      <Checkbox 
                        id={type.id}
                        checked={propertyTypes.includes(type.id)}
                        onCheckedChange={(checked) => handlePropertyTypeChange(type.id, checked as boolean)}
                      />
                      <type.icon className="h-4 w-4 text-muted-foreground" />
                      <Label htmlFor={type.id} className="text-sm font-medium cursor-pointer flex-1">
                        {type.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Room Configuration */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-4">
                  <Bed className="h-5 w-5 text-blue-600" />
                  <h3 className="text-lg font-semibold">রুম কনফিগারেশন</h3>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium mb-2 block">বেডরুম</Label>
                    <Select value={bedrooms || "any"} onValueChange={(value) => setBedrooms(value === "any" ? "" : value)}>
                      <SelectTrigger>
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
                    <Label className="text-sm font-medium mb-2 block">বাথরুম</Label>
                    <Select value={bathrooms || "any"} onValueChange={(value) => setBathrooms(value === "any" ? "" : value)}>
                      <SelectTrigger>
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
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {/* Price Range Section */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xl">💰</span>
                  <h3 className="text-lg font-semibold">মূল্য পরিসীমা</h3>
                </div>
                
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">
                      ৳{localPriceRange[0].toLocaleString()} - ৳{localPriceRange[1].toLocaleString()}
                    </div>
                    <div className="text-sm text-muted-foreground">প্রতি মাসে</div>
                  </div>
                  
                  <Slider
                    value={localPriceRange}
                    onValueChange={setLocalPriceRange}
                    max={100000}
                    min={1000}
                    step={1000}
                    className="w-full"
                  />
                  
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>৳১,০০০</span>
                    <span>৳১,০০,০০০</span>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Amenities Section */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-4">
                  <Zap className="h-5 w-5 text-blue-600" />
                  <h3 className="text-lg font-semibold">সুবিধাসমূহ</h3>
                </div>
                
                <div className="grid grid-cols-1 gap-2 max-h-60 overflow-y-auto">
                  {amenityOptions.map((amenity) => (
                    <div key={amenity.id} className="flex items-center space-x-3 p-2 border rounded-lg hover:bg-muted/50 transition-colors">
                      <Checkbox 
                        id={amenity.id}
                        checked={amenities.includes(amenity.label)}
                        onCheckedChange={(checked) => handleAmenityChange(amenity.id, checked as boolean)}
                      />
                      <span className="text-lg">{amenity.icon}</span>
                      <Label htmlFor={amenity.id} className="text-sm font-medium cursor-pointer flex-1">
                        {amenity.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Active Filters */}
              {activeFilterCount > 0 && (
                <>
                  <Separator />
                  <div className="space-y-3">
                    <h4 className="text-sm font-medium">সক্রিয় ফিল্টার</h4>
                    <div className="flex flex-wrap gap-2">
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
          </div>
        </div>
        
        <div className="flex gap-3 pt-6 border-t bg-background">
          <Button variant="outline" onClick={() => onOpenChange(false)} className="flex-1">
            বাতিল
          </Button>
          <Button onClick={applyFilters} className="flex-1 bg-blue-600 hover:bg-blue-700">
            ফিল্টার প্রয়োগ করুন ({activeFilterCount})
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
