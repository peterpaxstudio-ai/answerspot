'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSimpleAuth } from '@/lib/auth'

export default function Navigation() {
  const pathname = usePathname()
  const { user, logout } = useSimpleAuth()

  const isActive = (path: string) => pathname === path

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#1E3A5F] flex items-center justify-center">
              <span className="text-white font-bold text-sm">A</span>
            </div>
            <span className="font-bold text-xl text-[#1E3A5F]">Answerspot</span>
          </Link>

          {/* Nav Links */}
          <div className="flex items-center gap-4">
            {user ? (
              <>
                <Link
                  href="/dashboard"
                  className={`text-sm font-medium transition ${
                    isActive('/dashboard') ? 'text-[#1E3A5F]' : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Dashboard
                </Link>
                <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
                  <span className="text-sm text-gray-500">{user.email}</span>
                  <button
                    onClick={logout}
                    className="text-sm text-gray-500 hover:text-gray-700 transition"
                  >
                    Wyloguj
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className={`text-sm font-medium transition ${
                    isActive('/login') ? 'text-[#1E3A5F]' : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Zaloguj
                </Link>
                <Link
                  href="/register"
                  className="text-sm font-medium bg-[#1E3A5F] text-white px-4 py-2 rounded-lg hover:bg-[#152a45] transition"
                >
                  Załóż konto
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}