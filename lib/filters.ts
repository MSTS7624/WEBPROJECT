'use client'

import { create } from 'zustand'

export interface FilterState {
  division: string
  district: string
  thana: string
  propertyTypes: string[]
  priceRange: [number, number]
  bedrooms: string
  bathrooms: string
  amenities: string[]
  isFilterOpen: boolean
}

interface FilterStore extends FilterState {
  setDivision: (division: string) => void
  setDistrict: (district: string) => void
  setThana: (thana: string) => void
  setPropertyTypes: (types: string[]) => void
  setPriceRange: (range: [number, number]) => void
  setBedrooms: (bedrooms: string) => void
  setBathrooms: (bathrooms: string) => void
  setAmenities: (amenities: string[]) => void
  setFilterOpen: (open: boolean) => void
  clearFilters: () => void
}

const initialState: FilterState = {
  division: '',
  district: '',
  thana: '',
  propertyTypes: [],
  priceRange: [1000, 50000],
  bedrooms: '',
  bathrooms: '',
  amenities: [],
  isFilterOpen: false,
}

export const useFilters = create<FilterStore>((set) => ({
  ...initialState,
  setDivision: (division) => set({ division, district: '', thana: '' }),
  setDistrict: (district) => set({ district, thana: '' }),
  setThana: (thana) => set({ thana }),
  setPropertyTypes: (propertyTypes) => set({ propertyTypes }),
  setPriceRange: (priceRange) => set({ priceRange }),
  setBedrooms: (bedrooms) => set({ bedrooms }),
  setBathrooms: (bathrooms) => set({ bathrooms }),
  setAmenities: (amenities) => set({ amenities }),
  setFilterOpen: (isFilterOpen) => set({ isFilterOpen }),
  clearFilters: () => set(initialState),
}))

// Location data
// TypeScript টাইপ ডিক্লেয়ারেশন
export interface LocationDataType {
  [division: string]: {
    [district: string]: string[]
  }
}

export const locationData: LocationDataType = {
  'ঢাকা': {
    'ঢাকা': ['ধানমন্ডি', 'গুলশান', 'বনানী', 'উত্তরা', 'মিরপুর', 'মোহাম্মদপুর', 'বাড্ডা', 'রামপুরা'],
    'গাজীপুর': ['গাজীপুর সদর', 'কালিয়াকৈর', 'কাপাসিয়া', 'শ্রীপুর', 'টঙ্গী'],
    'নারায়ণগঞ্জ': ['নারায়ণগঞ্জ সদর', 'বন্দর', 'আড়াইহাজার', 'সোনারগাঁ', 'রূপগঞ্জ'],
    'মানিকগঞ্জ': ['মানিকগঞ্জ সদর', 'ঘিওর', 'শিবালয়', 'সাটুরিয়া', 'দৌলতপুর']
  },
  'চট্টগ্রাম': {
    'চট্টগ্রাম': ['নাসিরাবাদ', 'আগ্রাবাদ', 'হালিশহর', 'চকবাজার', 'পাহাড়তলী', 'বায়েজিদ'],
    'কক্সবাজার': ['কক্সবাজার সদর', 'চকরিয়া', 'রামু', 'উখিয়া', 'টেকনাফ'],
    'রাঙ্গামাটি': ['রাঙ্গামাটি সদর', 'কাপ্তাই', 'নানিয়ারচর', 'বাঘাইছড়ি', 'বরকল'],
    'বান্দরবান': ['বান্দরবান সদর', 'থানচি', 'রোয়াংছড়ি', 'রুমা', 'লামা']
  },
  'রাজশাহী': {
    'রাজশাহী': ['শাহমখদুম', 'বোয়ালিয়া', 'রাজপাড়া', 'উপশহর', 'মতিহার'],
    'নাটোর': ['নাটোর সদর', 'সিংড়া', 'বড়াইগ্রাম', 'গুরুদাসপুর', 'লালপুর'],
    'পাবনা': ['পাবনা সদর', 'ঈশ্বরদী', 'চাটমোহর', 'ভাঙ্গুড়া', 'ফরিদপুর'],
    'সিরাজগঞ্জ': ['সিরাজগঞ্জ সদর', 'শাহজাদপুর', 'কামারখন্দ', 'বেলকুচি', 'চৌহালি']
  },
  'খুলনা': {
    'খুলনা': ['খালিশপুর', 'সোনাডাঙ্গা', 'দৌলতপুর', 'রূপসা', 'বটিয়াঘাটা'],
    'যশোর': ['যশোর সদর', 'চৌগাছা', 'ঝিকরগাছা', 'কেশবপুর', 'বাঘারপাড়া'],
    'সাতক্ষীরা': ['সাতক্ষীরা সদর', 'কলারোয়া', 'তালা', 'দেবহাটা', 'কালিগঞ্জ'],
    'বাগেরহাট': ['বাগেরহাট সদর', 'মোল্লাহাট', 'শরণখোলা', 'রামপাল', 'মোংলা']
  }
}

