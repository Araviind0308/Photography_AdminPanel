import { motion } from 'framer-motion'
import { 
  BarChart3, 
  TrendingUp, 
  Download, 
  Filter,
  Calendar,
  DollarSign,
  ShoppingCart,
  Users,
  Eye,
  Star
} from 'lucide-react'
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  BarChart, 
  Bar,
  ComposedChart
} from 'recharts'

const salesData = [
  { name: 'Jan', sales: 4000, orders: 240, customers: 200, conversion: 2.4 },
  { name: 'Feb', sales: 3000, orders: 139, customers: 180, conversion: 1.9 },
  { name: 'Mar', sales: 2000, orders: 980, customers: 300, conversion: 3.2 },
  { name: 'Apr', sales: 2780, orders: 390, customers: 250, conversion: 2.8 },
  { name: 'May', sales: 1890, orders: 480, customers: 220, conversion: 2.1 },
  { name: 'Jun', sales: 2390, orders: 380, customers: 280, conversion: 2.6 },
  { name: 'Jul', sales: 3490, orders: 430, customers: 320, conversion: 3.1 },
  { name: 'Aug', sales: 4200, orders: 520, customers: 380, conversion: 3.4 },
  { name: 'Sep', sales: 3800, orders: 450, customers: 350, conversion: 3.0 },
  { name: 'Oct', sales: 4600, orders: 580, customers: 420, conversion: 3.6 },
  { name: 'Nov', sales: 5200, orders: 650, customers: 480, conversion: 3.8 },
  { name: 'Dec', sales: 6100, orders: 720, customers: 550, conversion: 4.1 },
]

const categoryData = [
  { name: 'Iceland Prints', value: 450, color: '#6b7280', revenue: 32000 },
  { name: 'Norway Prints', value: 320, color: '#4b5563', revenue: 25000 },
  { name: 'Antarctica Prints', value: 280, color: '#374151', revenue: 22000 },
  { name: 'Alaska Prints', value: 180, color: '#1f2937', revenue: 15000 },
  { name: 'Other Countries', value: 120, color: '#111827', revenue: 8000 },
]

const topProducts = [
  { name: 'Lava №2 – Iceland', sales: 45, revenue: 4500, rating: 4.8 },
  { name: 'A Faint Resemblance №1 – Antarctica', sales: 52, revenue: 7800, rating: 4.7 },
  { name: 'Basalt №3 – Iceland', sales: 38, revenue: 4560, rating: 4.9 },
  { name: 'Ghostly Waves №1 – Alaska', sales: 41, revenue: 5330, rating: 4.8 },
  { name: 'When Winter Meets Summer №1 – Norway', sales: 29, revenue: 3190, rating: 4.6 },
]

const metrics = [
  {
    title: 'Total Revenue',
    value: '€89,450',
    change: '+18.5%',
    trend: 'up',
    icon: DollarSign,
    color: 'from-gray-700 to-gray-900'
  },
  {
    title: 'Print Orders',
    value: '1,247',
    change: '+12.3%',
    trend: 'up',
    icon: ShoppingCart,
    color: 'from-gray-600 to-gray-800'
  },
  {
    title: 'Art Collectors',
    value: '2,834',
    change: '+8.7%',
    trend: 'up',
    icon: Users,
    color: 'from-gray-500 to-gray-700'
  },
  {
    title: 'Conversion Rate',
    value: '4.2%',
    change: '+0.8%',
    trend: 'up',
    icon: TrendingUp,
    color: 'from-gray-800 to-gray-600'
  },
  {
    title: 'Average Order Value',
    value: '€71.75',
    change: '+5.2%',
    trend: 'up',
    icon: BarChart3,
    color: 'from-gray-600 to-gray-800'
  },
  {
    title: 'Page Views',
    value: '45.2K',
    change: '+22.1%',
    trend: 'up',
    icon: Eye,
    color: 'from-gray-700 to-gray-900'
  }
]

export default function Analytics() {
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
            Analytics & Reports
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Comprehensive insights into your fine art print business performance
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-neutral-800 rounded-lg hover:bg-gray-200 dark:hover:bg-neutral-700 transition-colors">
            <Calendar size={16} />
            <span>Last 12 months</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-neutral-800 rounded-lg hover:bg-gray-200 dark:hover:bg-neutral-700 transition-colors">
            <Filter size={16} />
            <span>Filter</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <Download size={16} />
            <span>Export</span>
          </button>
        </div>
      </motion.div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {metrics.map((metric, index) => {
          const Icon = metric.icon
          return (
            <motion.div
              key={metric.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-xl blur-xl"
                   style={{ background: `linear-gradient(135deg, ${metric.color.split(' ')[1]}, ${metric.color.split(' ')[3]})` }} />
              <div className="relative bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-neutral-700 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{metric.title}</p>
                    <p className="text-2xl font-bold mt-1">{metric.value}</p>
                    <div className="flex items-center mt-2">
                      <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                      <span className="text-sm font-medium text-green-500">{metric.change}</span>
                    </div>
                  </div>
                  <div className={`p-3 rounded-lg bg-gradient-to-r ${metric.color} text-white`}>
                    <Icon size={24} />
                  </div>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue & Orders Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-neutral-700"
        >
          <h3 className="text-lg font-semibold mb-4">Revenue & Orders Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <ComposedChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Area yAxisId="left" type="monotone" dataKey="sales" fill="#8884d8" fillOpacity={0.3} stroke="#8884d8" />
              <Bar yAxisId="right" dataKey="orders" fill="#82ca9d" />
            </ComposedChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Category Distribution */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-neutral-700"
        >
          <h3 className="text-lg font-semibold mb-4">Revenue by Category</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value, name) => [`$${value.toLocaleString()}`, 'Revenue']} />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Conversion Rate Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-neutral-700"
      >
        <h3 className="text-lg font-semibold mb-4">Conversion Rate Over Time</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={salesData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip formatter={(value) => [`${value}%`, 'Conversion Rate']} />
            <Line type="monotone" dataKey="conversion" stroke="#8884d8" strokeWidth={3} dot={{ fill: '#8884d8', strokeWidth: 2, r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Top Products */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-neutral-800 rounded-xl shadow-lg border border-gray-200 dark:border-neutral-700"
      >
        <div className="p-6 border-b border-gray-200 dark:border-neutral-700">
          <h3 className="text-lg font-semibold">Top Performing Products</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-neutral-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Product</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Sales</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Revenue</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Rating</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-neutral-700">
              {topProducts.map((product, index) => (
                <tr key={product.name} className="hover:bg-gray-50 dark:hover:bg-neutral-700">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                        {index + 1}
                      </div>
                      <div className="ml-3">
                        <div className="text-sm font-medium text-gray-900 dark:text-gray-100">{product.name}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100 font-medium">{product.sales.toLocaleString()}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100 font-medium">${product.revenue.toLocaleString()}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="ml-1 text-sm text-gray-900 dark:text-gray-100">{product.rating}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  )
}
