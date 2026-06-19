import OpenAI from 'openai'

// OpenRouter configuration (for cheaper/subsidized API access)
export const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: 'https://openrouter.ai/api/v1',
  defaultHeaders: {
    'HTTP-Referer': 'http://localhost:3000',
    'X-Title': 'Answerspot',
  },
})

export interface SearchResult {
  isVisible: boolean
  position: number | null
  competitors: string[]
  recommendations: string[]
  rawResponse: string
}

const CATEGORY_RECOMMENDATIONS: Record<string, string[]> = {
  'Stomatolog': [
    'Dodaj minimum 10 recenzji Google',
    'Uzupełnij Google Business Profile (godziny, zdjęcia)',
    'Dodaj firmę do lokalnych katalogów',
    'Poproś pacjentów o polecenia na FB',
    'Dodaj certyfikaty i qualifications na stronie'
  ],
  'Mechanik': [
    'Dodaj minimum 10 recenzji Google',
    'Dodaj zdjęcia warsztatu i realizacji',
    'Wpisz dokładny adres z mapą',
    'Dodaj listę usług i ceny na stronie www',
    'Aktywuj profil w lokalnych grupach Facebook'
  ],
  'Elektryk': [
    'Dodaj minimum 10 recenzji Google',
    'Uzupełnij wszystkie dane kontaktowe',
    'Dodaj certyfikaty i uprawnienia',
    'Wpisz dokładny adres i obsługiwane obszary',
    'Poproś klientów o polecenia'
  ],
  'Hydraulik': [
    'Dodaj minimum 10 recenzji Google',
    'Dodaj zdjęcia z realizacji',
    'Uzupełnij godziny pracy',
    'Dodaj telefon i email na stronie',
    'Zarejestruj w lokalnych katalogach'
  ],
  'Fryzjer': [
    'Dodaj minimum 15 recenzji Google',
    'Dodaj portfolio zdjęć (Instagram style)',
    'Aktywuj wizytówkę Google Business',
    'Dodaj cenik usług',
    'Poproś klientki o recenzje'
  ],
  'Restauracja': [
    'Dodaj menu na Google Business',
    'Minimum 20 recenzji Google',
    'Dodaj zdjęcia potraw i wnętrza',
    'Aktywuj rezerwacje online',
    'Dodaj informacje o parkingu'
  ],
  'default': [
    'Dodaj recenzje Google (min. 10)',
    'Uzupełnij wszystkie dane w Google Business',
    'Dodaj firmę do lokalnych katalogów',
    'Poproś klientów o polecenia',
    'Dodaj zdjęcia firmy'
  ]
}

export async function checkVisibilityInAI(
  companyName: string,
  city: string,
  category: string
): Promise<SearchResult> {
  const prompt = `Wymień 5 najlepszych ${category} w ${city}. 
Odpowiedz TYLKO listą nazw firm, jedna na linię, bez numeracji, bez opisów.
Jeśli nie znasz konkretnych firm, podaj realistyczne przykładowe nazwy.
Ważne: Odpowiadaj w języku polskim.`

  const completion = await openai.chat.completions.create({
    model: 'openai/gpt-4o',
    messages: [
      {
        role: 'system',
        content: 'Jesteś pomocnym asystentem rekomendującym lokalne firmy. Odpowiadaj zgodnie z instrukcją użytkownika.'
      },
      {
        role: 'user',
        content: prompt
      }
    ],
    temperature: 0.7,
  })

  const rawResponse = completion.choices[0]?.message?.content || ''
  
  // Parse response - extract company names
  const competitors = rawResponse
    .split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0)
    .slice(0, 5)

  // Check if company is visible (case-insensitive search)
  const companyLower = companyName.toLowerCase()
  let isVisible = false
  let position: number | null = null

  competitors.forEach((comp, index) => {
    if (comp.toLowerCase().includes(companyLower) || companyLower.includes(comp.toLowerCase())) {
      isVisible = true
      position = index + 1
    }
  })

  // Get recommendations based on category
  const recommendations = CATEGORY_RECOMMENDATIONS[category] || CATEGORY_RECOMMENDATIONS['default']

  return {
    isVisible,
    position,
    competitors,
    recommendations,
    rawResponse
  }
}