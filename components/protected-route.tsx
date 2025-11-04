'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/auth'
import { Loader2 } from 'lucide-react'

interface ProtectedRouteProps {
  children: React.ReactNode
  redirectTo?: string
  showLoginDialog?: () => void
}

export function ProtectedRoute({ 
  children, 
  redirectTo = '/',
  showLoginDialog 
}: ProtectedRouteProps) {
  const { isAuthenticated, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      if (showLoginDialog) {
        showLoginDialog()
      } else {
        router.push(redirectTo)
      }
    }
  }, [isAuthenticated, isLoading, router, redirectTo, showLoginDialog])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">লোড হচ্ছে...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="mb-6">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Loader2 className="h-8 w-8 text-primary animate-spin" />
            </div>
            <h2 className="text-xl font-semibold mb-2">অ্যাক্সেস প্রয়োজন</h2>
            <p className="text-muted-foreground">
              এই পেজ দেখতে আপনাকে লগইন করতে হবে
            </p>
          </div>
        </div>
      </div>
    )
  }

  return <>{children}</>
}
