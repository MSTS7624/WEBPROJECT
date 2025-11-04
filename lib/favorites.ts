'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface FavoritesStore {
  favorites: string[]
  addToFavorites: (id: string) => void
  removeFromFavorites: (id: string) => void
  isFavorite: (id: string) => boolean
}

export const useFavorites = create<FavoritesStore>()(
  persist(
    (set, get) => ({
      favorites: [],
      addToFavorites: (id) => 
        set((state) => ({ 
          favorites: [...state.favorites, id] 
        })),
      removeFromFavorites: (id) => 
        set((state) => ({ 
          favorites: state.favorites.filter(fav => fav !== id) 
        })),
      isFavorite: (id) => get().favorites.includes(id),
    }),
    {
      name: 'favorites-storage',
    }
  )
)
