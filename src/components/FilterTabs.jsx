function FilterTabs({ filter, onFilterChange }) {
  const tabs = [
    { key: 'all', label: '전체' },
    { key: 'active', label: '진행 중' },
    { key: 'completed', label: '완료' },
  ]

  return (
    <div className="flex gap-2 my-4">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          onClick={() => onFilterChange(tab.key)}
          className={`px-4 py-2 border-2 rounded-full text-sm cursor-pointer transition-all ${
            filter === tab.key
              ? 'bg-purple-600 text-white border-purple-600'
              : 'bg-white text-gray-400 border-purple-200 hover:border-purple-600'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}

export default FilterTabs
