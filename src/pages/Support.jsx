import { motion } from 'framer-motion'
import { 
  MessageCircle, 
  Phone, 
  Mail, 
  Clock, 
  User, 
  Search, 
  Filter,
  Plus,
  CheckCircle,
  AlertCircle,
  XCircle,
  MessageSquare,
  Send,
  FileText,
  Download,
  Star,
  ThumbsUp,
  ThumbsDown,
  MoreVertical,
  ExternalLink
} from 'lucide-react'
import { useState } from 'react'

const tickets = [
  {
    id: 'T-001',
    customer: 'John Doe',
    email: 'john@example.com',
    subject: 'Order not delivered',
    priority: 'High',
    status: 'Open',
    category: 'Order Issue',
    assignedTo: 'Sarah Wilson',
    createdAt: '2024-01-15 10:30',
    lastActivity: '2 hours ago',
    messages: 3
  },
  {
    id: 'T-002',
    customer: 'Jane Smith',
    email: 'jane@example.com',
    subject: 'Product defect',
    priority: 'Medium',
    status: 'In Progress',
    category: 'Product Issue',
    assignedTo: 'Mike Johnson',
    createdAt: '2024-01-15 09:15',
    lastActivity: '1 hour ago',
    messages: 5
  },
  {
    id: 'T-003',
    customer: 'Bob Johnson',
    email: 'bob@example.com',
    subject: 'Refund request',
    priority: 'Low',
    status: 'Resolved',
    category: 'Refund',
    assignedTo: 'Sarah Wilson',
    createdAt: '2024-01-14 16:45',
    lastActivity: '1 day ago',
    messages: 2
  },
  {
    id: 'T-004',
    customer: 'Alice Brown',
    email: 'alice@example.com',
    subject: 'Account access issue',
    priority: 'High',
    status: 'Open',
    category: 'Account',
    assignedTo: 'Unassigned',
    createdAt: '2024-01-15 14:20',
    lastActivity: '30 minutes ago',
    messages: 1
  },
  {
    id: 'T-005',
    customer: 'Charlie Wilson',
    email: 'charlie@example.com',
    subject: 'Billing question',
    priority: 'Medium',
    status: 'Closed',
    category: 'Billing',
    assignedTo: 'Mike Johnson',
    createdAt: '2024-01-13 11:30',
    lastActivity: '2 days ago',
    messages: 4
  }
]

const supportStats = [
  {
    title: 'Total Tickets',
    value: '1,247',
    change: '+8.2%',
    icon: MessageCircle,
    color: 'from-gray-600 to-gray-800'
  },
  {
    title: 'Open Tickets',
    value: '23',
    change: '-12.5%',
    icon: AlertCircle,
    color: 'from-gray-500 to-gray-700'
  },
  {
    title: 'Resolved Today',
    value: '15',
    change: '+25%',
    icon: CheckCircle,
    color: 'from-gray-700 to-gray-900'
  },
  {
    title: 'Avg Response Time',
    value: '2.4h',
    change: '-18%',
    icon: Clock,
    color: 'from-gray-800 to-gray-600'
  }
]

const quickActions = [
  { title: 'Create Ticket', icon: Plus, color: 'bg-blue-500' },
  { title: 'View Reports', icon: FileText, color: 'bg-green-500' },
  { title: 'Export Data', icon: Download, color: 'bg-purple-500' },
  { title: 'Settings', icon: MoreVertical, color: 'bg-gray-500' }
]

const recentMessages = [
  {
    id: 1,
    customer: 'John Doe',
    message: 'Hi, I haven\'t received my order yet. It was supposed to arrive yesterday.',
    time: '2 hours ago',
    type: 'customer'
  },
  {
    id: 2,
    customer: 'Sarah Wilson',
    message: 'I apologize for the delay. Let me check the tracking information for you.',
    time: '1 hour ago',
    type: 'agent'
  },
  {
    id: 3,
    customer: 'Jane Smith',
    message: 'The product I received has a defect. Can I get a replacement?',
    time: '3 hours ago',
    type: 'customer'
  }
]

