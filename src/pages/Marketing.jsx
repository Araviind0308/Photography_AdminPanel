import { motion } from 'framer-motion'
import { 
  Megaphone, 
  Plus, 
  Search, 
  Filter,
  Calendar,
  DollarSign,
  Users,
  Mail,
  MessageSquare,
  Target,
  TrendingUp,
  Edit,
  Trash2,
  Eye,
  Send,
  Copy,
  ExternalLink
} from 'lucide-react'
import { useState } from 'react'

const campaigns = [
  {
    id: 1,
    name: 'Summer Sale 2024',
    type: 'Email',
    status: 'Active',
    sent: 12500,
    opened: 3750,
    clicked: 750,
    converted: 150,
    revenue: 18750,
    startDate: '2024-06-01',
    endDate: '2024-08-31'
  },
  {
    id: 2,
    name: 'New Product Launch',
    type: 'SMS',
    status: 'Active',
    sent: 8500,
    opened: 6800,
    clicked: 1360,
    converted: 204,
    revenue: 25500,
    startDate: '2024-07-15',
    endDate: '2024-09-15'
  },
  {
    id: 3,
    name: 'Black Friday Prep',
    type: 'Email',
    status: 'Scheduled',
    sent: 0,
    opened: 0,
    clicked: 0,
    converted: 0,
    revenue: 0,
    startDate: '2024-11-20',
    endDate: '2024-11-30'
  },
  {
    id: 4,
    name: 'Customer Retention',
    type: 'Email',
    status: 'Completed',
    sent: 20000,
    opened: 6000,
    clicked: 1200,
    converted: 240,
    revenue: 30000,
    startDate: '2024-05-01',
    endDate: '2024-05-31'
  }
]

const coupons = [
  {
    id: 1,
    code: 'SUMMER20',
    type: 'Percentage',
    value: 20,
    usage: 150,
    limit: 500,
    status: 'Active',
    expires: '2024-08-31'
  },
  {
    id: 2,
    code: 'WELCOME10',
    type: 'Fixed',
    value: 10,
    usage: 75,
    limit: 200,
    status: 'Active',
    expires: '2024-12-31'
  },
  {
    id: 3,
    code: 'FLASH50',
    type: 'Percentage',
    value: 50,
    usage: 25,
    limit: 50,
    status: 'Expired',
    expires: '2024-07-31'
  }
]

const emailTemplates = [
  {
    id: 1,
    name: 'Welcome Email',
    subject: 'Welcome to our store!',
    opens: 85.2,
    clicks: 12.5,
    conversions: 3.2
  },
  {
    id: 2,
    name: 'Abandoned Cart',
    subject: 'Don\'t forget your items',
    opens: 45.8,
    clicks: 18.3,
    conversions: 8.7
  },
  {
    id: 3,
    name: 'Order Confirmation',
    subject: 'Your order is confirmed',
    opens: 92.1,
    clicks: 5.2,
    conversions: 0.8
  }
]

