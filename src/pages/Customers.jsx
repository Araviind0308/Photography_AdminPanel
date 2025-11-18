import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Filter, Mail, Phone, MapPin, ShoppingBag, TrendingUp, Eye, X, Calendar, Download, UserPlus, Edit } from 'lucide-react'

const CUSTOMERS = [
  { 
    id: 'C-1001', 
    name: 'Rohit Mehta', 
    email: 'rohit.mehta@example.com', 
    phone: '+91 98765 43210',
    orders: 5, 
    totalSpent: 67995,
    joinDate: '2024-08-12',
    location: 'Mumbai, Maharashtra',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop',
    lastOrder: '2025-10-15',
    recentOrders: [
      { id: '#NL-2401', product: 'Northern Lights Canvas', amount: 15999, date: '2025-10-15' },
      { id: '#NL-2398', product: 'Mountain Print', amount: 12999, date: '2025-10-10' }
    ]
  },
  { 
    id: 'C-1002', 
    name: 'Ananya Gupta', 
    email: 'ananya.gupta@example.com', 
    phone: '+91 98765 43211',
    orders: 8, 
    totalSpent: 124995,
    joinDate: '2024-06-20',
    location: 'Bengaluru, Karnataka',
    status: 'VIP',
    avatar: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?q=80&w=200&auto=format&fit=crop',
    lastOrder: '2025-10-14',
    recentOrders: [
      { id: '#NL-2402', product: 'Landscape Set', amount: 21999, date: '2025-10-14' },
      { id: '#NL-2395', product: 'Forest Print', amount: 17999, date: '2025-10-08' }
    ]
  },
  { 
    id: 'C-1003', 
    name: 'Vikram Iyer', 
    email: 'vikram.iyer@example.com', 
    phone: '+91 98765 43212',
    orders: 12, 
    totalSpent: 189990,
    joinDate: '2024-03-15',
    location: 'Chennai, Tamil Nadu',
    status: 'VIP',
    avatar: 'https://images.unsplash.com/photo-1544006659-f0b21884ce1d?q=80&w=200&auto=format&fit=crop',
    lastOrder: '2025-10-13',
    recentOrders: [
      { id: '#NL-2403', product: 'Forest Trail Print', amount: 17999, date: '2025-10-13' },
      { id: '#NL-2390', product: 'Ocean Waves', amount: 19999, date: '2025-10-05' }
    ]
  },
  { 
    id: 'C-1004', 
    name: 'Neha Sharma', 
    email: 'neha.sharma@example.com', 
    phone: '+91 98765 43213',
    orders: 2, 
    totalSpent: 25998,
    joinDate: '2025-09-01',
    location: 'Delhi, NCR',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=200&auto=format&fit=crop',
    lastOrder: '2025-10-12',
    recentOrders: [
      { id: '#NL-2404', product: 'Sunset Valley Canvas', amount: 12999, date: '2025-10-12' }
    ]
  },
  { 
    id: 'C-1005', 
    name: 'Arjun Patel', 
    email: 'arjun.patel@example.com', 
    phone: '+91 98765 43214',
    orders: 3, 
    totalSpent: 45497,
    joinDate: '2025-07-22',
    location: 'Ahmedabad, Gujarat',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop',
    lastOrder: '2025-10-11',
    recentOrders: [
      { id: '#NL-2405', product: 'Coastal Waves', amount: 18499, date: '2025-10-11' }
    ]
  },
  { 
    id: 'C-1006', 
    name: 'Priya Desai', 
    email: 'priya.desai@example.com', 
    phone: '+91 98765 43215',
    orders: 6, 
    totalSpent: 89994,
    joinDate: '2024-11-08',
    location: 'Pune, Maharashtra',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop',
    lastOrder: '2025-10-10',
    recentOrders: [
      { id: '#NL-2406', product: 'Alpine Meadow', amount: 14999, date: '2025-10-10' }
    ]
  },
]

function inr(v) { 
  try { 
    return new Intl.NumberFormat('en-IN', {style: 'currency', currency: 'INR', maximumFractionDigits: 0}).format(v) 
  } catch { 
    return `₹${v.toLocaleString('en-IN')}` 
  } 
}

