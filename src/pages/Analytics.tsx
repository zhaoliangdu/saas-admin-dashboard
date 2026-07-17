import {
  BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts'

const monthlyRevenue = [
  { month: 'Feb', revenue: 32000 },
  { month: 'Mar', revenue: 38000 },
  { month: 'Apr', revenue: 35000 },
  { month: 'May', revenue: 42000 },
  { month: 'Jun', revenue: 45000 },
  { month: 'Jul', revenue: 48245 },
]

const categoryData = [
  { name: 'Electronics', value: 35 },
  { name: 'Clothing', value: 28 },
  { name: 'Food', value: 20 },
  { name: 'Other', value: 17 },
]

const COLORS = ['#6366f1', '#f59e0b', '#10b981', '#94a3b8']

const metrics = [
  { label: 'Total Revenue', value: '$213,490', change: '+15.2%' },
  { label: 'Avg Order Value', value: '$82.45', change: '+3.8%' },
  { label: 'Conversion Rate', value: '3.24%', change: '+0.6%' },
  { label: 'Active Users', value: '8,432', change: '+11.3%' },
]

export default function Analytics() {
  return (
    <div className="p-6 space-y-6">
      {/* charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* bar chart */}
        <div className="bg-white rounded-xl border p-5">
          <h2 className="text-lg font-semibold text-slate-800 mb-4">Monthly Revenue</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyRevenue}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#94a3b8" />
                <YAxis tick={{ fontSize: 12 }} stroke="#94a3b8" tickFormatter={(v) => `$${v/1000}k`} />
                <Tooltip contentStyle={{ borderRadius: 8, border: '1px solid #e2e8f0' }} formatter={(v) => [typeof v === 'number' ? `$${v.toLocaleString()}` : '$0', 'Revenue']} />
                <Bar dataKey="revenue" fill="#6366f1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* pie chart */}
        <div className="bg-white rounded-xl border p-5">
          <h2 className="text-lg font-semibold text-slate-800 mb-4">Revenue by Category</h2>
          <div className="h-72 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categoryData} cx="50%" cy="50%" innerRadius={70} outerRadius={100} paddingAngle={3} dataKey="value">
                  {categoryData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 8 }} formatter={(v) => [typeof v === 'number' ? `${v}%` : '0%', 'Share']} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m) => (
          <div key={m.label} className="bg-white rounded-xl border p-5">
            <p className="text-sm text-slate-500">{m.label}</p>
            <p className="text-2xl font-bold text-slate-800 mt-1">{m.value}</p>
            <p className="text-sm text-green-600 font-medium mt-1">{m.change}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
