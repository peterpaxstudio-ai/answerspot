// Simple Demo Auth for MVP
// In production, replace with proper NextAuth or Supabase Auth

'use client'

import { useState, useEffect, createContext, useContext, ReactNode } from 'react'

interface User {
  email: string
  id: string
}

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<boolean>
  register: (email: string, password: string) => Promise<boolean>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function SimpleAuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for stored user
    const stored = localStorage.getItem('answerspot_user')
    if (stored) {
      try {
        setUser(JSON.parse(stored))
      } catch (e) {
        localStorage.removeItem('answerspot_user')
      }
    }
    setLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    // Demo mode: accept any password
    if (password === 'demo123' || password.length >= 6) {
      const newUser = {
        email,
        id: 'user_' + Date.now()
      }
      setUser(newUser)
      localStorage.setItem('answerspot_user', JSON.stringify(newUser))
      return true
    }
    return false
  }

  const register = async (email: string, password: string): Promise<boolean> => {
    return login(email, password) // Same as login for demo
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('answerspot_user')
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useSimpleAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useSimpleAuth must be used within SimpleAuthProvider')
  }
  return context
}