'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Navigation from '@/components/Navigation'
import { useSimpleAuth } from '@/lib/auth'

export default function RegisterPage() {
  const router = useRouter()
  const { register } = useSimpleAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const success = await register(email, password)
      if (success) {
        router.push('/dashboard')
      } else {
        setError('Nie udało się utworzyć konta')
      }
    } catch (err) {
      setError('Wystąpił błąd. Spróbuj ponownie.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Navigation />
      
      <main className="flex-1 flex items-center justify-center py-20 px-4">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <div className="text-center mb-8">
              <h1 className="text-2xl font-bold text-[#1E3A5F]">Załóż konto</h1>
              <p className="text-gray-500 mt-2">Dołącz do beta testerów</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm">
                  {error}
                </div>
              )}

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00D4AA] focus:border-transparent outline-none transition"
                  placeholder="twoj@email.pl"
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                  Hasło
                </label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#00D4AA] focus:border-transparent outline-none transition"
                  placeholder="min. 6 znaków"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#1E3A5F] text-white py-3 px-6 rounded-lg font-semibold hover:bg-[#152a45] transition disabled:opacity-50"
              >
                {loading ? 'Tworzenie konta...' : 'Załóż konto'}
              </button>
            </form>

            <div className="mt-6 text-center text-sm text-gray-500">
              Masz już konto?{' '}
              <Link href="/login" className="text-[#00D4AA] hover:underline font-medium">
                Zaloguj się
              </Link>
            </div>

            <div className="mt-4 p-4 bg-gray-50 rounded-lg">
              <p className="text-xs text-gray-500 text-center">
                <strong>Demo:</strong> wpisz dowolny email i hasło <code className="bg-gray-200 px-1 rounded">demo123</code>
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}