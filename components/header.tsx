'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from '@/components/ui/dropdown-menu'
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { Menu, User, Heart, Globe, Plus, Settings, LogOut, HelpCircle, Palette } from 'lucide-react'
import { useTranslation, useLanguage } from '@/lib/language'
import { useFavorites } from '@/lib/favorites'
import { useThemeStore, themeConfig } from '@/lib/theme'
import { useAuth } from '@/lib/auth'
import { FavoritesSidebar } from '@/components/favorites-sidebar'
import { AuthDialogs } from '@/components/auth-dialogs'
import { PostPropertyDialog } from '@/components/post-property-dialog'
import { useRouter } from 'next/navigation'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [showFavoritesSidebar, setShowFavoritesSidebar] = useState(false)
  const [showMobileDialog, setShowMobileDialog] = useState(false)
  const [showLoginDialog, setShowLoginDialog] = useState(false)
  const [showRegisterDialog, setShowRegisterDialog] = useState(false)
  const [showPostDialog, setShowPostDialog] = useState(false)
  const [isThemeChanging, setIsThemeChanging] = useState(false)
  const { t } = useTranslation()
  const { language, setLanguage } = useLanguage()
  const { favorites } = useFavorites()
  const { theme, cycleTheme } = useThemeStore()
  const { user, isAuthenticated, logout } = useAuth()
  const router = useRouter()

  const handleFavoritesClick = () => {
    setShowFavoritesSidebar(true)
  }

  const toggleLanguage = () => {
    setLanguage(language === 'bn' ? 'en' : 'bn')
  }

  const handleThemeChange = () => {
    setIsThemeChanging(true)
    cycleTheme()
    
    // Add pulse animation
    setTimeout(() => {
      setIsThemeChanging(false)
    }, 600)
  }

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  const handleMobileMenuClick = () => {
    setShowMobileDialog(true)
    setIsMenuOpen(false)
  }

  const handlePostClick = () => {
    if (isAuthenticated) {
      setShowPostDialog(true)
    } else {
      setShowLoginDialog(true)
    }
  }

  const switchToRegister = () => {
    setShowLoginDialog(false)
    setShowRegisterDialog(true)
  }

  const switchToLogin = () => {
    setShowRegisterDialog(false)
    setShowLoginDialog(true)
  }

  const currentThemeConfig = themeConfig[theme]

  return (
    <TooltipProvider>
      <header className="bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm border-b sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="text-2xl font-bold text-primary hover:scale-105 transition-transform">
              {t('siteName')}
            </Link>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-4">
              {/* New Post Button - Only show when authenticated */}
              {isAuthenticated && (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button 
                      variant="default" 
                      size="sm"
                      className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105"
                      onClick={handlePostClick}
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      {t('newPost')}
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>নতুন প্রপার্টি পোস্ট করুন</p>
                  </TooltipContent>
                </Tooltip>
              )}



              {/* Favorites Icon */}
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button 
                    variant="ghost" 
                    size="icon"
                    className="relative hover:bg-red-50 hover:text-red-600 transition-all duration-300 hover:scale-110"
                    onClick={handleFavoritesClick}
                  >
                    <Heart className="h-5 w-5" />
                    {favorites.length > 0 && (
                      <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs bg-red-500 hover:bg-red-600 animate-pulse">
                        {favorites.length}
                      </Badge>
                    )}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>পছন্দের তালিকা ({favorites.length})</p>
                </TooltipContent>
              </Tooltip>
              
              {/* Language Toggle Button */}
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={toggleLanguage}
                    className="hover:bg-blue-50 hover:text-blue-600 transition-all duration-300 hover:scale-110"
                  >
                    <Globe className="h-4 w-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{language === 'bn' ? 'Switch to English' : 'বাংলায় পরিবর্তন'}</p>
                </TooltipContent>
              </Tooltip>
              
              {/* Multi-Theme Toggle Button */}
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleThemeChange}
                    className={`hover:bg-primary/10 hover:text-primary transition-all duration-300 hover:scale-110 ${
                      isThemeChanging ? 'theme-pulse' : ''
                    }`}
                  >
                    <div className="flex items-center justify-center">
                      <span className="text-lg">{currentThemeConfig.icon}</span>
                    </div>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{currentThemeConfig.name} থিম - ক্লিক করে পরিবর্তন করুন</p>
                </TooltipContent>
              </Tooltip>
              
              {/* User Menu */}
              {isAuthenticated ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={user?.avatar || "/placeholder.svg"} alt={user?.name} />
                        <AvatarFallback className="bg-primary text-primary-foreground">
                          {user?.name?.charAt(0) || 'U'}
                        </AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" align="end" forceMount>
                    <div className="flex items-center justify-start gap-2 p-2">
                      <div className="flex flex-col space-y-1 leading-none">
                        <p className="font-medium">{user?.name}</p>
                        <p className="w-[200px] truncate text-sm text-muted-foreground">
                          {user?.email}
                        </p>
                      </div>
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handlePostClick}>
                      <Plus className="mr-2 h-4 w-4" />
                      <span>{t('newPost')}</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/dashboard">
                        <Settings className="mr-2 h-4 w-4" />
                        <span>{t('dashboard')}</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout}>
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>লগআউট</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <div className="flex items-center gap-2">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => setShowLoginDialog(true)}
                    className="hover:bg-blue-50 hover:text-blue-600"
                  >
                    {t('login')}
                  </Button>
                  <Button 
                    variant="default" 
                    size="sm"
                    onClick={() => setShowRegisterDialog(true)}
                    className="bg-primary hover:bg-primary/90"
                  >
                    {t('register')}
                  </Button>
                </div>
              )}
            </nav>
            
            {/* Mobile Icons */}
            <div className="flex items-center gap-2 md:hidden">
              {/* Mobile New Post Button - Only show when authenticated */}
              {isAuthenticated && (
                <Button 
                  variant="default" 
                  size="icon"
                  className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all duration-300 hover:scale-110"
                  onClick={handlePostClick}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              )}

              {/* Mobile Favorites Icon */}
              <Button 
                variant="ghost" 
                size="icon"
                className="relative hover:bg-red-50 hover:text-red-600 transition-all duration-300 hover:scale-110"
                onClick={handleFavoritesClick}
              >
                <Heart className="h-5 w-5" />
                {favorites.length > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-4 w-4 rounded-full p-0 flex items-center justify-center text-xs bg-red-500 hover:bg-red-600 animate-pulse">
                    {favorites.length}
                  </Badge>
                )}
              </Button>

              {/* Mobile Language Toggle */}
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleLanguage}
                className="hover:bg-blue-50 hover:text-blue-600 transition-all duration-300 hover:scale-110"
              >
                <div className="text-xs font-bold">
                  {language === 'bn' ? 'EN' : 'বাং'}
                </div>
              </Button>

              {/* Mobile Theme Toggle */}
              <Button
                variant="ghost"
                size="icon"
                onClick={handleThemeChange}
                className={`hover:bg-primary/10 hover:text-primary transition-all duration-300 hover:scale-110 ${
                  isThemeChanging ? 'theme-pulse' : ''
                }`}
              >
                <span className="text-lg">{currentThemeConfig.icon}</span>
              </Button>
              
              {/* 3-Dot Menu Button */}
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={handleMobileMenuClick}
                className="hover:bg-gray-100 transition-all duration-300 hover:scale-110"
              >
                <Menu className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Dialog Menu */}
      <Dialog open={showMobileDialog} onOpenChange={setShowMobileDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <div className="p-2 bg-primary/10 rounded-full">
                <Menu className="h-4 w-4 text-primary" />
              </div>
              মেনু
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-2 py-4">
            {isAuthenticated ? (
              <>
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg mb-4">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={user?.avatar || "/placeholder.svg"} alt={user?.name} />
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {user?.name?.charAt(0) || 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{user?.name}</p>
                    <p className="text-sm text-muted-foreground">{user?.email}</p>
                  </div>
                </div>

                <Button 
                  variant="ghost" 
                  className="w-full justify-start h-12 text-left" 
                  onClick={() => {
                    handlePostClick()
                    setShowMobileDialog(false)
                  }}
                >
                  <Plus className="h-5 w-5 mr-3 text-green-600" />
                  <div>
                    <div className="font-medium">{t('newPost')}</div>
                    <div className="text-xs text-muted-foreground">নতুন প্রপার্টি পোস্ট করুন</div>
                  </div>
                </Button>
                
                <Button 
                  variant="ghost" 
                  className="w-full justify-start h-12 text-left" 
                  asChild
                  onClick={() => setShowMobileDialog(false)}
                >
                  <Link href="/dashboard">
                    <Settings className="h-5 w-5 mr-3 text-purple-600" />
                    <div>
                      <div className="font-medium">{t('dashboard')}</div>
                      <div className="text-xs text-muted-foreground">আপনার ড্যাশবোর্ড দেখুন</div>
                    </div>
                  </Link>
                </Button>

                <Button 
                  variant="ghost" 
                  className="w-full justify-start h-12 text-left" 
                  asChild
                  onClick={() => setShowMobileDialog(false)}
                >
                  <Link href="/dashboard">
                    <User className="h-5 w-5 mr-3 text-blue-600" />
                    <div>
                      <div className="font-medium">অ্যাকাউন্ট</div>
                      <div className="text-xs text-muted-foreground">আপনার অ্যাকাউন্ট ও পোস্ট দেখুন</div>
                    </div>
                  </Link>
                </Button>

                <Button
                  variant="ghost"
                  className="w-full justify-start h-12 text-left"
                  onClick={() => {
                    handleLogout()
                    setShowMobileDialog(false)
                  }}
                >
                  <LogOut className="h-5 w-5 mr-3 text-red-600" />
                  <div>
                    <div className="font-medium">লগআউট</div>
                    <div className="text-xs text-muted-foreground">অ্যাকাউন্ট থেকে বের হন</div>
                  </div>
                </Button>
              </>
            ) : (
              <>
                <Button 
                  variant="ghost" 
                  className="w-full justify-start h-12 text-left" 
                  onClick={() => {
                    setShowLoginDialog(true)
                    setShowMobileDialog(false)
                  }}
                >
                  <User className="h-5 w-5 mr-3 text-blue-600" />
                  <div>
                    <div className="font-medium">{t('login')}</div>
                    <div className="text-xs text-muted-foreground">আপনার অ্যাকাউন্টে প্রবেশ করুন</div>
                  </div>
                </Button>
                
                <Button 
                  variant="ghost" 
                  className="w-full justify-start h-12 text-left" 
                  onClick={() => {
                    setShowRegisterDialog(true)
                    setShowMobileDialog(false)
                  }}
                >
                  <Plus className="h-5 w-5 mr-3 text-green-600" />
                  <div>
                    <div className="font-medium">{t('register')}</div>
                    <div className="text-xs text-muted-foreground">নতুন অ্যাকাউন্ট তৈরি করুন</div>
                  </div>
                </Button>
              </>
            )}

            <div className="border-t pt-2 mt-4">
              <Button
                variant="ghost"
                className="w-full justify-start h-12 text-left"
                onClick={() => {
                  handleThemeChange()
                  setShowMobileDialog(false)
                }}
              >
                <div className="h-5 w-5 mr-3 flex items-center justify-center">
                  <span className="text-lg">{currentThemeConfig.icon}</span>
                </div>
                <div>
                  <div className="font-medium">থিম: {currentThemeConfig.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {currentThemeConfig.description} - ক্লিক করে পরিবর্তন করুন
                  </div>
                </div>
              </Button>

              <Button 
                variant="ghost" 
                className="w-full justify-start h-12 text-left" 
                asChild
                onClick={() => setShowMobileDialog(false)}
              >
                <Link href="/help">
                  <HelpCircle className="h-5 w-5 mr-3 text-orange-600" />
                  <div>
                    <div className="font-medium">সাহায্য</div>
                    <div className="text-xs text-muted-foreground">সাহায্য ও সাপোর্ট পান</div>
                  </div>
                </Link>
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Auth Dialogs */}
      <AuthDialogs
        loginOpen={showLoginDialog}
        registerOpen={showRegisterDialog}
        onLoginOpenChange={setShowLoginDialog}
        onRegisterOpenChange={setShowRegisterDialog}
        onSwitchToRegister={switchToRegister}
        onSwitchToLogin={switchToLogin}
      />

      {/* Post Property Dialog */}
      <PostPropertyDialog
        open={showPostDialog}
        onOpenChange={setShowPostDialog}
      />

      {/* Favorites Sidebar */}
      <FavoritesSidebar 
        open={showFavoritesSidebar} 
        onOpenChange={setShowFavoritesSidebar} 
      />
    </TooltipProvider>
  )
}
