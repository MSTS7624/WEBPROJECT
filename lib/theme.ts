'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type Theme = 'light' | 'dark' | 'blue' | 'green' | 'purple'

interface ThemeStore {
  theme: Theme
  setTheme: (theme: Theme) => void
  cycleTheme: () => void
}

const themes: Theme[] = ['light', 'dark', 'blue', 'green', 'purple']

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set, get) => ({
      theme: 'light',
      setTheme: (theme) => {
        set({ theme })
        // Apply theme to document
        document.documentElement.className = theme
      },
      cycleTheme: () => {
        const currentTheme = get().theme
        const currentIndex = themes.indexOf(currentTheme)
        const nextIndex = (currentIndex + 1) % themes.length
        const nextTheme = themes[nextIndex]
        get().setTheme(nextTheme)
      },
    }),
    {
      name: 'theme-storage',
      onRehydrateStorage: () => (state) => {
        if (state?.theme) {
          document.documentElement.className = state.theme
        }
      },
    }
  )
)

export const themeConfig = {
  light: {
    name: 'লাইট',
    icon: '☀️',
    description: 'উজ্জ্বল থিম'
  },
  dark: {
    name: 'ডার্ক',
    icon: '🌙',
    description: 'অন্ধকার থিম'
  },
  blue: {
    name: 'নীল',
    icon: '🌊',
    description: 'নীল থিম'
  },
  green: {
    name: 'সবুজ',
    icon: '🌿',
    description: 'সবুজ থিম'
  },
  purple: {
    name: 'বেগুনি',
    icon: '🔮',
    description: 'বেগুনি থিম'
  }
}
