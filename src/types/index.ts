export interface User {
  id: string
  email: string
  created_at: string
}

export interface Search {
  id: string
  user_id: string
  company_name: string
  city: string
  category: string
  is_visible: boolean
  position: number | null
  competitors: string[]
  recommendations: string[]
  raw_response: string
  created_at: string
}

export interface SearchFormData {
  companyName: string
  city: string
  category: string
}

export const CATEGORIES = [
  { value: 'Stomatolog', label: 'Stomatolog' },
  { value: 'Mechanik', label: 'Mechanik' },
  { value: 'Elektryk', label: 'Elektryk' },
  { value: 'Hydraulik', label: 'Hydraulik' },
  { value: 'Fryzjer', label: 'Fryzjer' },
  { value: 'Restauracja', label: 'Restauracja' },
  { value: 'Inne', label: 'Inne' },
]