import { NextRequest, NextResponse } from 'next/server'

const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:8000'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const params = new URLSearchParams()
  const date = searchParams.get('date')
  const filter = searchParams.get('filter')
  const search = searchParams.get('search')
  if (date) params.set('date', date)
  if (filter && filter !== 'all') params.set('filter', filter)
  if (search) params.set('search', search)
  const query = params.toString() ? `?${params.toString()}` : ''

  const res = await fetch(`${BACKEND_URL}/todos${query}`, { cache: 'no-store' })
  const data = await res.json()
  return NextResponse.json(data)
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  const res = await fetch(`${BACKEND_URL}/todos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const data = await res.json()
  return NextResponse.json(data, { status: res.status })
}
