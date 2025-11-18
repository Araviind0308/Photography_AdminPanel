import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Download, Search, Filter, Package, Truck, CheckCircle, Clock, XCircle, Mail, RotateCcw, Eye, X, Send } from 'lucide-react'

const ORDERS = [
  { id: '#NL-2401', customer: 'Rohit Mehta', email: 'rohit.m@email.com', product: 'Northern Lights Canvas Print', total: 15999, status: 'Shipped', date: '2025-10-15 11:32', tracking: 'TRK123456789', address: 'Mumbai, Maharashtra' },
  { id: '#NL-2402', customer: 'Ananya Gupta', email: 'ananya.g@email.com', product: 'Mountain Landscape Print Set', total: 21999, status: 'Processing', date: '2025-10-15 10:58', tracking: null, address: 'Bengaluru, Karnataka' },
  { id: '#NL-2403', customer: 'Vikram Iyer', email: 'vikram.i@email.com', product: 'Forest Trail Photo Print', total: 17999, status: 'Delivered', date: '2025-10-14 18:21', tracking: 'TRK987654321', address: 'Chennai, Tamil Nadu' },
  { id: '#NL-2404', customer: 'Neha Sharma', email: 'neha.s@email.com', product: 'Sunset Valley Canvas', total: 12999, status: 'Pending', date: '2025-10-14 14:03', tracking: null, address: 'Delhi, NCR' },
  { id: '#NL-2405', customer: 'Arjun Patel', email: 'arjun.p@email.com', product: 'Coastal Waves Print', total: 18499, status: 'Cancelled', date: '2025-10-13 09:15', tracking: null, address: 'Ahmedabad, Gujarat' },
  { id: '#NL-2406', customer: 'Priya Desai', email: 'priya.d@email.com', product: 'Alpine Meadow Print', total: 14999, status: 'Shipped', date: '2025-10-13 16:42', tracking: 'TRK456789123', address: 'Pune, Maharashtra' },
]

function inr(v) { 
  try { 
    return new Intl.NumberFormat('en-IN', {style: 'currency', currency: 'INR', maximumFractionDigits: 0}).format(v) 
  } catch { 
    return `₹${v.toLocaleString('en-IN')}` 
  } 
}

const STATUS_OPTIONS = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled']

