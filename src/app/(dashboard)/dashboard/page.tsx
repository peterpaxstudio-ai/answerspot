'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Navigation from '@/components/Navigation'
import SearchForm from '@/components/SearchForm'
import ResultCard from '@/components/ResultCard'
import { useSimpleAuth } from '@/lib/auth'

interface SearchResult {
  id: string
  company_name: string
  city: string
  category: string
  is_visible: boolean
  position: number | null
  competitors: string[]
  recommendations: string[]
  created_at: string
}

export default function DashboardPage() {
  const router = useRouter()
  const { user, loading: authLoading } = useSimpleAuth()
  const [isLoading, setIsLoading] = useState(false)
  const [currentResult, setCurrentResult] = useState<SearchResult | null>(null)
  const [history, setHistory] = useState<SearchResult[]>([])
  const [error, setError] = useState('')

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login')
    } else if (user) {
      fetchHistory()
    }
  }, [user, authLoading, router])

  const fetchHistory = () => {
    // Load from localStorage for demo
    const stored = localStorage.getItem('answerspot_history')
    if (stored) {
      try {
        setHistory(JSON.parse(stored))
      } catch (e) {
        console.error('Failed to parse history:', e)
      }
    }
  }

  const saveHistory = (result: SearchResult) => {
    const newHistory = [result, ...history].slice(0, 20)
    setHistory(newHistory)
    localStorage.setItem('answerspot_history', JSON.stringify(newHistory))
  }

  const handleSearch = async (data: { companyName: string; city: string; category: string }) => {
    setIsLoading(true)
    setError('')
    setCurrentResult(null)

    try {
      // Call the API
      const res = await fetch('/api/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      const response = await res.json()

      if (!res.ok) {
        throw new Error(response.error || 'Wystąpił błąd')
      }

      if (response.result) {
        setCurrentResult(response.result)
        saveHistory(response.result)
      }
    } catch (err: any) {
      setError(err.message || 'Wystąpił błąd. Spróbuj ponownie.')
    } finally {
      setIsLoading(false)
    }
  }

  if (authLoading) {
    return (
      <>
        <Navigation />
        <div className="flex-1 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#00D4AA] border-t-transparent"></div>
        </div>
      </>
    )
  }

  if (!user) {
    return null
  }

  return (
    <>
      <Navigation />
      
      <main className="flex-1 py-12 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10">
            <h1 className="text-3xl font-bold text-[#1E3A5F] mb-2">
              Dashboard
            </h1>
            <p className="text-gray-600">
              Sprawdź widoczność swojej firmy w AI
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 text-red-600 px-6 py-4 rounded-xl mb-8 flex items-center gap-3">
              <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {error}
            </div>
          )}

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Column - Search Form */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-lg font-semibold text-[#1E3A5F] mb-6">
                Nowe sprawdzenie
              </h2>
              <SearchForm onSearch={handleSearch} isLoading={isLoading} />
            </div>

            {/* Right Column - Current Result or History */}
            <div className="space-y-6">
              {currentResult ? (
                <ResultCard result={currentResult} />
              ) : history.length > 0 ? (
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                  <h2 className="text-lg font-semibold text-[#1E3A5F] mb-4">
                    Ostatnie sprawdzenia
                  </h2>
                  <div className="space-y-3">
                    {history.slice(0, 5).map((item) => (
                      <div 
                        key={item.id}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition cursor-pointer"
                        onClick={() => setCurrentResult(item)}
                      >
                        <div>
                          <p className="font-medium text-gray-900">{item.company_name}</p>
                          <p className="text-sm text-gray-500">{item.city} • {item.category}</p>
                        </div>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${item.is_visible ? 'bg-green-100' : 'bg-orange-100'}`}>
                          {item.is_visible ? (
                            <span className="text-green-600 font-bold text-sm">#{item.position}</span>
                          ) : (
                            <svg className="w-4 h-4 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                  {history.length > 5 && (
                    <p className="text-sm text-gray-500 mt-4 text-center">
                      + {history.length - 5} więcej w historii
                    </p>
                  )}
                </div>
              ) : (
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-[#1E3A5F]/10 flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-[#1E3A5F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </div>
                    <p className="text-gray-500">
                      Wpisz nazwę firmy, aby sprawdzić widoczność w AI
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </>
  )
}