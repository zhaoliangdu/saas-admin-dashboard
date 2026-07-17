import { useState } from 'react'
import { Eye, Trash2 } from 'lucide-react'
import type { Order } from '../types'

const orders: Order[] = [
  { id: '#ORD-001', customer: 'Alice Wang', date: '2026-07-17', amount: 299.0, status: 'Delivered', items: 3 },
  { id: '#ORD-002', customer: 'Bob Chen', date: '2026-07-16', amount: 159.0, status: 'Processing', items: 1 },
  { id: '#ORD-003', customer: 'Carol Li', date: '2026-07-16', amount: 549.0, status: 'Shipped', items: 4 },
  { id: '#ORD-004', customer: 'David Zhang', date: '2026-07-15', amount: 89.0, status: 'Pending', items: 2 },
  { id: '#ORD-005', customer: 'Eva Liu', date: '2026-07-15', amount: 1299.0, status: 'Delivered', items: 6 },
  { id: '#ORD-006', customer: 'Frank Wu', date: '2026-07-14', amount: 45.0, status: 'Cancelled', items: 1 },
  { id: '#ORD-007', customer: 'Grace Zhou', date: '2026-07-14', amount: 789.0, status: 'Processing', items: 5 },
  { id: '#ORD-008', customer: 'Henry Xu', date: '2026-07-13', amount: 234.0, status: 'Shipped', items: 2 },
]

const tabs = ['All', 'Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled']

const statusColor: Record<string, string> = {
  Pending: 'bg-yellow-100 text-yellow-800',
  Processing: 'bg-blue-100 text-blue-800',
  Shipped: 'bg-purple-100 text-purple-800',
  Delivered: 'bg-green-100 text-green-800',
  Cancelled: 'bg-red-100 text-red-800',
}

export default function Orders() {
  const [activeTab, setActiveTab] = useState('All')

  const filtered = activeTab === 'All' ? orders : orders.filter((o) => o.status === activeTab)

  return (
    <div className="p-6 space-y-5">
      {/* tabs */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setActiveTab(t)}
            className={`px-4 py-1.5 text-sm font-medium rounded-lg transition-colors ${
              activeTab === t
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* table */}
      <div className="bg-white rounded-xl border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-slate-50 text-left text-slate-600 font-medium">
                <th className="px-5 py-3">Order</th>
                <th className="px-5 py-3">Customer</th>
                <th className="px-5 py-3">Date</th>
                <th className="px-5 py-3">Items</th>
                <th className="px-5 py-3">Amount</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((o) => (
                <tr key={o.id} className="border-b last:border-0 hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-3.5 font-medium text-slate-800">{o.id}</td>
                  <td className="px-5 py-3.5 text-slate-600">{o.customer}</td>
                  <td className="px-5 py-3.5 text-slate-500">{o.date}</td>
                  <td className="px-5 py-3.5 text-slate-600">{o.items}</td>
                  <td className="px-5 py-3.5 font-medium text-slate-800">${o.amount.toFixed(2)}</td>
                  <td className="px-5 py-3.5">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusColor[o.status]}`}>
                      {o.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex gap-2">
                      <button className="p-1.5 rounded-lg border border-slate-300 text-slate-600 hover:bg-slate-100">
                        <Eye size={15} />
                      </button>
                      <button className="p-1.5 rounded-lg border border-red-300 text-red-600 hover:bg-red-50">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
