import { TrendingUp, TrendingDown } from 'lucide-react'
import type { StatCard as StatCardType } from '../types'

const iconMap: Record<string, string> = {
  'dollar': '💰',
  'package': '📦',
  'shopping-cart': '🛒',
  'users': '👥',
}

export default function StatCard({ label, value, change, icon }: StatCardType) {
  const isUp = change >= 0
  return (
    <div className="bg-white rounded-xl border p-5 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-3">
        <span className="text-2xl">{iconMap[icon] || '📊'}</span>
        <span
          className={`flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${
            isUp
              ? 'text-green-700 bg-green-50'
              : 'text-red-700 bg-red-50'
          }`}
        >
          {isUp ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          {Math.abs(change)}%
        </span>
      </div>
      <p className="text-2xl font-bold text-slate-800">{value}</p>
      <p className="text-sm text-slate-500 mt-1">{label}</p>
    </div>
  )
}
