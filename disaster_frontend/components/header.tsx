'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { AlertCircle } from 'lucide-react'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-secondary to-secondary/95 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group hover:opacity-90 transition-opacity">
            <div className="w-12 h-12 relative bg-white rounded-full p-1 flex items-center justify-center">
              <Image
                src="/tn-logo.png"
                alt="Tamil Nadu Government"
                width={44}
                height={44}
                className="object-contain"
                priority
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold">TNemer</h1>
                <AlertCircle className="w-5 h-5 text-primary" />
              </div>
              <p className="text-xs text-white/80">Tamil Nadu Emergency Response</p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-white/90 hover:text-white font-semibold transition-colors relative group"
            >
              Home
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link
              href="/report"
              className="text-white/90 hover:text-white font-semibold transition-colors flex items-center gap-2 relative group"
            >
              <AlertCircle className="w-4 h-4" />
              Report Disaster
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
            </Link>
            <Link
              href="/dashboard"
              className="text-white/90 hover:text-white font-semibold transition-colors relative group"
            >
              Dashboard
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
            </Link>
          </nav>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden w-10 h-10 flex items-center justify-center hover:bg-white/20 rounded-lg transition-colors"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden mt-4 space-y-2 pb-4 border-t border-white/20 pt-4">
            <Link
              href="/"
              className="block px-4 py-2 text-white hover:bg-white/10 rounded-lg transition-colors font-medium"
            >
              Home
            </Link>
            <Link
              href="/report"
              className="block px-4 py-2 text-white hover:bg-white/10 rounded-lg transition-colors font-medium"
            >
              Report Disaster
            </Link>
            <Link
              href="/dashboard"
              className="block px-4 py-2 text-white hover:bg-white/10 rounded-lg transition-colors font-medium"
            >
              Dashboard
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
