'use server'

const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:8000'

export async function getTodos(filter?: string, search?: string, date?: string) {
  const params = new URLSearchParams()
  if (date) params.set('date', date)
  if (filter && filter !== 'all') params.set('filter', filter)
  if (search) params.set('search', search)
  const query = params.toString() ? `?${params.toString()}` : ''

  const res = await fetch(`${BACKEND_URL}/todos${query}`, { cache: 'no-store' })
  if (!res.ok) throw new Error('할 일 목록을 불러오지 못했어요.')
  return res.json()
}
