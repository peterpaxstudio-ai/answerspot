'use client'

import Link from 'next/link'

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

interface ResultCardProps {
  result: SearchResult
}

export default function ResultCard({ result }: ResultCardProps) {
  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('pl-PL', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className={`px-6 py-4 ${result.is_visible ? 'bg-green-50' : 'bg-orange-50'}`}>
        <div className="flex items-center gap-3">
          {result.is_visible ? (
            <>
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <p className="text-green-700 font-semibold">Widoczny na pozycji #{result.position}</p>
                <p className="text-sm text-green-600">Twoja firma jest w top 5!</p>
              </div>
            </>
          ) : (
            <>
              <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
                <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div>
                <p className="text-orange-700 font-semibold">Nie widoczny</p>
                <p className="text-sm text-orange-600">Twoja firma nie pojawiła się w odpowiedzi AI</p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Company Info */}
      <div className="px-6 py-4 border-b border-gray-100">
        <h3 className="font-semibold text-lg text-gray-900">{result.company_name}</h3>
        <p className="text-sm text-gray-500">{result.city} • {result.category}</p>
        <p className="text-xs text-gray-400 mt-1">{formatDate(result.created_at)}</p>
      </div>

      {/* Competitors */}
      <div className="px-6 py-4 border-b border-gray-100">
        <h4 className="text-sm font-semibold text-gray-700 mb-3">Top 5 w odpowiedzi AI:</h4>
        <ol className="space-y-2">
          {result.competitors.map((comp, index) => (
            <li key={index} className={`flex items-center gap-2 text-sm ${comp.toLowerCase().includes(result.company_name.toLowerCase()) ? 'font-semibold text-[#1E3A5F] bg-[#1E3A5F]/5 -mx-2 px-2 py-1 rounded' : 'text-gray-600'}`}>
              <span className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-xs font-medium">
                {index + 1}
              </span>
              {comp}
              {comp.toLowerCase().includes(result.company_name.toLowerCase()) && (
                <span className="text-xs bg-[#1E3A5F] text-white px-2 py-0.5 rounded-full ml-auto">TY</span>
              )}
            </li>
          ))}
        </ol>
      </div>

      {/* Recommendations */}
      <div className="px-6 py-4 bg-gray-50">
        <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          Co poprawić:
        </h4>
        <ul className="space-y-2">
          {result.recommendations?.slice(0, 5).map((rec, index) => (
            <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
              <span className="w-5 h-5 rounded-full bg-[#00D4AA]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-[#00D4AA] text-xs font-bold">{index + 1}</span>
              </span>
              {rec}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}