export default function Support() {
  const [selectedTicket, setSelectedTicket] = useState(null)
  const [filter, setFilter] = useState('all')
  const [newMessage, setNewMessage] = useState('')

  const getStatusColor = (status) => {
    switch (status) {
      case 'Open': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      case 'In Progress': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'Resolved': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'Closed': return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      case 'Medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'Low': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const filteredTickets = tickets.filter(ticket => {
    if (filter === 'all') return true
    return ticket.status.toLowerCase().replace(' ', '') === filter
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
            Customer Support
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage customer tickets and support requests
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-neutral-800 rounded-lg hover:bg-gray-200 dark:hover:bg-neutral-700 transition-colors">
            <Search size={16} />
            <span>Search</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-neutral-800 rounded-lg hover:bg-gray-200 dark:hover:bg-neutral-700 transition-colors">
            <Filter size={16} />
            <span>Filter</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <Plus size={16} />
            <span>New Ticket</span>
          </button>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {supportStats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-neutral-700"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.title}</p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                  <p className="text-sm text-green-500 mt-1">{stat.change}</p>
                </div>
                <div className={`p-3 rounded-lg bg-gradient-to-r ${stat.color} text-white`}>
                  <Icon size={24} />
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Tickets List */}
        <div className="lg:col-span-3 space-y-4">
          {/* Filter Tabs */}
          <div className="flex space-x-1 bg-gray-100 dark:bg-neutral-800 p-1 rounded-lg">
            {[
              { id: 'all', label: 'All Tickets', count: tickets.length },
              { id: 'open', label: 'Open', count: tickets.filter(t => t.status === 'Open').length },
              { id: 'inprogress', label: 'In Progress', count: tickets.filter(t => t.status === 'In Progress').length },
              { id: 'resolved', label: 'Resolved', count: tickets.filter(t => t.status === 'Resolved').length }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all ${
                  filter === tab.id
                    ? 'bg-white dark:bg-neutral-700 text-blue-600 shadow-sm'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                }`}
              >
                <span>{tab.label}</span>
                <span className="bg-gray-200 dark:bg-neutral-600 text-xs px-2 py-1 rounded-full">
                  {tab.count}
                </span>
              </button>
            ))}
          </div>

          {/* Tickets Table */}
          <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-lg border border-gray-200 dark:border-neutral-700">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-neutral-700">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Ticket</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Customer</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Subject</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Priority</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Assigned To</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-neutral-700">
                  {filteredTickets.map((ticket) => (
                    <tr key={ticket.id} className="hover:bg-gray-50 dark:hover:bg-neutral-700">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900 dark:text-gray-100">{ticket.id}</div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">{ticket.createdAt}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900 dark:text-gray-100">{ticket.customer}</div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">{ticket.email}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900 dark:text-gray-100 max-w-xs truncate">{ticket.subject}</div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">{ticket.category}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(ticket.priority)}`}>
                          {ticket.priority}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(ticket.status)}`}>
                          {ticket.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">
                        {ticket.assignedTo}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center space-x-2">
                          <button 
                            onClick={() => setSelectedTicket(ticket)}
                            className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                          >
                            <MessageSquare size={16} />
                          </button>
                          <button className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200">
                            <MoreVertical size={16} />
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

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-neutral-700"
          >
            <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
            <div className="space-y-2">
              {quickActions.map((action, index) => {
                const Icon = action.icon
                return (
                  <button
                    key={action.title}
                    className="w-full flex items-center gap-3 p-3 text-left hover:bg-gray-50 dark:hover:bg-neutral-700 rounded-lg transition-colors"
                  >
                    <div className={`p-2 rounded-lg ${action.color} text-white`}>
                      <Icon size={16} />
                    </div>
                    <span className="text-sm font-medium">{action.title}</span>
                  </button>
                )
              })}
            </div>
          </motion.div>

          {/* Recent Messages */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-neutral-700"
          >
            <h3 className="text-lg font-semibold mb-4">Recent Messages</h3>
            <div className="space-y-3">
              {recentMessages.map((message) => (
                <div key={message.id} className="p-3 bg-gray-50 dark:bg-neutral-700 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                      {message.customer}
                    </span>
                    <span className="text-xs text-gray-500">{message.time}</span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                    {message.message}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className={`text-xs px-2 py-1 rounded ${
                      message.type === 'customer' 
                        ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
                        : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                    }`}>
                      {message.type === 'customer' ? 'Customer' : 'Agent'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Ticket Detail Modal */}
      {selectedTicket && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white dark:bg-neutral-800 rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
          >
            <div className="p-6 border-b border-gray-200 dark:border-neutral-700">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold">{selectedTicket.subject}</h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {selectedTicket.id} • {selectedTicket.customer} • {selectedTicket.createdAt}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedTicket(null)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-neutral-700 rounded-lg"
                >
                  <XCircle size={20} />
                </button>
              </div>
            </div>
            
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-4">
                <span className={`px-3 py-1 text-sm font-semibold rounded-full ${getStatusColor(selectedTicket.status)}`}>
                  {selectedTicket.status}
                </span>
                <span className={`px-3 py-1 text-sm font-semibold rounded-full ${getPriorityColor(selectedTicket.priority)}`}>
                  {selectedTicket.priority}
                </span>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {selectedTicket.messages} messages
                </span>
              </div>

              <div className="border border-gray-200 dark:border-neutral-700 rounded-lg p-4">
                <p className="text-gray-600 dark:text-gray-400">
                  Hi, I'm having an issue with my recent order. The product arrived damaged and I would like to request a replacement or refund. Please let me know what steps I need to take.
                </p>
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Type your response..."
                  className="flex-1 px-4 py-2 border border-gray-300 dark:border-neutral-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  <Send size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}
