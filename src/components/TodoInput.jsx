import { useState } from 'react'

function TodoInput({ onAdd }) {
  const [inputValue, setInputValue] = useState('')
  const [warning, setWarning] = useState(false)

  const handleAdd = () => {
    const text = inputValue.trim()
    if (!text) {
      setWarning(true)
      return
    }
    setWarning(false)
    onAdd(text)
    setInputValue('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleAdd()
    }
  }

  return (
    <div>
      <div className="flex gap-2 mb-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="할 일을 입력하세요"
          className="flex-1 px-4 py-3 border-2 border-purple-200 rounded-lg text-[15px] outline-none focus:border-purple-600 transition-colors"
        />
        <button
          onClick={handleAdd}
          className="px-5 py-3 bg-purple-600 text-white border-none rounded-lg text-[15px] cursor-pointer hover:bg-purple-700 transition-colors"
        >
          추가
        </button>
      </div>
      {warning && (
        <p className="text-red-500 text-[13px] mb-3">내용을 입력해주세요.</p>
      )}
    </div>
  )
}

export default TodoInput
