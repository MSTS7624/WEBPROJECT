'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface LanguageStore {
  language: 'bn' | 'en'
  setLanguage: (lang: 'bn' | 'en') => void
}

export const useLanguage = create<LanguageStore>()(
  persist(
    (set) => ({
      language: 'bn',
      setLanguage: (lang) => set({ language: lang }),
    }),
    {
      name: 'language-storage',
    }
  )
)

const translations = {
  bn: {
    siteName: 'To Let',
    home: 'হোম',
    properties: 'প্রপার্টি',
    favorites: 'পছন্দের তালিকা',
    login: 'লগইন',
    register: 'রেজিস্ট্রেশন',
    dashboard: 'ড্যাশবোর্ড',
    newPost: 'নতুন পোস্ট',
    search: 'খুঁজুন',
    filter: 'ফিল্টার',
    location: 'অবস্থান',
    priceRange: 'দামের পরিসর',
    propertyType: 'প্রপার্টির ধরন',
    bedrooms: 'বেডরুম',
    bathrooms: 'বাথরুম',
    amenities: 'সুবিধাসমূহ',
    viewDetails: 'বিস্তারিত দেখুন',
    contactOwner: 'মালিকের সাথে যোগাযোগ',
    addToFavorites: 'পছন্দের তালিকায় যোগ করুন',
    removeFromFavorites: 'পছন্দের তালিকা থেকে সরান',
    month: 'মাস',
    sqft: 'বর্গফুট',
    available: 'উপলব্ধ',
    rented: 'ভাড়া হয়ে গেছে',
    bachelor: 'ব্যাচেলর',
    family: 'ফ্যামিলি',
    sublet: 'সাবলেট',
    hostel: 'হোস্টেল',
    office: 'অফিস',
    shop: 'দোকান',
    heroTitle: 'মেস বা বাসা খোঁজার ডিজিটাল সমাধান',
    heroSubtitle: 'শহরের যেকোনো প্রান্তে, বাসা বা মেস খুঁজুন সহজে',
  },
  en: {
    siteName: 'To Let',
    home: 'Home',
    heroTitle: 'A digital solution for finding mess or home',
heroSubtitle: 'Find homes or messes anywhere in the city – easily.',

    properties: 'Properties',
    favorites: 'Favorites',
    login: 'Login',
    register: 'Register',
    dashboard: 'Dashboard',
    newPost: 'New Post',
    search: 'Search',
    filter: 'Filter',
    location: 'Location',
    priceRange: 'Price Range',
    propertyType: 'Property Type',
    bedrooms: 'Bedrooms',
    bathrooms: 'Bathrooms',
    amenities: 'Amenities',
    viewDetails: 'View Details',
    contactOwner: 'Contact Owner',
    addToFavorites: 'Add to Favorites',
    removeFromFavorites: 'Remove from Favorites',
    month: 'month',
    sqft: 'sqft',
    available: 'Available',
    rented: 'Rented',
    bachelor: 'Bachelor',
    family: 'Family',
    sublet: 'Sublet',
    hostel: 'Hostel',
    office: 'Office',
    shop: 'Shop'
  }
}

export const useTranslation = () => {
  const { language } = useLanguage()
  
  const t = (key: keyof typeof translations.bn) => {
    return translations[language][key] || key
  }
  
  return { t, language }
}
