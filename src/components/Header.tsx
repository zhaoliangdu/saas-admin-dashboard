import { Bell, Search } from 'lucide-react'

interface HeaderProps {
  title: string
}

export default function Header({ title }: HeaderProps) {
  return (
    <header className="h-[var(--header-h)] flex items-center justify-between px-6 border-b bg-white">
      <h1 className="text-xl font-semibold text-slate-800">{title}</h1>

      <div className="flex items-center gap-4">
        {/* search */}
        <div className="hidden sm:flex items-center gap-2 bg-slate-100 rounded-lg px-3 py-1.5 text-sm text-slate-400">
          <Search size={16} />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent border-none outline-none text-slate-700 w-40"
          />
        </div>

        {/* notification */}
        <button className="relative p-2 rounded-lg hover:bg-slate-100 transition-colors">
          <Bell size={20} className="text-slate-600" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500" />
        </button>
      </div>
    </header>
  )
}
