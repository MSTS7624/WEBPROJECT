'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { CheckCircle, AlertCircle, Loader2, Send } from 'lucide-react'

interface ContactFormProps {
  propertyId: string
}

export function ContactForm({ propertyId }: ContactFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setAlert(null)

    // Validation
    if (!formData.name.trim() || !formData.phone.trim() || !formData.message.trim()) {
      setAlert({ type: 'error', message: 'সব ঘর পূরণ করা আবশ্যক!' })
      setIsLoading(false)
      return
    }

    try {
      const response = await fetch("https://msts.live/tolet/sendmail.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          propertyId,
          name: formData.name.trim(),
          phone: formData.phone.trim(),
          email: formData.email.trim(),
          message: formData.message.trim()
        }),
      })

      if (!response.ok) throw new Error(`Server Error: ${response.status}`)

      const result = await response.json()

      if (result.success) {
        setAlert({
          type: 'success',
          message: result.message || '✅ বার্তা সফলভাবে পাঠানো হয়েছে!'
        })
        setFormData({ name: '', phone: '', email: '', message: '' })
      } else {
        setAlert({
          type: 'error',
          message: result.message || '❌ কিছু ভুল হয়েছে! আবার চেষ্টা করুন।'
        })
      }
    } catch (error: any) {
      setAlert({
        type: 'error',
        message: `❌ কিছু ভুল হয়েছে! ${error.message || ''}`
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="shadow-md border rounded-2xl">
      <CardHeader>
        <CardTitle className="flex items-center text-lg font-semibold">
          <Send className="h-5 w-5 mr-2 text-blue-600" />
          যোগাযোগ করুন
        </CardTitle>
        <CardDescription className="text-gray-500">
          এই প্রপার্টি সম্পর্কে জানতে মালিকের সাথে যোগাযোগ করুন
        </CardDescription>
      </CardHeader>

      <CardContent>
        {alert && (
          <Alert
            className={`mb-4 transition-all duration-300 ${
              alert.type === 'success'
                ? 'border-green-200 bg-green-50 text-green-700'
                : 'border-red-200 bg-red-50 text-red-700'
            }`}
          >
            {alert.type === 'success' ? (
              <CheckCircle className="h-4 w-4 text-green-600" />
            ) : (
              <AlertCircle className="h-4 w-4 text-red-600" />
            )}
            <AlertDescription>{alert.message}</AlertDescription>
          </Alert>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name">আপনার নাম *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="আপনার পূর্ণ নাম"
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
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="০১৭xxxxxxxx"
              required
              disabled={isLoading}
            />
          </div>

          <div>
            <Label htmlFor="email">ইমেইল</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="your@email.com"
              disabled={isLoading}
            />
          </div>

          <div>
            <Label htmlFor="message">বার্তা *</Label>
            <Textarea
              id="message"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="আপনার প্রশ্ন বা মন্তব্য লিখুন..."
              rows={4}
              required
              disabled={isLoading}
            />
          </div>

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                পাঠানো হচ্ছে...
              </>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" />
                বার্তা পাঠান
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}