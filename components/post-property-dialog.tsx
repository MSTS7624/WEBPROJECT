'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { CheckCircle, AlertCircle, Loader2, Upload, X, MapPin, Home, Bed, Bath, Square, Zap } from 'lucide-react'
import { locationData } from '@/lib/filters'

interface PostPropertyDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function PostPropertyDialog({ open, onOpenChange }: PostPropertyDialogProps) {
  const [currentStep, setCurrentStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null)
  const [formData, setFormData] = useState({
    // Basic Info
    title: '',
    description: '',
    propertyType: '',
    
    // Location
    division: '',
    district: '',
    thana: '',
    address: '',
    
    // Property Details
    bedrooms: '',
    bathrooms: '',
    area: '',
    floor: '',
    
    // Pricing
    rent: '',
    advance: '',
    serviceCharge: '',
    
    // Amenities
    amenities: [] as string[],
    
    // Contact
    contactName: '',
    contactPhone: '',
    contactEmail: '',
    
    // Images
    images: [] as File[],
    
    // Additional
    availableFrom: '',
    preferredTenant: '',
    rules: '',
    nearbyPlaces: ''
  })

  const propertyTypes = [
    { value: 'bachelor', label: 'ব্যাচেলর', icon: '🏠' },
    { value: 'family', label: 'ফ্যামিলি', icon: '🏡' },
    { value: 'sublet', label: 'সাবলেট', icon: '🏢' },
    { value: 'hostel', label: 'হোস্টেল', icon: '🏨' },
    { value: 'office', label: 'অফিস স্পেস', icon: '🏢' },
    { value: 'shop', label: 'দোকান', icon: '🏪' }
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
    { id: 'gym', label: 'জিম', icon: '💪' },
    { id: 'swimming', label: 'সুইমিং পুল', icon: '🏊' },
    { id: 'garden', label: 'বাগান', icon: '🌳' }
  ]

  const handleAmenityChange = (amenityId: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        amenities: [...prev.amenities, amenityId]
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        amenities: prev.amenities.filter(a => a !== amenityId)
      }))
    }
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    setFormData(prev => ({
      ...prev,
      images: [...prev.images, ...files].slice(0, 10) // Max 10 images
    }))
  }

  const removeImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }))
  }




