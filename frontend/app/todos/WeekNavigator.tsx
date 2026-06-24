'use client'

import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'

function formatDate(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function getMonday(date: Date): Date {
  const d = new Date(date)
  const day = d.getDay()
  const diff = day === 0 ? -6 : 1 - day
  d.setDate(d.getDate() + diff)
  return d
}

const DAY_NAMES = ['월', '화', '수', '목', '금', '토', '일']

export default function WeekNavigator({ selectedDate }: { selectedDate: string }) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [counts, setCounts] = useState<Record<string, number>>({})

  const selected = new Date(selectedDate + 'T00:00:00')
  const monday = getMonday(selected)
  const sunday = new Date(monday)
  sunday.setDate(monday.getDate() + 6)

  const weekLabel = `${formatDate(monday)} ~ ${formatDate(sunday)}`

  useEffect(() => {
    fetch('/api/todos')
      .then((r) => r.json())
      .then((todos: { date: string }[]) => {
        const countMap: Record<string, number> = {}
        todos.forEach((t) => {
          countMap[t.date] = (countMap[t.date] || 0) + 1
        })
        setCounts(countMap)
      })
  }, [selectedDate])

  function navigate(dateStr: string) {
    const params = new URLSearchParams(searchParams.toString())
    params.set('date', dateStr)
    router.push(`/todos?${params.toString()}`)
  }

  function changeWeek(offset: number) {
    const newDate = new Date(selected)
    newDate.setDate(newDate.getDate() + offset * 7)
    navigate(formatDate(newDate))
  }

  const todayStr = formatDate(new Date())

  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday)
    d.setDate(monday.getDate() + i)
    const dateStr = formatDate(d)
    return { date: d, dateStr, dayName: DAY_NAMES[i], count: counts[dateStr] || 0 }
  })

  return (
    <div className="mb-5">
      <div className="flex items-center justify-center gap-4 mb-3">
        <button
          onClick={() => changeWeek(-1)}
          className="w-8 h-8 border-2 border-purple-200 rounded-full text-purple-600 font-bold text-sm hover:bg-purple-600 hover:text-white hover:border-purple-600 transition-all"
        >
          ◄
        </button>
        <span className="text-sm font-semibold text-gray-700">{weekLabel}</span>
        <button
          onClick={() => changeWeek(1)}
          className="w-8 h-8 border-2 border-purple-200 rounded-full text-purple-600 font-bold text-sm hover:bg-purple-600 hover:text-white hover:border-purple-600 transition-all"
        >
          ►
        </button>
      </div>
      <div className="flex gap-1">
        {days.map((day) => {
          const isSelected = day.dateStr === selectedDate
          const isToday = day.dateStr === todayStr
          return (
            <button
              key={day.dateStr}
              onClick={() => navigate(day.dateStr)}
              className={`flex-1 flex flex-col items-center py-2 px-1 border-2 rounded-xl transition-all ${
                isSelected
                  ? 'bg-purple-600 border-purple-600'
                  : isToday
                  ? 'bg-white border-purple-500'
                  : 'bg-white border-purple-200 hover:border-purple-400'
              }`}
            >
              <span className={`text-xs mb-1 ${isSelected ? 'text-purple-200' : 'text-gray-400'}`}>
                {day.dayName}
              </span>
              <span className={`text-base font-bold mb-1 ${isSelected ? 'text-white' : 'text-gray-800'}`}>
                {day.date.getDate()}
              </span>
              <span
                className={`text-[11px] font-semibold rounded-lg px-1.5 py-0.5 min-w-[18px] text-center ${
                  isSelected ? 'bg-white text-purple-600' : 'bg-purple-50 text-purple-600'
                }`}
              >
                {day.count}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
