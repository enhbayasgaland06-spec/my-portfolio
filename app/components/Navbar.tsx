"use client"
import { useTheme } from 'next-themes'
import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function Navbar() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  return (
    <nav className="fixed top-0 w-full z-50 
      bg-white/80 dark:bg-gray-900/80 
      backdrop-blur-md border-b 
      border-gray-200 dark:border-gray-700">
      <div className="max-w-6xl mx-auto px-6 py-4 
        flex justify-between items-center">
        
        {/* Logo */}
        <Link href="/" 
          className="text-xl font-bold 
            text-gray-900 dark:text-white">
          PortFolio
        </Link>

        {/* Navigation links */}
        <div className="flex items-center gap-6">
          <Link href="/" 
            className="text-gray-600 dark:text-gray-300 
              hover:text-blue-600 dark:hover:text-blue-400">
            Нүүр
          </Link>
          <Link href="/about"
            className="text-gray-600 dark:text-gray-300 
              hover:text-blue-600 dark:hover:text-blue-400">
            Миний тухай
          </Link>
          <Link href="/projects"
            className="text-gray-600 dark:text-gray-300 
              hover:text-blue-600 dark:hover:text-blue-400">
            Projects
          </Link>
          <Link href="/contact"
            className="text-gray-600 dark:text-gray-300 
              hover:text-blue-600 dark:hover:text-blue-400">
            Холбоо
          </Link>

          {/* Theme toggle */}
          {mounted && (
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-lg 
                bg-gray-100 dark:bg-gray-800
                text-gray-800 dark:text-gray-200
                hover:bg-gray-200 dark:hover:bg-gray-700"
            >
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
          )}
        </div>
      </div>
    </nav>
  )
}