const StatusBadge = ({ status }) => {
  const config = {
    VIP: { bg: 'bg-gradient-to-r from-purple-500 to-pink-500', text: 'text-white' },
    Active: { bg: 'bg-emerald-100 dark:bg-emerald-900/30', text: 'text-emerald-700 dark:text-emerald-300' },
    Inactive: { bg: 'bg-gray-100 dark:bg-gray-800', text: 'text-gray-700 dark:text-gray-300' }
  }
  const { bg, text } = config[status] || config.Active
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${bg} ${text}`}>
      {status}
    </span>
  )
}

export default function CustomerManagement() {
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [sortBy, setSortBy] = useState('Recent')
  const [selectedCustomer, setSelectedCustomer] = useState(null)
  const [viewMode, setViewMode] = useState('grid') // grid or list
  const [notifications, setNotifications] = useState([])

  const filtered = useMemo(() => {
    let result = CUSTOMERS.filter(c => {
      const matchesSearch = c.name.toLowerCase().includes(query.toLowerCase()) || 
                           c.email.toLowerCase().includes(query.toLowerCase()) ||
                           c.id.toLowerCase().includes(query.toLowerCase()) ||
                           c.location.toLowerCase().includes(query.toLowerCase())
      const matchesStatus = statusFilter === 'All' || c.status === statusFilter
      return matchesSearch && matchesStatus
    })

    if (sortBy === 'Orders') result.sort((a, b) => b.orders - a.orders)
    else if (sortBy === 'Spending') result.sort((a, b) => b.totalSpent - a.totalSpent)
    else if (sortBy === 'Name') result.sort((a, b) => a.name.localeCompare(b.name))
    else result.sort((a, b) => new Date(b.lastOrder) - new Date(a.lastOrder))

    return result
  }, [query, statusFilter, sortBy])

  const stats = useMemo(() => {
    return {
      total: CUSTOMERS.length,
      vip: CUSTOMERS.filter(c => c.status === 'VIP').length,
      totalRevenue: CUSTOMERS.reduce((sum, c) => sum + c.totalSpent, 0),
      avgOrders: (CUSTOMERS.reduce((sum, c) => sum + c.orders, 0) / CUSTOMERS.length).toFixed(1)
    }
  }, [])

  const notify = (msg) => {
    const id = Date.now()
    setNotifications(prev => [...prev, { id, msg }])
    setTimeout(() => setNotifications(prev => prev.filter(n => n.id !== id)), 3000)
  }

  const exportCSV = () => {
    const headers = ['ID', 'Name', 'Email', 'Phone', 'Orders', 'Total Spent', 'Join Date', 'Location', 'Status']
    const rows = filtered.map(c => [c.id, c.name, c.email, c.phone, c.orders, c.totalSpent, c.joinDate, c.location, c.status])
    const csv = [headers, ...rows].map(r => r.map(c => `"${c}"`).join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `customers_${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    URL.revokeObjectURL(url)
    notify('Customer data exported successfully')
  }

  const sendEmail = (customer) => {
    notify(`Email sent to ${customer.name}`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-neutral-950 dark:via-blue-950/20 dark:to-neutral-900 p-6">
      {/* Notifications */}
      <div className="fixed top-4 right-4 z-50 space-y-2">
        <AnimatePresence>
          {notifications.map(n => (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100 }}
              className="px-4 py-3 rounded-lg shadow-lg bg-emerald-500 text-white flex items-center gap-2"
            >
              <ShoppingBag size={16} />
              <span className="text-sm font-medium">{n.msg}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto mb-8"
      >
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-2">Customer Management</h1>
        <p className="text-gray-600 dark:text-gray-400">Manage your customer relationships and insights</p>
      </motion.div>

      {/* Stats */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total Customers', value: stats.total, icon: UserPlus, color: 'from-blue-500 to-cyan-500' },
          { label: 'VIP Customers', value: stats.vip, icon: TrendingUp, color: 'from-purple-500 to-pink-500' },
          { label: 'Total Revenue', value: inr(stats.totalRevenue), icon: ShoppingBag, color: 'from-emerald-500 to-teal-500' },
          { label: 'Avg Orders', value: stats.avgOrders, icon: Calendar, color: 'from-orange-500 to-red-500' },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className={`bg-gradient-to-br ${stat.color} rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-shadow`}
          >
            <div className="flex items-center justify-between mb-3">
              <stat.icon size={28} className="opacity-90" />
              <span className="text-3xl font-bold">{stat.value}</span>
            </div>
            <p className="text-sm font-medium opacity-90">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Controls */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="max-w-7xl mx-auto bg-white dark:bg-neutral-900 rounded-2xl shadow-xl p-6 mb-6"
      >
        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
          <div className="flex items-center gap-3 w-full lg:w-auto">
            <div className="relative flex-1 lg:w-96">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search customers by name, email, location..."
                className="w-full pl-10 pr-4 py-3 text-sm rounded-xl border-2 border-gray-200 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-800 focus:outline-none focus:border-blue-500 transition-colors"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-3 w-full lg:w-auto">
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="px-4 py-3 text-sm rounded-xl border-2 border-gray-200 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-800 focus:outline-none focus:border-blue-500 cursor-pointer"
            >
              <option>All</option>
              <option>Active</option>
              <option>VIP</option>
              <option>Inactive</option>
            </select>
            
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="px-4 py-3 text-sm rounded-xl border-2 border-gray-200 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-800 focus:outline-none focus:border-blue-500 cursor-pointer"
            >
              <option>Recent</option>
              <option>Name</option>
              <option>Orders</option>
              <option>Spending</option>
            </select>

            <button
              onClick={exportCSV}
              className="px-4 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-sm font-medium inline-flex items-center gap-2 transition-all hover:scale-105 shadow-lg"
            >
              <Download size={16} />
              Export
            </button>
          </div>
        </div>
      </motion.div>

      {/* Customer Grid */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="max-w-7xl mx-auto"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filtered.map((customer, i) => (
            <motion.div
              key={customer.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className="group relative bg-white dark:bg-neutral-900 rounded-2xl shadow-lg hover:shadow-2xl transition-all overflow-hidden border border-gray-100 dark:border-neutral-800"
            >
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="relative p-6">
                {/* Header */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="relative">
                    <img 
                      src={customer.avatar} 
                      alt={customer.name} 
                      className="h-16 w-16 rounded-2xl object-cover ring-4 ring-white dark:ring-neutral-800 shadow-lg"
                    />
                    {customer.status === 'VIP' && (
                      <div className="absolute -top-1 -right-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold px-2 py-0.5 rounded-full shadow-lg">
                        VIP
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-1">
                      <div>
                        <h3 className="font-bold text-lg text-gray-900 dark:text-white">{customer.name}</h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400 font-mono">{customer.id}</p>
                      </div>
                      <StatusBadge status={customer.status} />
                    </div>
                  </div>
                </div>

                {/* Info Grid */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <Mail size={14} className="text-blue-500" />
                    <span className="truncate">{customer.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <Phone size={14} className="text-green-500" />
                    <span>{customer.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <MapPin size={14} className="text-red-500" />
                    <span>{customer.location}</span>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-3">
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Total Orders</p>
                    <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{customer.orders}</p>
                  </div>
                  <div className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 rounded-xl p-3">
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Total Spent</p>
                    <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">{inr(customer.totalSpent)}</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <button
                    onClick={() => setSelectedCustomer(customer)}
                    className="flex-1 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-all hover:scale-105 shadow-lg"
                  >
                    <Eye size={14} />
                    View Details
                  </button>
                  <button
                    onClick={() => sendEmail(customer)}
                    className="px-4 py-2.5 rounded-xl bg-gray-100 dark:bg-neutral-800 hover:bg-gray-200 dark:hover:bg-neutral-700 text-gray-700 dark:text-gray-300 transition-colors"
                    title="Send Email"
                  >
                    <Mail size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Customer Detail Modal */}
      <AnimatePresence>
        {selectedCustomer && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 flex items-center justify-center p-4"
            onClick={() => setSelectedCustomer(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-neutral-900 rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
              onClick={e => e.stopPropagation()}
            >
              {/* Header */}
              <div className="relative p-8 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
                <button
                  onClick={() => setSelectedCustomer(null)}
                  className="absolute top-4 right-4 p-2 hover:bg-white/20 rounded-lg transition-colors"
                >
                  <X size={20} />
                </button>
                
                <div className="flex items-center gap-6">
                  <img 
                    src={selectedCustomer.avatar} 
                    alt={selectedCustomer.name} 
                    className="h-24 w-24 rounded-3xl object-cover ring-4 ring-white/30 shadow-2xl"
                  />
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h2 className="text-3xl font-bold">{selectedCustomer.name}</h2>
                      <StatusBadge status={selectedCustomer.status} />
                    </div>
                    <p className="text-blue-100 mb-1">{selectedCustomer.email}</p>
                    <p className="text-blue-100 text-sm">{selectedCustomer.phone}</p>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 space-y-6">
                {/* Quick Stats */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl p-4 text-center">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Orders</p>
                    <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{selectedCustomer.orders}</p>
                  </div>
                  <div className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 rounded-2xl p-4 text-center">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Spent</p>
                    <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{inr(selectedCustomer.totalSpent)}</p>
                  </div>
                  <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl p-4 text-center">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Avg Order</p>
                    <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">{inr(selectedCustomer.totalSpent / selectedCustomer.orders)}</p>
                  </div>
                </div>

                {/* Details */}
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Location</label>
                    <p className="text-base text-gray-900 dark:text-white mt-1 flex items-center gap-2">
                      <MapPin size={16} className="text-red-500" />
                      {selectedCustomer.location}
                    </p>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">Customer Since</label>
                    <p className="text-base text-gray-900 dark:text-white mt-1 flex items-center gap-2">
                      <Calendar size={16} className="text-blue-500" />
                      {new Date(selectedCustomer.joinDate).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>
                  </div>
                </div>

                {/* Recent Orders */}
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                    <ShoppingBag size={20} className="text-blue-600" />
                    Recent Orders
                  </h3>
                  <div className="space-y-3">
                    {selectedCustomer.recentOrders.map(order => (
                      <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-neutral-800 rounded-xl">
                        <div>
                          <p className="font-semibold text-gray-900 dark:text-white">{order.id}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{order.product}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">{order.date}</p>
                        </div>
                        <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">{inr(order.amount)}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-4">
                  <button
                    onClick={() => sendEmail(selectedCustomer)}
                    className="flex-1 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium inline-flex items-center justify-center gap-2 transition-all hover:scale-105 shadow-lg"
                  >
                    <Mail size={18} />
                    Send Email
                  </button>
                  <button
                    className="flex-1 px-6 py-3 rounded-xl bg-gray-100 dark:bg-neutral-800 hover:bg-gray-200 dark:hover:bg-neutral-700 text-gray-900 dark:text-white font-medium inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <Edit size={18} />
                    Edit Profile
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}