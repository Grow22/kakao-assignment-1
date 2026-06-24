import Link from 'next/link'

const tabs = [
  { key: 'all', label: '전체' },
  { key: 'active', label: '진행 중' },
  { key: 'completed', label: '완료' },
]

export default function FilterTabs({
  filter,
  search,
  date,
}: {
  filter: string
  search?: string
  date: string
}) {
  return (
    <div className="flex gap-2 my-4">
      {tabs.map((tab) => {
        const params = new URLSearchParams()
        params.set('date', date)
        if (tab.key !== 'all') params.set('filter', tab.key)
        if (search) params.set('search', search)

        return (
          <Link
            key={tab.key}
            href={`/todos?${params.toString()}`}
            className={`px-4 py-2 rounded-full text-sm font-medium border-2 transition-all ${
              filter === tab.key
                ? 'bg-purple-600 text-white border-purple-600'
                : 'bg-white text-gray-400 border-purple-200 hover:border-purple-400'
            }`}
          >
            {tab.label}
          </Link>
        )
      })}
    </div>
  )
}
