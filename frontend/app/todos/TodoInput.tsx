'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function TodoInput({ date }: { date: string }) {
  const router = useRouter()
  const [title, setTitle] = useState('')
  const [warning, setWarning] = useState(false)

  async function handleAdd() {
    if (!title.trim()) {
      setWarning(true)
      return
    }
    setWarning(false)
    await fetch('/api/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, date }),
    })
    setTitle('')
    router.refresh()
  }

  return (
    <div className="mb-3">
      <div className="flex gap-2">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          placeholder="할 일을 입력하세요"
          className="flex-1 px-4 py-3 border-2 border-purple-200 rounded-lg text-[15px] outline-none focus:border-purple-600 transition-colors"
        />
        <button
          onClick={handleAdd}
          className="px-5 py-3 bg-purple-600 text-white rounded-lg text-[15px] hover:bg-purple-700 transition-colors"
        >
          추가
        </button>
      </div>
      {warning && <p className="text-red-500 text-xs mt-1">내용을 입력해주세요.</p>}
    </div>
  )
}
