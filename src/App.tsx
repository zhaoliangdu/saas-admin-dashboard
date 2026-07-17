import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Dashboard from './pages/Dashboard'
import Products from './pages/Products'
import Orders from './pages/Orders'
import Analytics from './pages/Analytics'
import Settings from './pages/Settings'

const titles: Record<string, string> = {
  dashboard: 'Dashboard',
  products: 'Products',
  orders: 'Orders',
  analytics: 'Analytics',
  settings: 'Settings',
}

export default function App() {
  const [page, setPage] = useState('dashboard')

  return (
    <div className="min-h-screen flex bg-slate-50">
      <Sidebar active={page} onNavigate={setPage} />
      <div className="flex-1 flex flex-col min-w-0">
        <Header title={titles[page] || 'Dashboard'} />
        <main className="flex-1 overflow-auto">
          {page === 'dashboard' && <Dashboard />}
          {page === 'products' && <Products />}
          {page === 'orders' && <Orders />}
          {page === 'analytics' && <Analytics />}
          {page === 'settings' && <Settings />}
        </main>
      </div>
    </div>
  )
}
