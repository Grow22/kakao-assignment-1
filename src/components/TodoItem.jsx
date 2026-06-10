import { useState } from 'react'

function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)

  const handleSave = () => {
    const trimmed = editText.trim()
    if (!trimmed) return
    onEdit(todo.id, trimmed)
    setIsEditing(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSave()
    }
  }

  return (
    <li className="flex items-center gap-2.5 px-4 py-3 bg-white rounded-lg mb-2 shadow-sm">
      {isEditing ? (
        <>
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 px-2.5 py-1.5 border-2 border-purple-600 rounded-md text-[15px] outline-none"
          />
          <button
            onClick={handleSave}
            className="px-3 py-1.5 bg-purple-600 text-white border-none rounded-md text-[13px] cursor-pointer hover:opacity-80"
          >
            저장
          </button>
        </>
      ) : (
        <>
          <span
            className={`flex-1 text-[15px] ${
              todo.completed ? 'line-through text-gray-400' : 'text-gray-800'
            }`}
          >
            {todo.text}
          </span>
          <button
            onClick={() => onToggle(todo.id)}
            className="px-3 py-1.5 bg-purple-600 text-white border-none rounded-md text-[13px] cursor-pointer hover:opacity-80"
          >
            {todo.completed ? '취소' : '완료'}
          </button>
          <button
            onClick={() => {
              setEditText(todo.text)
              setIsEditing(true)
            }}
            className="px-3 py-1.5 bg-purple-100 text-purple-600 border-none rounded-md text-[13px] cursor-pointer hover:opacity-80"
          >
            수정
          </button>
          <button
            onClick={() => onDelete(todo.id)}
            className="px-3 py-1.5 bg-red-50 text-red-500 border-none rounded-md text-[13px] cursor-pointer hover:opacity-80"
          >
            삭제
          </button>
        </>
      )}
    </li>
  )
}

export default TodoItem
