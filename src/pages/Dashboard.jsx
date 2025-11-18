import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { 
  TrendingUp, 
  TrendingDown, 
  IndianRupee, 
  ShoppingCart, 
  Users, 
  Package, 
  Eye, 
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react'
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from 'recharts'

const salesData = [
  { name: 'Jan', sales: 420000, orders: 240, customers: 200 },
  { name: 'Feb', sales: 380000, orders: 260, customers: 210 },
  { name: 'Mar', sales: 520000, orders: 320, customers: 260 },
  { name: 'Apr', sales: 610000, orders: 380, customers: 300 },
  { name: 'May', sales: 570000, orders: 350, customers: 280 },
  { name: 'Jun', sales: 650000, orders: 410, customers: 330 },
]

const categoryData = [
  { name: 'Iceland Prints', value: 45, color: '#6b7280' },
  { name: 'Norway Prints', value: 32, color: '#4b5563' },
  { name: 'Antarctica Prints', value: 28, color: '#374151' },
  { name: 'Alaska Prints', value: 18, color: '#1f2937' },
  { name: 'Other', value: 12, color: '#111827' },
]

const recentOrders = [
  { id: '#IN-2401', customer: 'Rohit Mehta', customerImage: 'https://images.unsplash.com/photo-1544006659-f0b21884ce1d?q=80&w=400&auto=format&fit=crop', amount: 15999, status: 'Shipped', date: '2025-10-15 11:32', product: 'Lava №2 – Iceland', productImage: 'https://images.unsplash.com/photo-1549887534-1541e9323c5e?q=80&w=400&auto=format&fit=crop' },
  { id: '#IN-2402', customer: 'Ananya Gupta', customerImage: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?q=80&w=400&auto=format&fit=crop', amount: 21999, status: 'Processing', date: '2025-10-15 10:58', product: 'Basalt №3 – Iceland', productImage: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=400&auto=format&fit=crop' },
  { id: '#IN-2403', customer: 'Vikram Iyer', customerImage: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=400&auto=format&fit=crop', amount: 17999, status: 'Delivered', date: '2025-10-14 18:21', product: 'A Faint Resemblance №1 – Antarctica', productImage: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?q=80&w=400&auto=format&fit=crop' },
  { id: '#IN-2404', customer: 'Neha Sharma', customerImage: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=400&auto=format&fit=crop', amount: 12999, status: 'Pending', date: '2025-10-14 14:03', product: 'Underwood №2 – Norway', productImage: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=400&auto=format&fit=crop' },
]

function formatINR(value) {
  try {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value)
  } catch {
    return `₹${value.toLocaleString('en-IN')}`
  }
}

export default function Dashboard() {
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const istTime = useMemo(() => now.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', hour12: true }), [now])

  const stats = [
    { title: 'Total Revenue', value: formatINR(2680000), change: '+12.4%', trend: 'up', icon: IndianRupee, color: 'from-gray-700 to-gray-900' },
    { title: 'Orders', value: '1,482', change: '+6.8%', trend: 'up', icon: ShoppingCart, color: 'from-gray-600 to-gray-800' },
    { title: 'Collectors', value: '3,106', change: '+9.2%', trend: 'up', icon: Users, color: 'from-gray-500 to-gray-700' },
    { title: 'Avg. Order Value', value: formatINR(18150), change: '+2.1%', trend: 'up', icon: Package, color: 'from-gray-600 to-gray-800' },
    { title: 'Conversion', value: '4.6%', change: '+0.4%', trend: 'up', icon: TrendingUp, color: 'from-gray-800 to-gray-600' },
    { title: 'Refund Rate', value: '1.1%', change: '-0.2%', trend: 'down', icon: TrendingDown, color: 'from-gray-700 to-gray-900' },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">Harshavardhan Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">Current time (IST): {istTime}</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
          <Eye size={16} />
          <span>Auto-updating</span>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <motion.div key={stat.title} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.06 }} className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-xl blur-xl" style={{ background: `linear-gradient(135deg, ${stat.color.split(' ')[1]}, ${stat.color.split(' ')[3]})` }} />
              <div className="relative bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-neutral-700 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.title}</p>
                    <p className="text-2xl font-bold mt-1">{stat.value}</p>
                    <div className="flex items-center mt-2">
                      {stat.trend === 'up' ? <ArrowUpRight className="w-4 h-4 text-green-500 mr-1" /> : <ArrowDownRight className="w-4 h-4 text-red-500 mr-1" />}
                      <span className={`text-sm font-medium ${stat.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>{stat.change}</span>
                    </div>
                  </div>
                  <div className={`p-3 rounded-lg bg-gradient-to-r ${stat.color} text-white`}>
                    <Icon size={24} />
                  </div>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-neutral-700 lg:col-span-2">
          <h3 className="text-lg font-semibold mb-4">Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis tickFormatter={(v) => `${Math.round(v/1000)}k`} />
              <Tooltip formatter={(v) => formatINR(v)} />
              <Area type="monotone" dataKey="sales" stroke="#6b7280" fill="#6b7280" fillOpacity={0.25} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-neutral-700">
          <h3 className="text-lg font-semibold mb-4">Sales by Category</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={categoryData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value">
                {categoryData.map((entry, index) => (<Cell key={`cell-${index}`} fill={entry.color} />))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Recent Orders with avatars & product thumbs */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white dark:bg-neutral-800 rounded-xl shadow-lg border border-gray-200 dark:border-neutral-700">
        <div className="p-6 border-b border-gray-200 dark:border-neutral-700">
          <h3 className="text-lg font-semibold">Recent Orders</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-neutral-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Order</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Customer</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Product</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-neutral-700">
              {recentOrders.map((o) => (
                <tr key={o.id} className="hover:bg-gray-50 dark:hover:bg-neutral-700">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-100">{o.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <img src={o.customerImage} alt={o.customer} className="h-8 w-8 rounded-full object-cover" />
                      <span className="text-sm text-gray-900 dark:text-gray-100">{o.customer}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3 max-w-xs">
                      <img src={o.productImage} alt={o.product} className="h-10 w-14 rounded object-cover" />
                      <span className="text-sm text-gray-700 dark:text-gray-300 truncate">{o.product}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100 font-medium">{formatINR(o.amount)}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      o.status === 'Delivered' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                      o.status === 'Shipped' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' :
                      o.status === 'Processing' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                      'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
                    }`}>{o.status}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{o.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  )
}



