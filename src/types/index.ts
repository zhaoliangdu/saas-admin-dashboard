export interface Product {
  id: string
  name: string
  category: string
  price: number
  stock: number
  status: 'Active' | 'Draft' | 'Archived'
}

export interface Order {
  id: string
  customer: string
  date: string
  amount: number
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled'
  items: number
}

export interface StatCard {
  label: string
  value: string
  change: number
  icon: string
}

export interface AnalyticsData {
  month: string
  revenue: number
  orders: number
  visitors: number
}

export interface PageProps {
  setPage: (page: string) => void
}
