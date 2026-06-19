import { NextRequest, NextResponse } from 'next/server'
import { checkVisibilityInAI } from '@/lib/openai'

export async function POST(request: NextRequest) {
  try {
    const { companyName, city, category } = await request.json()

    if (!companyName || !city || !category) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Check visibility in AI
    const result = await checkVisibilityInAI(companyName, city, category)

    // For demo: return result with a generated ID
    // In production: save to database (Supabase)
    const searchResult = {
      id: 'search_' + Date.now(),
      company_name: companyName,
      city,
      category,
      is_visible: result.isVisible,
      position: result.position,
      competitors: result.competitors,
      recommendations: result.recommendations,
      created_at: new Date().toISOString()
    }

    return NextResponse.json({
      success: true,
      result: searchResult
    })
  } catch (error: any) {
    console.error('Search error:', error)
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET() {
  // Return empty history for demo (will be loaded from localStorage on frontend)
  return NextResponse.json({ searches: [] })
}