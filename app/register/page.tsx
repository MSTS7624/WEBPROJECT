'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Checkbox } from '@/components/ui/checkbox'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { User, Building, Eye, EyeOff, CheckCircle, AlertCircle, Loader2 } from 'lucide-react'
import { useAuth } from '@/lib/auth'

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    userType: 'tenant' as 'tenant' | 'publisher',
    agreeToTerms: false,
    businessName: '',
    businessType: '',
    address: ''
  })

  const { register, isLoading } = useAuth()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setAlert(null)

    // Validation
    if (formData.password !== formData.confirmPassword) {
      setAlert({ type: 'error', message: 'পাসওয়ার্ড মিলছে না!' })
      return
    }

    if (formData.password.length < 6) {
      setAlert({ type: 'error', message: 'পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে!' })
      return
    }

    if (!formData.agreeToTerms) {
      setAlert({ type: 'error', message: 'শর্তাবলী মেনে নিতে হবে!' })
      return
    }

    try {
      const result = await register(formData)
      
      if (result.success) {
        setAlert({ type: 'success', message: result.message })
        // Redirect to dashboard after successful registration
        setTimeout(() => {
          router.push('/dashboard')
        }, 1500)
      } else {
        setAlert({ type: 'error', message: result.message })
      }
    } catch (error) {
      setAlert({ type: 'error', message: 'কিছু ভুল হয়েছে! আবার চেষ্টা করুন।' })
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">অ্যাকাউন্ট তৈরি করুন</CardTitle>
          <CardDescription>
            আপনার তথ্য দিয়ে নতুন অ্যাকাউন্ট তৈরি করুন
          </CardDescription>
        </CardHeader>
        
        <CardContent>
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

          <Tabs defaultValue="tenant" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger 
                value="tenant" 
                className="flex items-center"
                onClick={() => setFormData({...formData, userType: 'tenant'})}
              >
                <User className="h-4 w-4 mr-2" />
                ভাড়াটিয়া
              </TabsTrigger>
              <TabsTrigger 
                value="publisher" 
                className="flex items-center"
                onClick={() => setFormData({...formData, userType: 'publisher'})}
              >
                <Building className="h-4 w-4 mr-2" />
                পাবলিশার
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="tenant">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="name">পূর্ণ নাম *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="আপনার পূর্ণ নাম লিখুন"
                    required
                    disabled={isLoading}
                  />
                </div>
                
                <div>
                  <Label htmlFor="email">ইমেইল *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="your@email.com"
                    required
                    disabled={isLoading}
                  />
                </div>
                
                <div>
                  <Label htmlFor="phone">ফোন নম্বর *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    placeholder="০১৭xxxxxxxx"
                    required
                    disabled={isLoading}
                  />
                </div>
                
                <div>
                  <Label htmlFor="password">পাসওয়ার্ড *</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                      placeholder="কমপক্ষে ৬ অক্ষর"
                      required
                      disabled={isLoading}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3"
                      onClick={() => setShowPassword(!showPassword)}
                      disabled={isLoading}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="confirmPassword">পাসওয়ার্ড নিশ্চিত করুন *</Label>
                  <div className="relative">
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      value={formData.confirmPassword}
                      onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                      placeholder="পাসওয়ার্ড পুনরায় লিখুন"
                      required
                      disabled={isLoading}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      disabled={isLoading}
                    >
                      {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="terms"
                    checked={formData.agreeToTerms}
                    onCheckedChange={(checked) => setFormData({...formData, agreeToTerms: checked as boolean})}
                    disabled={isLoading}
                  />
                  <Label htmlFor="terms" className="text-sm">
                    আমি <Link href="/terms" className="text-blue-600 hover:underline">শর্তাবলী</Link> এবং <Link href="/privacy" className="text-blue-600 hover:underline">গোপনীয়তা নীতি</Link> মেনে নিচ্ছি
                  </Label>
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full" 
                  disabled={!formData.agreeToTerms || isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      অ্যাকাউন্ট তৈরি হচ্ছে...
                    </>
                  ) : (
                    'অ্যাকাউন্ট তৈরি করুন'
                  )}
                </Button>
              </form>
            </TabsContent>
            
            <TabsContent value="publisher">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="businessName">ব্যবসার নাম *</Label>
                  <Input
                    id="businessName"
                    value={formData.businessName}
                    onChange={(e) => setFormData({...formData, businessName: e.target.value})}
                    placeholder="আপনার ব্যবসার নাম"
                    required
                    disabled={isLoading}
                  />
                </div>
                
                <div>
                  <Label htmlFor="ownerName">মালিকের নাম *</Label>
                  <Input
                    id="ownerName"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="মালিকের পূর্ণ নাম"
                    required
                    disabled={isLoading}
                  />
                </div>
                
                <div>
                  <Label htmlFor="businessType">ব্যবসার ধরন *</Label>
                  <Select 
                    value={formData.businessType} 
                    onValueChange={(value) => setFormData({...formData, businessType: value})}
                    disabled={isLoading}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="ব্যবসার ধরন নির্বাচন করুন" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="individual">ব্যক্তিগত</SelectItem>
                      <SelectItem value="agency">এজেন্সি</SelectItem>
                      <SelectItem value="company">কোম্পানি</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="email">ইমেইল *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="business@email.com"
                    required
                    disabled={isLoading}
                  />
                </div>
                
                <div>
                  <Label htmlFor="phone">ফোন নম্বর *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    placeholder="০১৭xxxxxxxx"
                    required
                    disabled={isLoading}
                  />
                </div>
                
                <div>
                  <Label htmlFor="address">ঠিকানা *</Label>
                  <Input
                    id="address"
                    value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                    placeholder="সম্পূর্ণ ঠিকানা"
                    required
                    disabled={isLoading}
                  />
                </div>
                
                <div>
                  <Label htmlFor="password">পাসওয়ার্ড *</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                      placeholder="কমপক্ষে ৬ অক্ষর"
                      required
                      disabled={isLoading}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3"
                      onClick={() => setShowPassword(!showPassword)}
                      disabled={isLoading}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="publisherTerms" 
                    checked={formData.agreeToTerms}
                    onCheckedChange={(checked) => setFormData({...formData, agreeToTerms: checked as boolean})}
                    disabled={isLoading}
                  />
                  <Label htmlFor="publisherTerms" className="text-sm">
                    আমি পাবলিশার <Link href="/publisher-terms" className="text-blue-600 hover:underline">শর্তাবলী</Link> মেনে নিচ্ছি
                  </Label>
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full" 
                  disabled={!formData.agreeToTerms || isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      পাবলিশার অ্যাকাউন্ট তৈরি হচ্ছে...
                    </>
                  ) : (
                    'পাবলিশার অ্যাকাউন্ট তৈরি করুন'
                  )}
                </Button>
              </form>
            </TabsContent>
          </Tabs>
          
          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              ইতিমধ্যে অ্যাকাউন্ট আছে?{' '}
              <Link href="/login" className="text-blue-600 hover:underline font-medium">
                লগইন করুন
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
