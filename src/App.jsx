import { useState, useEffect } from 'react'
import TodoInput from './components/TodoInput'
import FilterTabs from './components/FilterTabs'
import TodoList from './components/TodoList'
import WeekNavigator from './components/WeekNavigator'

// 날짜를 'YYYY-MM-DD' 문자열로 변환
function formatDate(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos')
    return saved ? JSON.parse(saved) : []
  })
  const [filter, setFilter] = useState('all')
  const [selectedDate, setSelectedDate] = useState(new Date())

  // todos 변경 시 자동 저장
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  // Todo 추가 (선택된 날짜 포함)
  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text,
      completed: false,
      date: formatDate(selectedDate),
    }
    setTodos([...todos, newTodo])
  }

  // Todo 완료 토글
  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  // Todo 삭제
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id))
  }

  // Todo 수정
  const editTodo = (id, newText) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    )
  }

  // 날짜 + 필터 적용
  const dateStr = formatDate(selectedDate)
  let filteredTodos = todos.filter((t) => t.date === dateStr)
  if (filter === 'active') {
    filteredTodos = filteredTodos.filter((t) => !t.completed)
  } else if (filter === 'completed') {
    filteredTodos = filteredTodos.filter((t) => t.completed)
  }

  return (
    <div className="w-full max-w-[500px] mx-auto pt-15 px-5">
      <h1 className="text-purple-600 text-[32px] font-bold mb-6">Todo</h1>

      <WeekNavigator
        selectedDate={selectedDate}
        onDateSelect={setSelectedDate}
        todos={todos}
      />

      <TodoInput onAdd={addTodo} />
      <FilterTabs filter={filter} onFilterChange={setFilter} />
      <TodoList
        todos={filteredTodos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        onEdit={editTodo}
      />
    </div>
  )
}

export default App
