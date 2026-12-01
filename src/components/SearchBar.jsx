import { forwardRef } from 'react'
import { Search, X } from 'lucide-react'

const SearchBar = forwardRef(function SearchBar(
  { value, onChange, onFocus, placeholder = 'Search songs, artists, albums...', className = '' },
  ref
) {
  return (
    <div className={`relative flex items-center ${className}`}>
      <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-zinc-400" />
      <input
        ref={ref}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={onFocus}
        placeholder={placeholder}
        aria-label="Search music"
        className="w-full rounded-full border border-black/10 bg-white/80 py-2.5 pl-10 pr-16 text-sm text-zinc-900 placeholder-zinc-400 outline-none transition focus:border-violet-500/60 focus:ring-2 focus:ring-violet-500/20 dark:border-white/10 dark:bg-white/[0.06] dark:text-white dark:placeholder-zinc-500 dark:focus:bg-white/[0.09]"
      />
      {value ? (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-3 rounded-full p-1 text-zinc-400 transition hover:bg-black/5 hover:text-zinc-700 dark:hover:bg-white/10 dark:hover:text-white"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      ) : (
        <span className="pointer-events-none absolute right-3.5 hidden rounded-md border border-black/10 px-1.5 py-0.5 text-[10px] font-semibold text-zinc-400 sm:inline-block dark:border-white/10">
          /
        </span>
      )}
    </div>
  )
})

export default SearchBar