const StatusBadge = ({ status }) => {
  const config = {
    Delivered: { bg: 'bg-emerald-100 dark:bg-emerald-900/30', text: 'text-emerald-700 dark:text-emerald-300', icon: CheckCircle },
    Shipped: { bg: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-blue-700 dark:text-blue-300', icon: Truck },
    Processing: { bg: 'bg-amber-100 dark:bg-amber-900/30', text: 'text-amber-700 dark:text-amber-300', icon: Package },
    Pending: { bg: 'bg-gray-100 dark:bg-gray-800', text: 'text-gray-700 dark:text-gray-300', icon: Clock },
    Cancelled: { bg: 'bg-red-100 dark:bg-red-900/30', text: 'text-red-700 dark:text-red-300', icon: XCircle }
  }
  const { bg, text, icon: Icon } = config[status] || config.Pending
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${bg} ${text}`}>
      <Icon size={12} />
      {status}
    </span>
  )
}

export default function OrderManagement() {
  const [orders, setOrders] = useState(ORDERS)
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [showEmailModal, setShowEmailModal] = useState(null)
  const [notifications, setNotifications] = useState([])

  const filtered = useMemo(() => {
    return orders.filter(o => {
      const matchesSearch = o.id.toLowerCase().includes(query.toLowerCase()) || 
                           o.customer.toLowerCase().includes(query.toLowerCase()) ||
                           o.product.toLowerCase().includes(query.toLowerCase())
      const matchesStatus = statusFilter === 'All' || o.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [query, statusFilter, orders])

  const stats = useMemo(() => {
    return {
      total: orders.length,
      pending: orders.filter(o => o.status === 'Pending').length,
      processing: orders.filter(o => o.status === 'Processing').length,
      shipped: orders.filter(o => o.status === 'Shipped').length,
      delivered: orders.filter(o => o.status === 'Delivered').length,
    }
  }, [orders])

  const notify = (msg, type = 'success') => {
    const id = Date.now()
    setNotifications(prev => [...prev, { id, msg, type }])
    setTimeout(() => setNotifications(prev => prev.filter(n => n.id !== id)), 3000)
  }

  const updateStatus = (orderId, newStatus) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o))
    notify(`Order ${orderId} status updated to ${newStatus}`)
  }

  const sendEmail = (order, type) => {
    const emails = {
      confirmation: `Order Confirmation - ${order.id}`,
      tracking: `Tracking Information - ${order.tracking}`,
      delivered: `Delivery Confirmation - ${order.id}`,
      refund: `Refund Processed - ${order.id}`
    }
    notify(`${emails[type]} sent to ${order.email}`)
    setShowEmailModal(null)
  }

  const processRefund = (order) => {
    updateStatus(order.id, 'Cancelled')
    sendEmail(order, 'refund')
    notify(`Refund of ${inr(order.total)} initiated for ${order.id}`, 'success')
  }

  const exportCSV = () => {
    const headers = ['Order ID', 'Customer', 'Email', 'Product', 'Total', 'Status', 'Date', 'Tracking', 'Address']
    const rows = filtered.map(o => [o.id, o.customer, o.email, o.product, o.total, o.status, o.date, o.tracking || 'N/A', o.address])
    const csv = [headers, ...rows].map(r => r.map(c => `"${c}"`).join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `orders_${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    URL.revokeObjectURL(url)
    notify('Orders exported successfully')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-neutral-950 dark:to-neutral-900 p-6">
      {/* Notifications */}
      <div className="fixed top-4 right-4 z-50 space-y-2">
        <AnimatePresence>
          {notifications.map(n => (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100 }}
              className={`px-4 py-3 rounded-lg shadow-lg flex items-center gap-2 ${
                n.type === 'success' ? 'bg-emerald-500 text-white' : 'bg-blue-500 text-white'
              }`}
            >
              <CheckCircle size={16} />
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
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Order Management</h1>
        <p className="text-gray-600 dark:text-gray-400">Manage and process your orders efficiently</p>
      </motion.div>

      {/* Stats Cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
        {[
          { label: 'Total Orders', value: stats.total, color: 'from-purple-500 to-purple-600', icon: Package },
          { label: 'Pending', value: stats.pending, color: 'from-gray-500 to-gray-600', icon: Clock },
          { label: 'Processing', value: stats.processing, color: 'from-amber-500 to-amber-600', icon: Package },
          { label: 'Shipped', value: stats.shipped, color: 'from-blue-500 to-blue-600', icon: Truck },
          { label: 'Delivered', value: stats.delivered, color: 'from-emerald-500 to-emerald-600', icon: CheckCircle },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className={`bg-gradient-to-br ${stat.color} rounded-xl p-5 text-white shadow-lg`}
          >
            <div className="flex items-center justify-between mb-2">
              <stat.icon size={24} className="opacity-80" />
              <span className="text-3xl font-bold">{stat.value}</span>
            </div>
            <p className="text-sm opacity-90 font-medium">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Controls */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="max-w-7xl mx-auto bg-white dark:bg-neutral-900 rounded-xl shadow-lg p-6 mb-6"
      >
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-80">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search orders, customers, products..."
                className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-gray-200 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="relative">
              <Filter size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <select
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value)}
                className="pl-10 pr-8 py-2.5 text-sm rounded-lg border border-gray-200 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none cursor-pointer"
              >
                <option>All</option>
                {STATUS_OPTIONS.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <button
            onClick={exportCSV}
            className="px-4 py-2.5 rounded-lg bg-gray-900 dark:bg-white text-white dark:text-black text-sm font-medium inline-flex items-center gap-2 hover:scale-105 transition-transform"
          >
            <Download size={16} />
            Export CSV
          </button>
        </div>
      </motion.div>

      {/* Orders Table */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="max-w-7xl mx-auto bg-white dark:bg-neutral-900 rounded-xl shadow-lg overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-neutral-800">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Order</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Customer</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Product</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-neutral-800">
              {filtered.map((order, i) => (
                <motion.tr
                  key={order.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.03 }}
                  className="hover:bg-gray-50 dark:hover:bg-neutral-800/50 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="font-semibold text-gray-900 dark:text-white">{order.id}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-900 dark:text-white">{order.customer}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{order.email}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-gray-700 dark:text-gray-300 max-w-xs truncate">{order.product}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-semibold text-gray-900 dark:text-white">{inr(order.total)}</div>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={order.status} />
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-gray-600 dark:text-gray-400 text-xs">{order.date}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSelectedOrder(order)}
                        className="p-2 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 text-blue-600 dark:text-blue-400 transition-colors"
                        title="View Details"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        onClick={() => setShowEmailModal(order)}
                        className="p-2 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 text-green-600 dark:text-green-400 transition-colors"
                        title="Send Email"
                      >
                        <Mail size={16} />
                      </button>
                      {(order.status === 'Delivered' || order.status === 'Shipped') && (
                        <button
                          onClick={() => processRefund(order)}
                          className="p-2 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 text-red-600 dark:text-red-400 transition-colors"
                          title="Process Refund"
                        >
                          <RotateCcw size={16} />
                        </button>
                      )}
                    </div>
                  </td>
                </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
      </motion.div>

      {/* Order Detail Modal */}
      <AnimatePresence>
        {selectedOrder && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 flex items-center justify-center p-4"
            onClick={() => setSelectedOrder(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-neutral-900 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={e => e.stopPropagation()}
            >
              <div className="p-6 border-b border-gray-200 dark:border-neutral-800 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Order Details</h2>
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-neutral-800 rounded-lg transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
              
              <div className="p-6 space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Order ID</label>
                    <p className="text-lg font-bold text-gray-900 dark:text-white mt-1">{selectedOrder.id}</p>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Status</label>
                    <div className="mt-1">
                      <StatusBadge status={selectedOrder.status} />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Customer</label>
                  <p className="text-base font-semibold text-gray-900 dark:text-white mt-1">{selectedOrder.customer}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{selectedOrder.email}</p>
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Product</label>
                  <p className="text-base text-gray-900 dark:text-white mt-1">{selectedOrder.product}</p>
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Shipping Address</label>
                  <p className="text-base text-gray-900 dark:text-white mt-1">{selectedOrder.address}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Order Date</label>
                    <p className="text-base text-gray-900 dark:text-white mt-1">{selectedOrder.date}</p>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Total Amount</label>
                    <p className="text-xl font-bold text-gray-900 dark:text-white mt-1">{inr(selectedOrder.total)}</p>
                  </div>
                </div>

                {selectedOrder.tracking && (
                  <div>
                    <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Tracking Number</label>
                    <p className="text-base font-mono text-gray-900 dark:text-white mt-1">{selectedOrder.tracking}</p>
                  </div>
                )}

                <div>
                  <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase mb-2 block">Update Status</label>
                  <div className="flex gap-2 flex-wrap">
                    {STATUS_OPTIONS.map(status => (
                      <button
                        key={status}
                        onClick={() => updateStatus(selectedOrder.id, status)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                          selectedOrder.status === status
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 dark:bg-neutral-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-neutral-700'
                        }`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    onClick={() => {
                      sendEmail(selectedOrder, 'confirmation')
                      setSelectedOrder(null)
                    }}
                    className="flex-1 px-4 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <Mail size={18} />
                    Send Confirmation
                  </button>
                  {selectedOrder.tracking && (
                    <button
                      onClick={() => {
                        sendEmail(selectedOrder, 'tracking')
                        setSelectedOrder(null)
                      }}
                      className="flex-1 px-4 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-medium inline-flex items-center justify-center gap-2 transition-colors"
                    >
                      <Truck size={18} />
                      Send Tracking
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Email Modal */}
      <AnimatePresence>
        {showEmailModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 flex items-center justify-center p-4"
            onClick={() => setShowEmailModal(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-neutral-900 rounded-2xl shadow-2xl max-w-md w-full"
              onClick={e => e.stopPropagation()}
            >
              <div className="p-6 border-b border-gray-200 dark:border-neutral-800">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Send Email</h2>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Choose email type to send to {showEmailModal.customer}</p>
              </div>
              
              <div className="p-6 space-y-3">
                <button
                  onClick={() => sendEmail(showEmailModal, 'confirmation')}
                  className="w-full px-4 py-3 rounded-lg bg-blue-100 dark:bg-blue-900/30 hover:bg-blue-200 dark:hover:bg-blue-900/50 text-blue-700 dark:text-blue-300 font-medium inline-flex items-center gap-3 transition-colors"
                >
                  <Send size={18} />
                  <div className="text-left">
                    <div className="font-semibold">Order Confirmation</div>
                    <div className="text-xs opacity-75">Send order details and receipt</div>
                  </div>
                </button>

                {showEmailModal.tracking && (
                  <button
                    onClick={() => sendEmail(showEmailModal, 'tracking')}
                    className="w-full px-4 py-3 rounded-lg bg-green-100 dark:bg-green-900/30 hover:bg-green-200 dark:hover:bg-green-900/50 text-green-700 dark:text-green-300 font-medium inline-flex items-center gap-3 transition-colors"
                  >
                    <Truck size={18} />
                    <div className="text-left">
                      <div className="font-semibold">Tracking Information</div>
                      <div className="text-xs opacity-75">Send tracking number and delivery details</div>
                    </div>
                  </button>
                )}

                {showEmailModal.status === 'Delivered' && (
                  <button
                    onClick={() => sendEmail(showEmailModal, 'delivered')}
                    className="w-full px-4 py-3 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 hover:bg-emerald-200 dark:hover:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 font-medium inline-flex items-center gap-3 transition-colors"
                  >
                    <CheckCircle size={18} />
                    <div className="text-left">
                      <div className="font-semibold">Delivery Confirmation</div>
                      <div className="text-xs opacity-75">Confirm successful delivery</div>
                    </div>
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