const handleSubmit = async () => {
  setIsLoading(true);
  setAlert(null);

  try {
    const formDataToSend = new FormData();

    // ✅ API KEY add
    formDataToSend.append("api_key", "MY_SECRET_KEY"); // 👉 backend এর সাথে match করতে হবে

    // ✅ সব ফিল্ড add
    Object.entries(formData).forEach(([key, value]) => {
      if (Array.isArray(value)) {
        value.forEach((v) => formDataToSend.append(`${key}[]`, v));
      } else {
        formDataToSend.append(key, value as any);
      }
    });

    // ✅ ইমেজ add
    if (formData.images && formData.images.length > 0) {
      formData.images.forEach((file) => {
        formDataToSend.append("images[]", file);
      });
    }

    const res = await fetch("https://msts.live/tolet/post_property.php", {
      method: "POST",
      body: formDataToSend,
    });

    // ✅ Raw response check
    const rawText = await res.text();
    console.log("Raw response from server:", rawText);

    let data;
    try {
      data = JSON.parse(rawText);
    } catch (e) {
      setAlert({
        type: "error",
        message: "সার্ভার থেকে invalid response এসেছে! (JSON নয়)",
      });
      return;
    }

    if (data.success) {
      setAlert({
        type: "success",
        message: "আপনার পোস্ট সফলভাবে প্রকাশিত হয়েছে!",
      });
      setTimeout(() => {
        onOpenChange(false);
        setCurrentStep(1);
      }, 2000);
    } else {
      setAlert({
        type: "error",
        message: data.message || "কিছু ভুল হয়েছে!",
      });
    }
  } catch (error: any) {
    console.error("Fetch Error:", error);
    setAlert({ type: "error", message: "সার্ভারে সমস্যা হয়েছে!" });
  } finally {
    setIsLoading(false);
  }
};








  const nextStep = () => {
    if (currentStep < 4) setCurrentStep(currentStep + 1)
  }

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1)
  }

  const steps = [
    { number: 1, title: 'মৌলিক তথ্য', icon: Home },
    { number: 2, title: 'অবস্থান ও বিবরণ', icon: MapPin },
    { number: 3, title: 'সুবিধা ও ছবি', icon: Zap },
    { number: 4, title: 'যোগাযোগ ও প্রকাশ', icon: CheckCircle }
  ]

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>


      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">


        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center">নতুন পোস্ট করুন</DialogTitle>
          <DialogDescription className="text-center">
            আপনার প্রপার্টির তথ্য দিয়ে একটি নতুন পোস্ট তৈরি করুন
          </DialogDescription>
        </DialogHeader>



        {/* Progress Steps */}
        <div className="flex justify-between items-center mb-6 px-4">
          {steps.map((step, index) => (
            <div key={step.number} className="flex items-center">
              <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all ${
                currentStep >= step.number 
                  ? 'bg-primary border-primary text-primary-foreground' 
                  : 'border-muted-foreground text-muted-foreground'
              }`}>
                {currentStep > step.number ? (
                  <CheckCircle className="h-5 w-5" />
                ) : (
                  <step.icon className="h-5 w-5" />
                )}
              </div>
              {index < steps.length - 1 && (
                <div className={`w-12 h-0.5 mx-2 ${
                  currentStep > step.number ? 'bg-primary' : 'bg-muted'
                }`} />
              )}
            </div>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto px-1">
          {alert && (
            <Alert className={`mb-4 ${alert.type === 'success' ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}`}>
              {alert.type === 'success' ? (
                <CheckCircle className="h-4 w-4 text-green-600" />
              ) : (
                <AlertCircle className="h-4 w-4 text-red-600" />
              )}
              <AlertDescription className={alert.type === 'success' ? 'text-green-800' : 'text-red-800'}>
                {alert.message}
              </AlertDescription>
            </Alert>
          )}




          {/* Step 1: Basic Info */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Home className="h-5 w-5 text-primary" />
                    মৌলিক তথ্য
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="title">পোস্টের শিরোনাম *</Label>
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) => setFormData({...formData, title: e.target.value})}
                      placeholder="যেমন: সুন্দর ব্যাচেলর ফ্ল্যাট - ধানমন্ডি"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="propertyType">প্রপার্টির ধরন *</Label>
                    <Select value={formData.propertyType} onValueChange={(value) => setFormData({...formData, propertyType: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="প্রপার্টির ধরন নির্বাচন করুন" />
                      </SelectTrigger>
                      <SelectContent>
                        {propertyTypes.map((type) => (
                          <SelectItem key={type.value} value={type.value}>
                            <div className="flex items-center gap-2">
                              <span>{type.icon}</span>
                              <span>{type.label}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <Label htmlFor="bedrooms">বেডরুম</Label>
                      <Select value={formData.bedrooms} onValueChange={(value) => setFormData({...formData, bedrooms: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="বেডরুম" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">১টি</SelectItem>
                          <SelectItem value="2">২টি</SelectItem>
                          <SelectItem value="3">৩টি</SelectItem>
                          <SelectItem value="4">৪টি</SelectItem>
                          <SelectItem value="5+">৫+ টি</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="bathrooms">বাথরুম</Label>
                      <Select value={formData.bathrooms} onValueChange={(value) => setFormData({...formData, bathrooms: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="বাথরুম" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">১টি</SelectItem>
                          <SelectItem value="2">২টি</SelectItem>
                          <SelectItem value="3">৩টি</SelectItem>
                          <SelectItem value="4+">৪+ টি</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="area">আয়তন (বর্গফুট)</Label>
                      <Input
                        id="area"
                        value={formData.area}
                        onChange={(e) => setFormData({...formData, area: e.target.value})}
                        placeholder="৮০০"
                        type="number"
                      />
                    </div>

                    <div>
                      <Label htmlFor="floor">তলা</Label>
                      <Input
                        id="floor"
                        value={formData.floor}
                        onChange={(e) => setFormData({...formData, floor: e.target.value})}
                        placeholder="৪র্থ তলা"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="rent">ভাড়া (মাসিক) *</Label>
                      <Input
                        id="rent"
                        value={formData.rent}
                        onChange={(e) => setFormData({...formData, rent: e.target.value})}
                        placeholder="১৫০০০"
                        type="number"
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="advance">অগ্রিম</Label>
                      <Input
                        id="advance"
                        value={formData.advance}
                        onChange={(e) => setFormData({...formData, advance: e.target.value})}
                        placeholder="৩০০০০"
                        type="number"
                      />
                    </div>

                    <div>
                      <Label htmlFor="serviceCharge">সার্ভিস চার্জ</Label>
                      <Input
                        id="serviceCharge"
                        value={formData.serviceCharge}
                        onChange={(e) => setFormData({...formData, serviceCharge: e.target.value})}
                        placeholder="২০০০"
                        type="number"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}



          {/* Step 2: Location & Description */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    অবস্থান
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="division">বিভাগ *</Label>
                      <Select value={formData.division} onValueChange={(value) => {
                        setFormData({...formData, division: value, district: '', thana: ''})
                      }}>
                        <SelectTrigger>
                          <SelectValue placeholder="বিভাগ নির্বাচন করুন" />
                        </SelectTrigger>
                        <SelectContent>
                          {Object.keys(locationData).map((div) => (
                            <SelectItem key={div} value={div}>{div}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="district">জেলা *</Label>
                      <Select value={formData.district} onValueChange={(value) => {
                        setFormData({...formData, district: value, thana: ''})
                      }} disabled={!formData.division}>
                        <SelectTrigger>
                          <SelectValue placeholder="জেলা নির্বাচন করুন" />
                        </SelectTrigger>
                        <SelectContent>
                          {formData.division && Object.keys(locationData[formData.division as keyof typeof locationData] || {}).map((dist) => (
                            <SelectItem key={dist} value={dist}>{dist}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                      <div>
                        <Label htmlFor="thana">থানা/এলাকা *</Label>
                        <Select value={formData.thana} onValueChange={(value) =>
                           setFormData({...formData, thana: value})} disabled={!formData.district}>
                          <SelectTrigger>
                            <SelectValue placeholder="থানা/এলাকা নির্বাচন করুন" />
                          </SelectTrigger>
                          <SelectContent>
                        {formData.division && formData.district && locationData[formData.division as 
                        keyof typeof locationData]?.[formData.district as keyof typeof 
                          locationData[keyof typeof locationData]]?.map((th: string) => (
                          <SelectItem key={th} value={th}>{th}</SelectItem>
                        ))}

                          </SelectContent>
                        </Select>
                      </div>
                  </div>

                  <div>
                    <Label htmlFor="address">সম্পূর্ণ ঠিকানা *</Label>
                    <Textarea
                      id="address"
                      value={formData.address}
                      onChange={(e) => setFormData({...formData, address: e.target.value})}
                      placeholder="বাড়ি/রোড নম্বর, এলাকার নাম সহ সম্পূর্ণ ঠিকানা লিখুন"
                      rows={3}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="description">বিস্তারিত বিবরণ *</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                      placeholder="প্রপার্টির বিস্তারিত বিবরণ, বিশেষ সুবিধা, আশেপাশের পরিবেশ ইত্যাদি লিখুন"
                      rows={5}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="nearbyPlaces">আশেপাশের গুরুত্বপূর্ণ স্থান</Label>
                    <Textarea
                      id="nearbyPlaces"
                      value={formData.nearbyPlaces}
                      onChange={(e) => setFormData({...formData, nearbyPlaces: e.target.value})}
                      placeholder="যেমন: স্কুল, কলেজ, হাসপাতাল, বাজার, বাস স্টপ ইত্যাদি"
                      rows={3}
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          )}



          {/* Step 3: Amenities & Images */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="h-5 w-5 text-primary" />
                    সুবিধাসমূহ
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                    {amenityOptions.map((amenity) => (
                      <div key={amenity.id} className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-muted/50 transition-colors">
                        <Checkbox 
                          id={amenity.id}
                          checked={formData.amenities.includes(amenity.id)}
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
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Upload className="h-5 w-5 text-primary" />
                    ছবি আপলোড করুন
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Step 3: Amenities & Images সেকশনে গিয়ে এই কোডটি রিপ্লেস করুন */}

<div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
  <Upload className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
  <p className="text-sm text-muted-foreground mb-4">
    ছবি আপলোড করতে ক্লিক করুন (সর্বোচ্চ ১০টি)
  </p>
  
  {/* ইনপুট ফিল্ডটি লেবেলের আগেই রাখুন */}
  <input
    type="file"
    multiple
    accept="image/*"
    onChange={handleImageUpload}
    className="hidden"
    id="image-upload"
  />
  
  <Label 
    htmlFor="image-upload" 
    className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2 cursor-pointer"
  >
    ছবি নির্বাচন করুন
  </Label>
</div>

                  {formData.images.length > 0 && (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                      {formData.images.map((image, index) => (
                        <div key={index} className="relative group">
                          <img
                            src={URL.createObjectURL(image) || "/placeholder.svg"}
                            alt={`Upload ${index + 1}`}
                            className="w-full h-24 object-cover rounded-lg"
                          />
                          <Button
                            variant="destructive"
                            size="sm"
                            className="absolute top-1 right-1 h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={() => removeImage(index)}
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}



          {/* Step 4: Contact & Publish */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-primary" />
                    যোগাযোগের তথ্য
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="contactName">যোগাযোগকারীর নাম *</Label>
                    <Input
                      id="contactName"
                      value={formData.contactName}
                      onChange={(e) => setFormData({...formData, contactName: e.target.value})}
                      placeholder="আপনার নাম"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="contactPhone">ফোন নম্বর *</Label>
                      <Input
                        id="contactPhone"
                        value={formData.contactPhone}
                        onChange={(e) => setFormData({...formData, contactPhone: e.target.value})}
                        placeholder="০১৭xxxxxxxx"
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="contactEmail">ইমেইল</Label>
                      <Input
                        id="contactEmail"
                        type="email"
                        value={formData.contactEmail}
                        onChange={(e) => setFormData({...formData, contactEmail: e.target.value})}
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="availableFrom">কখন থেকে উপলব্ধ</Label>
                    <Input
                      id="availableFrom"
                      type="date"
                      value={formData.availableFrom}
                      onChange={(e) => setFormData({...formData, availableFrom: e.target.value})}
                    />
                  </div>

                  <div>
                    <Label htmlFor="preferredTenant">পছন্দের ভাড়াটিয়া</Label>
                    <Select value={formData.preferredTenant} onValueChange={(value) => setFormData({...formData, preferredTenant: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="পছন্দের ভাড়াটিয়ার ধরন" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="any">যেকোনো</SelectItem>
                        <SelectItem value="bachelor">ব্যাচেলর</SelectItem>
                        <SelectItem value="family">ফ্যামিলি</SelectItem>
                        <SelectItem value="female">মহিলা</SelectItem>
                        <SelectItem value="student">ছাত্র/ছাত্রী</SelectItem>
                        <SelectItem value="professional">চাকরিজীবী</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="rules">নিয়মকানুন</Label>
                    <Textarea
                      id="rules"
                      value={formData.rules}
                      onChange={(e) => setFormData({...formData, rules: e.target.value})}
                      placeholder="যেমন: ধূমপান নিষেধ, পোষা প্রাণী নিষেধ, রাত ১০টার পর শব্দ নিষেধ ইত্যাদি"
                      rows={3}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Summary */}
              <Card>
                <CardHeader>
                  <CardTitle>পোস্ট সারসংক্ষেপ</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="font-medium">শিরোনাম:</span>
                    <span>{formData.title || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">ধরন:</span>
                    <span>{propertyTypes.find(t => t.value === formData.propertyType)?.label || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">অবস্থান:</span>
                    <span>{formData.thana && formData.district ? `${formData.thana}, ${formData.district}` : 'N/A'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">ভাড়া:</span>
                    <span className="text-primary font-bold">৳{formData.rent ? Number(formData.rent).toLocaleString() : 'N/A'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">ছবি:</span>
                    <span>{formData.images.length}টি</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">সুবিধা:</span>
                    <span>{formData.amenities.length}টি</span>
                  </div>
                </CardContent>
              </Card>


            </div>
          )}


        </div>



        {/* Navigation Buttons */}
        <div className="flex justify-between items-center pt-6 border-t">
          <Button 
            variant="outline" 
            onClick={prevStep} 
            disabled={currentStep === 1 || isLoading}
          >
            পূর্ববর্তী
          </Button>
          
          <div className="text-sm text-muted-foreground">
            ধাপ {currentStep} / {steps.length}
          </div>
          
          {currentStep < 4 ? (
            <Button onClick={nextStep} disabled={isLoading}>
              পরবর্তী
            </Button>
          ) : (
            <Button onClick={handleSubmit} disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  প্রকাশ করা হচ্ছে...
                </>
              ) : (
                'পোস্ট প্রকাশ করুন'
              )}
            </Button>
          )}
        </div>



      </DialogContent>
    </Dialog>
  )
}
