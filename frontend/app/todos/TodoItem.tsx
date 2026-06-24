'use client'

import { useRouter } from 'next/navigation'
import Link from 'next/link'

type Todo = { id: number; title: string; completed: boolean; date: string }

export default function TodoItem({ todo }: { todo: Todo }) {
  const router = useRouter()

  async function handleToggle() {
    if (!todo.completed) {
      // 선택: 같은 날짜의 다른 항목은 자동 해제
      await fetch(`/api/todos/${todo.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ select: true }),
      })
    } else {
      // 선택 해제
      await fetch(`/api/todos/${todo.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: false }),
      })
    }
    router.refresh()
  }

  async function handleDelete() {
    await fetch(`/api/todos/${todo.id}`, { method: 'DELETE' })
    router.refresh()
  }

  return (
    <li className="flex items-center gap-3 px-4 py-3 bg-white border border-purple-100 rounded-lg shadow-sm">
      <button
        onClick={handleToggle}
        className={`w-5 h-5 rounded-full border-2 flex-shrink-0 transition-all ${
          todo.completed
            ? 'bg-purple-600 border-purple-600'
            : 'border-purple-300 hover:border-purple-600'
        }`}
      />
      <span
        className={`flex-1 text-[15px] ${
          todo.completed ? 'line-through text-gray-400' : 'text-gray-800'
        }`}
      >
        {todo.title}
      </span>
      <Link
        href={`/todos/${todo.id}`}
        className="text-gray-400 hover:text-purple-600 transition-colors"
        title="수정"
      >
        ✏️
      </Link>
      <button
        onClick={handleDelete}
        className="w-5 h-5 rounded-full bg-red-100 text-red-500 flex items-center justify-center text-xs hover:bg-red-500 hover:text-white transition-all"
        title="삭제"
      >
        ✕
      </button>
    </li>
  )
}
