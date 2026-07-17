import { Search } from 'lucide-react'
import { useState } from 'react'
import type { Product } from '../types'

const products: Product[] = [
  { id: 'P-001', name: 'Wireless Headphones', category: 'Electronics', price: 79.99, stock: 145, status: 'Active' },
  { id: 'P-002', name: 'Cotton T-Shirt', category: 'Clothing', price: 24.99, stock: 320, status: 'Active' },
  { id: 'P-003', name: 'Organic Green Tea', category: 'Food', price: 12.49, stock: 88, status: 'Active' },
  { id: 'P-004', name: 'Bluetooth Speaker', category: 'Electronics', price: 49.99, stock: 62, status: 'Draft' },
  { id: 'P-005', name: 'Denim Jacket', category: 'Clothing', price: 89.99, stock: 0, status: 'Archived' },
  { id: 'P-006', name: 'Dark Chocolate Bar', category: 'Food', price: 5.99, stock: 410, status: 'Active' },
  { id: 'P-007', name: 'USB-C Hub', category: 'Electronics', price: 34.99, stock: 205, status: 'Active' },
  { id: 'P-008', name: 'Running Shoes', category: 'Clothing', price: 129.99, stock: 54, status: 'Draft' },
  { id: 'P-009', name: 'Almond Butter', category: 'Food', price: 9.99, stock: 176, status: 'Active' },
  { id: 'P-010', name: 'Mechanical Keyboard', category: 'Electronics', price: 149.99, stock: 33, status: 'Active' },
]

const categories = ['All', 'Electronics', 'Clothing', 'Food']

const statusBadge: Record<string, string> = {
  Active: 'bg-green-100 text-green-800',
  Draft: 'bg-yellow-100 text-yellow-800',
  Archived: 'bg-slate-100 text-slate-600',
}

export default function Products() {
  const [search, setSearch] = useState('')
  const [cat, setCat] = useState('All')

  const filtered = products.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase())
    const matchCat = cat === 'All' || p.category === cat
    return matchSearch && matchCat
  })

  return (
    <div className="p-6 space-y-5">
      {/* header + filters */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex items-center gap-2 bg-slate-100 rounded-lg px-3 py-2 flex-1 max-w-sm">
          <Search size={16} className="text-slate-400" />
          <input
            type="text"
            placeholder="Search products..."
            className="bg-transparent border-none outline-none text-sm text-slate-700 flex-1"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-3 py-1.5 text-sm rounded-lg font-medium transition-colors ${
                cat === c
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* table */}
      <div className="bg-white rounded-xl border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-slate-50 text-left text-slate-600 font-medium">
                <th className="px-5 py-3">Product</th>
                <th className="px-5 py-3">Category</th>
                <th className="px-5 py-3">Price</th>
                <th className="px-5 py-3">Stock</th>
                <th className="px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} className="border-b last:border-0 hover:bg-slate-50 transition-colors">
                  <td className="px-5 py-3.5">
                    <div>
                      <p className="font-medium text-slate-800">{p.name}</p>
                      <p className="text-xs text-slate-400">{p.id}</p>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-slate-600">{p.category}</td>
                  <td className="px-5 py-3.5 font-medium text-slate-800">${p.price.toFixed(2)}</td>
                  <td className="px-5 py-3.5">
                    <span className={`font-medium ${p.stock === 0 ? 'text-red-600' : 'text-slate-800'}`}>
                      {p.stock}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusBadge[p.status]}`}>
                      {p.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* pagination */}
        <div className="flex items-center justify-between px-5 py-3 border-t bg-slate-50">
          <p className="text-sm text-slate-500">{filtered.length} products</p>
          <div className="flex gap-1">
            {['Prev', '1', '2', '3', 'Next'].map((b) => (
              <button
                key={b}
                className={`px-3 py-1 text-sm rounded-md transition-colors ${
                  b === '1' ? 'bg-indigo-600 text-white' : 'text-slate-600 hover:bg-slate-200'
                }`}
              >
                {b}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
