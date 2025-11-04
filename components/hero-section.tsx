'use client'

import { Button } from '@/components/ui/button'
import { useTranslation } from '@/lib/language'

export function HeroSection() {
  const { t } = useTranslation()

  return (
    <section className="relative bg-gradient-to-r from-[#eef3fd] to-[#f9fcff] dark:from-gray-900 dark:to-gray-950 min-h-[75vh] px-6 md:px-16 lg:px-32 py-16 flex flex-col-reverse md:flex-row items-center justify-between transition-colors duration-300">
      {/* Left Content */}
      <div className="w-full md:w-1/2 text-center md:text-left">
        <div className="flex flex-col items-start justify-center space-y-6">
          <p className="text-4xl uppercase tracking-widest text-gray-500 dark:text-gray-400">
            Welcome to ToLet
          </p>

          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white leading-snug">
            {t('heroTitle') || 'Find the Perfect Apartment or Mess for Rent'}
          </h1>

          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-md leading-relaxed mt:2">
            {t('heroSubtitle') || 'Smart, trusted, and easy-to-use rental service for your next dream home.'}
          </p>
        </div>


        {/* Category Buttons */}
        <div className="flex flex-wrap gap-3 mb-6">
          <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-blue-700 dark:text-white dark:border-gray-600">
            {t('bachelor')}
          </Button>

          <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-blue-700 dark:text-white dark:border-gray-600">
            {t('family')}
          </Button>

          <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-blue-700 dark:text-white dark:border-gray-600">
            {t('sublet')}
          </Button>
          <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-blue-700 dark:text-white dark:border-gray-600">
            {t('office')}
          </Button>
          <Button variant="outline" className="border-gray-300 text-gray-700 hover:bg-blue-700 dark:text-white dark:border-gray-600">
            {t('shop')}
          </Button>
        </div>
      </div>

      {/* Right Illustration */}
      <div className="relative w-full md:w-1/2 flex justify-center mb-12 md:mb-0">
        <img
          src="/home.png"
          alt="Apartment Illustration"
          className="max-w-[650px] w-full drop-shadow-xl dark:drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]"
        />

        {/* User Badge Overlay 
        
                <div className="absolute top-6 left-6 flex items-center space-x-2 bg-white dark:bg-gray-800 dark:border dark:border-gray-600 rounded-full shadow px-4 py-2">
          <div className="flex -space-x-2">
            <img src="/user1.png" className="w-6 h-6 rounded-full border dark:border-gray-700" />
            <img src="/user2.png" className="w-6 h-6 rounded-full border dark:border-gray-700" />
            <img src="/user3.png" className="w-6 h-6 rounded-full border dark:border-gray-700" />
          </div>
          <span className="text-sm font-medium text-gray-700 dark:text-gray-200">+100K Users</span>
        </div>
        */}

      </div>
    </section>
  )
}
