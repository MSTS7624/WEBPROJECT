'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface User {
  id: string
  name: string
  email: string
  phone: string
  avatar?: string
  joinedDate: string
}

interface AuthStore {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<{ success: boolean; message: string }>
  register: (userData: RegisterData) => Promise<{ success: boolean; message: string; user?: User }>
  logout: () => void
  updateProfile: (userData: Partial<User>) => void
}

interface RegisterData {
  name: string
  email: string
  phone: string
  password: string
}

// Mock user database (in real app, this would be API calls)
const mockUsers: (User & { password: string })[] = [
  {
    id: '1',
    name: 'মোহাম্মদ রহিম',
    email: 'rahim@example.com',
    phone: '01712345678',
    password: '123456',
    joinedDate: '২০২৪-০১-১৫'
  }
]

export const useAuth = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (email: string, password: string) => {
        set({ isLoading: true })
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        const user = mockUsers.find(u => u.email === email && u.password === password)
        
        if (user) {
          const { password: _, ...userWithoutPassword } = user
          set({ 
            user: userWithoutPassword, 
            isAuthenticated: true, 
            isLoading: false 
          })
          return { success: true, message: 'সফলভাবে লগইন হয়েছে!' }
        } else {
          set({ isLoading: false })
          return { success: false, message: 'ভুল ইমেইল বা পাসওয়ার্ড!' }
        }
      },

      register: async (userData: RegisterData) => {
        set({ isLoading: true })
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500))
        
        // Check if user already exists
        const existingUser = mockUsers.find(u => u.email === userData.email)
        if (existingUser) {
          set({ isLoading: false })
          return { success: false, message: 'এই ইমেইল দিয়ে ইতিমধ্যে অ্যাকাউন্ট আছে!' }
        }
        
        // Create new user
        const newUser: User = {
          id: Date.now().toString(),
          name: userData.name,
          email: userData.email,
          phone: userData.phone,
          joinedDate: new Date().toLocaleDateString('bn-BD')
        }
        
        // Add to mock database
        mockUsers.push({ ...newUser, password: userData.password })
        
        // Set authenticated user
        set({ 
          user: newUser, 
          isAuthenticated: true, 
          isLoading: false 
        })
        
        return { 
          success: true, 
          message: 'সফলভাবে রেজিস্ট্রেশন হয়েছে!', 
          user: newUser 
        }
      },

      logout: () => {
        set({ user: null, isAuthenticated: false })
      },

      updateProfile: (userData: Partial<User>) => {
        const currentUser = get().user
        if (currentUser) {
          const updatedUser = { ...currentUser, ...userData }
          set({ user: updatedUser })
        }
      }
    }),
    {
      name: 'auth-storage',
    }
  )
)
