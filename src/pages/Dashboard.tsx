import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts'
import StatCard from '../components/StatCard'
import type { StatCard as StatCardType, Order } from '../types'

const stats: StatCardType[] = [
  { label: 'Total Revenue', value: '$48,245', change: 12, icon: 'dollar' },
  { label: 'Total Orders', value: '1,342', change: 8, icon: 'shopping-cart' },
  { label: 'Visitors', value: '24.5k', change: -3, icon: 'users' },
  { label: 'Products', value: '568', change: 5, icon: 'package' },
]

const revenueData = [
  { month: 'Feb', revenue: 32000 },
  { month: 'Mar', revenue: 38000 },
  { month: 'Apr', revenue: 35000 },
  { month: 'May', revenue: 42000 },
  { month: 'Jun', revenue: 45000 },
  { month: 'Jul', revenue: 48245 },
]

const recentOrders: Order[] = [
  { id: '#ORD-001', customer: 'Alice Wang', date: '2026-07-17', amount: 299.0, status: 'Delivered', items: 3 },
  { id: '#ORD-002', customer: 'Bob Chen', date: '2026-07-16', amount: 159.0, status: 'Processing', items: 1 },
  { id: '#ORD-003', customer: 'Carol Li', date: '2026-07-16', amount: 549.0, status: 'Shipped', items: 4 },
  { id: '#ORD-004', customer: 'David Zhang', date: '2026-07-15', amount: 89.0, status: 'Pending', items: 2 },
  { id: '#ORD-005', customer: 'Eva Liu', date: '2026-07-15', amount: 1_299.0, status: 'Delivered', items: 6 },
]

const statusColor: Record<string, string> = {
  Pending: 'bg-yellow-100 text-yellow-800',
  Processing: 'bg-blue-100 text-blue-800',
  Shipped: 'bg-purple-100 text-purple-800',
  Delivered: 'bg-green-100 text-green-800',
  Cancelled: 'bg-red-100 text-red-800',
}

export default function Dashboard() {
  return (
    <div className="p-6 space-y-6">
      {/* stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      {/* chart + recent orders */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* revenue chart */}
        <div className="xl:col-span-2 bg-white rounded-xl border p-5">
          <h2 className="text-lg font-semibold text-slate-800 mb-4">Revenue Overview</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#94a3b8" />
                <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" tickFormatter={(v) => `$${v/1000}k`} />
                <Tooltip
                  contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px #0000001a' }}
                  formatter={(v) => [typeof v === 'number' ? `$${v.toLocaleString()}` : '$0', 'Revenue']}
                />
                <Line type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2} dot={{ fill: '#6366f1', r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* recent orders */}
        <div className="bg-white rounded-xl border p-5">
          <h2 className="text-lg font-semibold text-slate-800 mb-4">Recent Orders</h2>
          <div className="space-y-3">
            {recentOrders.map((o) => (
              <div key={o.id} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
                <div>
                  <p className="text-sm font-medium text-slate-800">{o.id}</p>
                  <p className="text-xs text-slate-500">{o.customer}</p>
                </div>
                <div className="text-right">
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusColor[o.status]}`}>
                    {o.status}
                  </span>
                  <p className="text-sm font-semibold text-slate-800 mt-1">${o.amount.toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
