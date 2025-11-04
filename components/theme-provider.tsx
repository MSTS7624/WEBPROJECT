'use client'

import * as React from 'react'
import { useThemeStore } from '@/lib/theme'

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { theme } = useThemeStore()

  React.useEffect(() => {
    // Apply theme class to document element
    document.documentElement.className = theme
    // Add transition class for smooth theme changes
    document.body.classList.add('theme-transition')
    
    const timer = setTimeout(() => {
      document.body.classList.remove('theme-transition')
    }, 300)

    return () => clearTimeout(timer)
  }, [theme])

  return <>{children}</>
}
