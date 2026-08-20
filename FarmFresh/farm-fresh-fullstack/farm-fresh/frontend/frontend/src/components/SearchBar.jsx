import { Search } from 'lucide-react'

export default function SearchBar({ value, onChange, onSubmit, placeholder = 'Search products or categories' }) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        onSubmit?.(value)
      }}
      className="px-4 py-3"
    >
      <div className="page-container">
        <div className="flex items-center gap-2 bg-white rounded-soft border border-forest-100 px-3 py-2.5 md:max-w-xl">
          <Search size={18} className="text-forest-400 shrink-0" />
          <input
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="w-full outline-none text-sm bg-transparent"
          />
        </div>
      </div>
    </form>
  )
}
