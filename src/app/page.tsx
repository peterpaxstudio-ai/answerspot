import Link from 'next/link'
import Navigation from '@/components/Navigation'

export default function HomePage() {
  return (
    <>
      <Navigation />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-[#00D4AA]/10 text-[#00D4AA] px-4 py-2 rounded-full text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-[#00D4AA] rounded-full animate-pulse"></span>
              AI Search Revolution
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-[#1E3A5F] mb-6 leading-tight">
              Czy Twoja firma jest widoczna<br />
              <span className="text-[#00D4AA]">w ChatGPT i AI?</span>
            </h1>
            
            <p className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto">
              67% klientów szuka lokalnych firm przez AI. 
              Sprawdź, czy Twoja firma pojawia się w odpowiedziach i dowiedz się, co poprawić.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/register"
                className="bg-[#1E3A5F] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#152a45] transition shadow-lg hover:shadow-xl"
              >
                Zacznij бесплатно
              </Link>
              <Link
                href="/login"
                className="bg-white text-[#1E3A5F] border-2 border-[#1E3A5F] px-8 py-4 rounded-lg font-semibold hover:bg-gray-50 transition"
              >
                Zaloguj się
              </Link>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-center text-[#1E3A5F] mb-12">
              Jak to działa?
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center p-6">
                <div className="w-14 h-14 rounded-xl bg-[#1E3A5F]/10 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-7 h-7 text-[#1E3A5F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">1. Wpisz firmę</h3>
                <p className="text-sm text-gray-600">
                  Podaj nazwę swojej firmy, miasto i kategorię
                </p>
              </div>
              
              <div className="text-center p-6">
                <div className="w-14 h-14 rounded-xl bg-[#00D4AA]/10 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-7 h-7 text-[#00D4AA]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">2. AI sprawdza</h3>
                <p className="text-sm text-gray-600">
                  System odpytuje ChatGPT i analizuje wyniki
                </p>
              </div>
              
              <div className="text-center p-6">
                <div className="w-14 h-14 rounded-xl bg-[#1E3A5F]/10 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-7 h-7 text-[#1E3A5F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">3. Raport + Rady</h3>
                <p className="text-sm text-gray-600">
                  Zobacz pozycję i konkretne rekomendacje
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-[#1E3A5F] mb-4">
              Gotowy na sprawdzenie?
            </h2>
            <p className="text-gray-600 mb-8">
              Dołącz do 10 beta testerów i sprawdź widoczność swojej firmy za darmo.
            </p>
            <Link
              href="/register"
              className="inline-block bg-[#00D4AA] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#00b894] transition shadow-lg"
            >
              Załóż darmowe konto
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-8 px-4">
        <div className="max-w-4xl mx-auto text-center text-sm text-gray-500">
          <p>© 2026 Answerspot. Wszelkie prawa zastrzeżone.</p>
          <p className="mt-2">Made by Peter Pax - AI Marketing Agency</p>
        </div>
      </footer>
    </>
  )
}