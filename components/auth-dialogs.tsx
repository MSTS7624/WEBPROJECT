'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Checkbox } from '@/components/ui/checkbox'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Eye, EyeOff, CheckCircle, AlertCircle, Loader2, Mail, Lock } from 'lucide-react'
import { useAuth } from '@/lib/auth'

interface AuthDialogsProps {
  loginOpen: boolean
  registerOpen: boolean
  onLoginOpenChange: (open: boolean) => void
  onRegisterOpenChange: (open: boolean) => void
  onSwitchToRegister: () => void
  onSwitchToLogin: () => void
}

export function AuthDialogs({
  loginOpen,
  registerOpen,
  onLoginOpenChange,
  onRegisterOpenChange,
  onSwitchToRegister,
  onSwitchToLogin
}: AuthDialogsProps) {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null)
  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
    rememberMe: false
  })
  const [registerData, setRegisterData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false,
  })

  const { login, register, isLoading } = useAuth()
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setAlert(null)

    try {
      const result = await login(loginData.email, loginData.password)
      
      if (result.success) {
        setAlert({ type: 'success', message: result.message })
        setTimeout(() => {
          onLoginOpenChange(false)
          router.push('/dashboard')
        }, 1000)
      } else {
        setAlert({ type: 'error', message: result.message })
      }
    } catch (error) {
      setAlert({ type: 'error', message: 'কিছু ভুল হয়েছে! আবার চেষ্টা করুন।' })
    }
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setAlert(null)

    // Validation
    if (registerData.password !== registerData.confirmPassword) {
      setAlert({ type: 'error', message: 'পাসওয়ার্ড মিলছে না!' })
      return
    }

    if (registerData.password.length < 6) {
      setAlert({ type: 'error', message: 'পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে!' })
      return
    }

    if (!registerData.agreeToTerms) {
      setAlert({ type: 'error', message: 'শর্তাবলী মেনে নিতে হবে!' })
      return
    }

    try {
      const result = await register(registerData)
      
      if (result.success) {
        setAlert({ type: 'success', message: result.message })
        setTimeout(() => {
          onRegisterOpenChange(false)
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
    <>
      {/* Login Dialog */}
      <Dialog open={loginOpen} onOpenChange={onLoginOpenChange}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-center">স্বাগতম</DialogTitle>
            <DialogDescription className="text-center">
              আপনার অ্যাকাউন্টে লগইন করুন
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            {alert && (
              <Alert className={`${alert.type === 'success' ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}`}>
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

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <Label htmlFor="login-email">ইমেইল</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    id="login-email"
                    type="email"
                    value={loginData.email}
                    onChange={(e) => setLoginData({...loginData, email: e.target.value})}
                    placeholder="your@email.com"
                    className="pl-10"
                    required
                    disabled={isLoading}
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="login-password">পাসওয়ার্ড</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    value={loginData.password}
                    onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                    placeholder="আপনার পাসওয়ার্ড"
                    className="pl-10 pr-10"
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
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="remember"
                    checked={loginData.rememberMe}
                    onCheckedChange={(checked) => setLoginData({...loginData, rememberMe: checked as boolean})}
                    disabled={isLoading}
                  />
                  <Label htmlFor="remember" className="text-sm">
                    আমাকে মনে রাখুন
                  </Label>
                </div>
                
                <Button variant="link" className="text-sm p-0 h-auto">
                  পাসওয়ার্ড ভুলে গেছেন?
                </Button>
              </div>
              
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    লগইন হচ্ছে...
                  </>
                ) : (
                  'লগইন করুন'
                )}
              </Button>
            </form>
            
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">অথবা</span>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline" className="w-full" disabled={isLoading}>
                Google
              </Button>
              <Button variant="outline" className="w-full" disabled={isLoading}>
                Facebook
              </Button>
            </div>
            
            <div className="text-center">
              <p className="text-sm text-muted-foreground">
                নতুন ব্যবহারকারী?{' '}
                <Button 
                  variant="link" 
                  className="p-0 h-auto font-medium text-blue-600 hover:underline"
                  onClick={onSwitchToRegister}
                  disabled={isLoading}
                >
                  অ্যাকাউন্ট তৈরি করুন
                </Button>
              </p>
            </div>

            {/* Demo Credentials */}
            <div className="p-3 bg-muted/50 rounded-lg">
              <p className="text-xs text-muted-foreground text-center mb-2">ডেমো অ্যাকাউন্ট:</p>
              <p className="text-xs text-center">
                <strong>ইমেইল:</strong> rahim@example.com<br />
                <strong>পাসওয়ার্ড:</strong> 123456
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Register Dialog */}
      <Dialog open={registerOpen} onOpenChange={onRegisterOpenChange}>
        <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-center">অ্যাকাউন্ট তৈরি করুন</DialogTitle>
            <DialogDescription className="text-center">
              আপনার তথ্য দিয়ে নতুন অ্যাকাউন্ট তৈরি করুন
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            {alert && (
              <Alert className={`${alert.type === 'success' ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}`}>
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

            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <Label htmlFor="name">পূর্ণ নাম *</Label>
                <Input
                  id="name"
                  value={registerData.name}
                  onChange={(e) => setRegisterData({...registerData, name: e.target.value})}
                  placeholder="আপনার পূর্ণ নাম লিখুন"
                  required
                  disabled={isLoading}
                />
              </div>
              
              <div>
                <Label htmlFor="register-email">ইমেইল *</Label>
                <Input
                  id="register-email"
                  type="email"
                  value={registerData.email}
                  onChange={(e) => setRegisterData({...registerData, email: e.target.value})}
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
                  value={registerData.phone}
                  onChange={(e) => setRegisterData({...registerData, phone: e.target.value})}
                  placeholder="০১৭xxxxxxxx"
                  required
                  disabled={isLoading}
                />
              </div>
              
              <div>
                <Label htmlFor="register-password">পাসওয়ার্ড *</Label>
                <div className="relative">
                  <Input
                    id="register-password"
                    type={showPassword ? "text" : "password"}
                    value={registerData.password}
                    onChange={(e) => setRegisterData({...registerData, password: e.target.value})}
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
                    value={registerData.confirmPassword}
                    onChange={(e) => setRegisterData({...registerData, confirmPassword: e.target.value})}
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
                  checked={registerData.agreeToTerms}
                  onCheckedChange={(checked) => setRegisterData({...registerData, agreeToTerms: checked as boolean})}
                  disabled={isLoading}
                />
                <Label htmlFor="terms" className="text-sm">
                  আমি শর্তাবলী এবং গোপনীয়তা নীতি মেনে নিচ্ছি
                </Label>
              </div>
              
              <Button 
                type="submit" 
                className="w-full" 
                disabled={!registerData.agreeToTerms || isLoading}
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
            
            <div className="text-center">
              <p className="text-sm text-muted-foreground">
                ইতিমধ্যে অ্যাকাউন্ট আছে?{' '}
                <Button 
                  variant="link" 
                  className="p-0 h-auto font-medium text-blue-600 hover:underline"
                  onClick={onSwitchToLogin}
                  disabled={isLoading}
                >
                  লগইন করুন
                </Button>
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