export default function Marketing() {
  const [activeTab, setActiveTab] = useState('campaigns')

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'Scheduled': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      case 'Completed': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
      case 'Expired': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const getTypeIcon = (type) => {
    switch (type) {
      case 'Email': return <Mail size={16} />
      case 'SMS': return <MessageSquare size={16} />
      default: return <Megaphone size={16} />
    }
  }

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
            Marketing Tools
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage campaigns, coupons, and customer communications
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
            <span>New Campaign</span>
          </button>
        </div>
      </motion.div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-gray-100 dark:bg-neutral-800 p-1 rounded-lg">
        {[
          { id: 'campaigns', label: 'Campaigns', icon: Megaphone },
          { id: 'coupons', label: 'Coupons', icon: DollarSign },
          { id: 'templates', label: 'Templates', icon: Mail }
        ].map((tab) => {
          const Icon = tab.icon
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all ${
                activeTab === tab.id
                  ? 'bg-white dark:bg-neutral-700 text-blue-600 shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
              }`}
            >
              <Icon size={16} />
              <span>{tab.label}</span>
            </button>
          )
        })}
      </div>

      {/* Campaigns Tab */}
      {activeTab === 'campaigns' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Campaign Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { title: 'Total Campaigns', value: '12', change: '+2', icon: Megaphone, color: 'from-gray-600 to-gray-800' },
              { title: 'Active Campaigns', value: '4', change: '+1', icon: Target, color: 'from-gray-700 to-gray-900' },
              { title: 'Total Sent', value: '39K', change: '+5.2K', icon: Send, color: 'from-gray-500 to-gray-700' },
              { title: 'Total Revenue', value: '€74.2K', change: '+€12.5K', icon: TrendingUp, color: 'from-gray-800 to-gray-600' }
            ].map((stat, index) => {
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

          {/* Campaigns Table */}
          <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-lg border border-gray-200 dark:border-neutral-700">
            <div className="p-6 border-b border-gray-200 dark:border-neutral-700">
              <h3 className="text-lg font-semibold">Campaigns</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-neutral-700">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Campaign</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Type</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Sent</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Open Rate</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Revenue</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-neutral-700">
                  {campaigns.map((campaign) => (
                    <tr key={campaign.id} className="hover:bg-gray-50 dark:hover:bg-neutral-700">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900 dark:text-gray-100">{campaign.name}</div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">{campaign.startDate} - {campaign.endDate}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center text-sm text-gray-900 dark:text-gray-100">
                          {getTypeIcon(campaign.type)}
                          <span className="ml-2">{campaign.type}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(campaign.status)}`}>
                          {campaign.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">{campaign.sent.toLocaleString()}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">
                        {campaign.sent > 0 ? ((campaign.opened / campaign.sent) * 100).toFixed(1) : 0}%
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-100">
                        ${campaign.revenue.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center space-x-2">
                          <button className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300">
                            <Eye size={16} />
                          </button>
                          <button className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200">
                            <Edit size={16} />
                          </button>
                          <button className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      )}

      {/* Coupons Tab */}
      {activeTab === 'coupons' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold">Coupon Codes</h3>
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Plus size={16} />
              <span>Create Coupon</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coupons.map((coupon) => (
              <motion.div
                key={coupon.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-neutral-700 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <DollarSign size={20} className="text-green-500" />
                    <span className="font-mono text-lg font-bold">{coupon.code}</span>
                  </div>
                  <button 
                    onClick={() => navigator.clipboard.writeText(coupon.code)}
                    className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                  >
                    <Copy size={16} />
                  </button>
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Type</span>
                    <span className="text-sm font-medium">{coupon.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Value</span>
                    <span className="text-sm font-medium">
                      {coupon.type === 'Percentage' ? `${coupon.value}%` : `$${coupon.value}`}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Usage</span>
                    <span className="text-sm font-medium">{coupon.usage}/{coupon.limit}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Status</span>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(coupon.status)}`}>
                      {coupon.status}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Expires</span>
                    <span className="text-sm font-medium">{coupon.expires}</span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-neutral-700">
                  <div className="w-full bg-gray-200 dark:bg-neutral-700 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(coupon.usage / coupon.limit) * 100}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {((coupon.usage / coupon.limit) * 100).toFixed(1)}% used
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Templates Tab */}
      {activeTab === 'templates' && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold">Email Templates</h3>
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Plus size={16} />
              <span>Create Template</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {emailTemplates.map((template) => (
              <motion.div
                key={template.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-neutral-700 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Mail size={20} className="text-blue-500" />
                    <span className="font-semibold">{template.name}</span>
                  </div>
                  <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                    <ExternalLink size={16} />
                  </button>
                </div>
                
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{template.subject}</p>
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Open Rate</span>
                    <span className="text-sm font-medium text-green-600">{template.opens}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Click Rate</span>
                    <span className="text-sm font-medium text-blue-600">{template.clicks}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Conversion</span>
                    <span className="text-sm font-medium text-purple-600">{template.conversions}%</span>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-neutral-700">
                  <div className="flex space-x-2">
                    <button className="flex-1 px-3 py-2 text-sm bg-gray-100 dark:bg-neutral-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-neutral-600 transition-colors">
                      Edit
                    </button>
                    <button className="flex-1 px-3 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                      Use
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  )
}
