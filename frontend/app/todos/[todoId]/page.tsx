'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useState, use } from 'react'

export default function EditTodoPage({
  params,
}: {
  params: Promise<{ todoId: string }>
}) {
  const { todoId } = use(params)
  const router = useRouter()
  const [title, setTitle] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/todos')
      .then((r) => r.json())
      .then((todos) => {
        const todo = todos.find((t: { id: number }) => t.id === Number(todoId))
        if (todo) setTitle(todo.title)
        setLoading(false)
      })
  }, [todoId])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim()) return
    await fetch(`/api/todos/${todoId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title }),
    })
    router.push('/todos')
    router.refresh()
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#ede9f8] flex items-center justify-center">
        <p className="text-gray-400">로딩 중...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#ede9f8] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-[480px] p-6">
        <h1 className="text-2xl font-bold text-purple-600 mb-6">할 일 수정</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border-2 border-purple-200 rounded-lg px-4 py-3 outline-none focus:border-purple-600 transition-colors"
          />
          <div className="flex gap-2">
            <button
              type="submit"
              className="flex-1 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              저장
            </button>
            <button
              type="button"
              onClick={() => router.back()}
              className="flex-1 py-3 border-2 border-purple-200 text-purple-600 rounded-lg hover:border-purple-600 transition-colors"
            >
              취소
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
