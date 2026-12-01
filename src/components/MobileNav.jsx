import { Compass, Heart, Home, Library, Search } from 'lucide-react'

const MOBILE_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'explore', label: 'Explore', icon: Compass },
  { id: 'search', label: 'Search', icon: Search },
  { id: 'library', label: 'Library', icon: Library },
  { id: 'liked', label: 'Liked', icon: Heart },
]

export default function MobileNav({ currentView, onNavigate }) {
  return (
    <nav
      aria-label="Mobile Navigation"
      className="glass-panel fixed bottom-0 left-0 right-0 z-40 flex h-16 items-center justify-around border-t border-black/10 px-2 lg:hidden dark:border-white/10"
    >
      {MOBILE_ITEMS.map((item) => {
        const Icon = item.icon
        const active = currentView.type === item.id
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate({ type: item.id })}
            className={`flex flex-col items-center justify-center gap-1 rounded-xl px-3 py-1.5 text-[11px] font-semibold transition ${
              active
                ? 'text-violet-600 dark:text-violet-400'
                : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
            }`}
          >
            <Icon className={`h-5 w-5 ${active ? 'scale-110' : ''}`} />
            <span>{item.label}</span>
          </button>
        )
      })}
    </nav>
  )
}
