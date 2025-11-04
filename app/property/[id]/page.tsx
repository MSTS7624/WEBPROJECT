'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { MapPin, Bed, Bath, Square, Phone, Mail, Calendar, User, Wifi, Car, Zap, Shield, Lock } from 'lucide-react'
import { ContactForm } from '@/components/contact-form'
import { ImageGallery } from '@/components/image-gallery'
import { ProtectedRoute } from '@/components/protected-route'
import { AuthDialogs } from '@/components/auth-dialogs'
import { useAuth } from '@/lib/auth'

// Sample property data - এটা পরে ডাটাবেস থেকে আসবে
const propertyData = {
  id: '1',
  title: 'সুন্দর ব্যাচেলর ফ্ল্যাট - ধানমন্ডি',
  location: 'ধানমন্ডি ২৭, ঢাকা-১২০৫',
  price: 15000,
  type: 'ব্যাচেলর ফ্ল্যাট',
  bedrooms: 2,
  bathrooms: 1,
  area: 800,
  floor: '৪র্থ তলা',
  description: 'এটি একটি সুন্দর এবং আরামদায়ক ব্যাচেলর ফ্ল্যাট। ধানমন্ডির প্রাণকেন্দ্রে অবস্থিত এই ফ্ল্যাটটি সকল ধরনের সুবিধা সহ সাজানো। পরিবহন ব্যবস্থা খুবই ভালো এবং আশেপাশে সকল ধরনের দোকানপাট রয়েছে।',
  images: [
    '/modern-apartment-dhaka-living-room.png',
    '/bedroom-apartment-dhaka.png',
    '/apartment-kitchen-dhaka.png',
    '/apartment-bathroom-dhaka.png'
  ],
  amenities: [
    { icon: Wifi, name: 'ওয়াইফাই' },
    { icon: Car, name: 'পার্কিং' },
    { icon: Zap, name: 'জেনারেটর' },
    { icon: Shield, name: 'নিরাপত্তা' }
  ],
  publisher: {
    name: 'মোহাম্মদ রহিম',
    phone: '০১৭১২৩৪৫৬৭৮',
    email: 'rahim@example.com',
    joinedDate: '২০২৩-০৬-১৫'
  },
  available: true,
  publishedDate: '২০২৪-০১-১৫'
}

function PropertyDetailsContent() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <ImageGallery images={propertyData.images} />
            
            {/* Property Info */}
            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div>
                    <h1 className="text-3xl font-bold mb-2">{propertyData.title}</h1>
                    <div className="flex items-center text-gray-600 mb-4">
                      <MapPin className="h-5 w-5 mr-2" />
                      {propertyData.location}
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-3xl font-bold text-blue-600">
                        ৳{propertyData.price.toLocaleString()}/মাস
                      </span>
                      <Badge variant={propertyData.available ? "default" : "secondary"}>
                        {propertyData.available ? 'উপলব্ধ' : 'ভাড়া হয়ে গেছে'}
                      </Badge>
                      <Badge variant="outline">{propertyData.type}</Badge>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  {/* Property Features */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="flex items-center">
                      <Bed className="h-5 w-5 mr-2 text-gray-600" />
                      <span>{propertyData.bedrooms} বেডরুম</span>
                    </div>
                    <div className="flex items-center">
                      <Bath className="h-5 w-5 mr-2 text-gray-600" />
                      <span>{propertyData.bathrooms} বাথরুম</span>
                    </div>
                    <div className="flex items-center">
                      <Square className="h-5 w-5 mr-2 text-gray-600" />
                      <span>{propertyData.area} বর্গফুট</span>
                    </div>
                    <div className="flex items-center">
                      <span className="text-gray-600">{propertyData.floor}</span>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  {/* Description */}
                  <div>
                    <h3 className="text-xl font-semibold mb-3">বিবরণ</h3>
                    <p className="text-gray-700 leading-relaxed">{propertyData.description}</p>
                  </div>
                  
                  <Separator />
                  
                  {/* Amenities */}
                  <div>
                    <h3 className="text-xl font-semibold mb-3">সুবিধাসমূহ</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {propertyData.amenities.map((amenity, index) => (
                        <div key={index} className="flex items-center">
                          <amenity.icon className="h-5 w-5 mr-2 text-blue-600" />
                          <span>{amenity.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Sidebar */}
          <div className="space-y-6">
            {/* Publisher Info */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <User className="h-5 w-5 mr-2" />
                  প্রকাশকের তথ্য
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="font-semibold">{propertyData.publisher.name}</p>
                  <div className="flex items-center text-sm text-gray-600 mt-1">
                    <Calendar className="h-4 w-4 mr-1" />
                    যোগদান: {propertyData.publisher.joinedDate}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Button className="w-full" size="lg">
                    <Phone className="h-4 w-4 mr-2" />
                    {propertyData.publisher.phone}
                  </Button>
                  <Button variant="outline" className="w-full">
                    <Mail className="h-4 w-4 mr-2" />
                    ইমেইল করুন
                  </Button>
                </div>
              </CardContent>
            </Card>
            
            {/* Contact Form */}
            <ContactForm propertyId={propertyData.id} />
          </div>
        </div>
      </div>
    </div>
  )
}

function LoginRequiredMessage({ onShowLogin }: { onShowLogin: () => void }) {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="max-w-md mx-auto text-center p-8">
        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <Lock className="h-10 w-10 text-primary" />
        </div>
        <h1 className="text-2xl font-bold mb-4">লগইন প্রয়োজন</h1>
        <p className="text-muted-foreground mb-6">
          প্রপার্টির বিস্তারিত দেখতে আপনাকে লগইন করতে হবে
        </p>
        <Button onClick={onShowLogin} className="w-full">
          লগইন করুন
        </Button>
      </div>
    </div>
  )
}

export default function PropertyDetailsPage({ params }: { params: { id: string } }) {
  const [showLoginDialog, setShowLoginDialog] = useState(false)
  const [showRegisterDialog, setShowRegisterDialog] = useState(false)
  const { isAuthenticated, isLoading } = useAuth()

  const switchToRegister = () => {
    setShowLoginDialog(false)
    setShowRegisterDialog(true)
  }

  const switchToLogin = () => {
    setShowRegisterDialog(false)
    setShowLoginDialog(true)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">লোড হচ্ছে...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return (
      <>
        <LoginRequiredMessage onShowLogin={() => setShowLoginDialog(true)} />
        <AuthDialogs
          loginOpen={showLoginDialog}
          registerOpen={showRegisterDialog}
          onLoginOpenChange={setShowLoginDialog}
          onRegisterOpenChange={setShowRegisterDialog}
          onSwitchToRegister={switchToRegister}
          onSwitchToLogin={switchToLogin}
        />
      </>
    )
  }

  return <PropertyDetailsContent />
}
