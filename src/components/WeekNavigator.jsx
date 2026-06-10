function formatDate(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function getMonday(date) {
  const d = new Date(date)
  const day = d.getDay()
  const diff = day === 0 ? -6 : 1 - day
  d.setDate(d.getDate() + diff)
  return d
}

function WeekNavigator({ selectedDate, onDateSelect, todos }) {
  const monday = getMonday(selectedDate)
  const sunday = new Date(monday)
  sunday.setDate(monday.getDate() + 6)

  const todayStr = formatDate(new Date())
  const selectedStr = formatDate(selectedDate)
  const dayNames = ['월', '화', '수', '목', '금', '토', '일']

  const weekLabel = `${monday.getMonth() + 1}월 ${monday.getDate()}일 ~ ${sunday.getMonth() + 1}월 ${sunday.getDate()}일`

  const changeWeek = (offset) => {
    const newDate = new Date(selectedDate)
    newDate.setDate(newDate.getDate() + offset * 7)
    onDateSelect(newDate)
  }

  const days = []
  for (let i = 0; i < 7; i++) {
    const currentDay = new Date(monday)
    currentDay.setDate(monday.getDate() + i)
    const dateStr = formatDate(currentDay)
    const count = todos.filter((t) => t.date === dateStr).length

    days.push({ date: currentDay, dateStr, dayName: dayNames[i], count })
  }

  return (
    <div className="mb-5">
      {/* 주차 네비게이션 */}
      <div className="flex items-center justify-center gap-4 mb-3">
        <button
          onClick={() => changeWeek(-1)}
          className="w-9 h-9 border-2 border-purple-200 rounded-full bg-white text-purple-600 text-base font-bold cursor-pointer hover:bg-purple-600 hover:text-white hover:border-purple-600 transition-all"
        >
          &lt;
        </button>
        <span className="text-base font-semibold text-gray-800">{weekLabel}</span>
        <button
          onClick={() => changeWeek(1)}
          className="w-9 h-9 border-2 border-purple-200 rounded-full bg-white text-purple-600 text-base font-bold cursor-pointer hover:bg-purple-600 hover:text-white hover:border-purple-600 transition-all"
        >
          &gt;
        </button>
      </div>

      {/* 주간 날짜 목록 */}
      <div className="flex gap-1">
        {days.map((day) => {
          const isToday = day.dateStr === todayStr
          const isSelected = day.dateStr === selectedStr

          return (
            <div
              key={day.dateStr}
              onClick={() => onDateSelect(new Date(day.date))}
              className={`flex-1 flex flex-col items-center py-2 px-1 border-2 rounded-[10px] cursor-pointer transition-all
                ${isSelected
                  ? 'bg-purple-600 border-purple-600 text-white'
                  : isToday
                    ? 'bg-white border-purple-600 shadow-[0_0_0_2px_#7c3aed]'
                    : 'bg-white border-purple-200 hover:border-purple-600'
                }`}
            >
              <span className={`text-xs mb-1 ${isSelected ? 'text-purple-200' : 'text-gray-400'}`}>
                {day.dayName}
              </span>
              <span className={`text-base font-bold mb-1 ${isSelected ? 'text-white' : 'text-gray-800'}`}>
                {day.date.getDate()}
              </span>
              <span
                className={`text-[11px] font-semibold rounded-[10px] px-2 py-0.5 min-w-[20px] text-center
                  ${isSelected
                    ? 'bg-white text-purple-600'
                    : 'bg-purple-50 text-purple-600'
                  }`}
              >
                {day.count}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default WeekNavigator
