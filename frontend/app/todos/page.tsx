import { Suspense } from 'react'
import { getTodos } from '../actions'
import TodoInput from './TodoInput'
import SearchBar from './SearchBar'
import FilterTabs from './FilterTabs'
import TodoItem from './TodoItem'
import WeekNavigator from './WeekNavigator'

type Todo = { id: number; title: string; completed: boolean; date: string }

function getToday(): string {
  const d = new Date()
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export default async function TodosPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string; search?: string; date?: string }>
}) {
  const { filter = 'all', search, date = getToday() } = await searchParams
  const todos: Todo[] = await getTodos(filter, search, date)

  return (
    <div className="min-h-screen bg-[#ede9f8] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-[480px] p-6">
        <h1 className="text-center text-2xl font-bold text-purple-600 italic mb-5">
          Todo List
        </h1>
        <Suspense fallback={null}>
          <WeekNavigator selectedDate={date} />
        </Suspense>
        <TodoInput date={date} />
        <Suspense fallback={null}>
          <SearchBar defaultValue={search} />
        </Suspense>
        <FilterTabs filter={filter} search={search} date={date} />
        {todos.length === 0 ? (
          <p className="text-center text-gray-400 text-sm py-6">
            할 일이 없습니다. 추가해보세요!
          </p>
        ) : (
          <ul className="space-y-2">
            {todos.map((todo) => (
              <TodoItem key={todo.id} todo={todo} />
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
