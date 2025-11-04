import Link from 'next/link'
import { Facebook, Twitter, Instagram } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-6">
      <div className="container mx-auto px-4 flex flex-col items-center justify-center text-center space-y-4">
        
        {/* Copyright and Built By */}
        <p className="text-gray-400 text-sm">
          © ২০২৫ <span className="font-semibold text-white">ToLet</span> | Built by 
          <span className="text-white font-medium"> LargeSoft Tech Company</span>
        </p>

        {/* Social Icons */}
        <div className="flex space-x-4">
          <Link href="https://facebook.com" target="_blank" rel="noopener noreferrer">
            <Facebook className="h-5 w-5 hover:text-blue-400" />
          </Link>
          <Link href="https://twitter.com" target="_blank" rel="noopener noreferrer">
            <Twitter className="h-5 w-5 hover:text-blue-400" />
          </Link>
          <Link href="https://instagram.com" target="_blank" rel="noopener noreferrer">
            <Instagram className="h-5 w-5 hover:text-pink-400" />
          </Link>
        </div>
      </div>
    </footer>
  )
}
