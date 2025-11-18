import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Star, 
  Filter,
  Search,
  MoreVertical,
  Check,
  X,
  Flag,
  Reply,
  ThumbsUp,
  Eye,
  MessageCircle,
  AlertTriangle,
  TrendingUp,
  Image as ImageIcon,
  Send,
  Edit,
  Trash2
} from 'lucide-react'

const REVIEWS = [
  {
    id: 1,
    product: 'Northern Lights Canvas Print',
    customer: 'Rohit Mehta',
    email: 'rohit.m@example.com',
    rating: 5,
    title: 'Absolutely Stunning!',
    comment: 'This print exceeded my expectations! The colors are vibrant and the quality is exceptional. It has become the centerpiece of my living room. Highly recommend!',
    date: '2025-10-15',
    status: 'Published',
    verified: true,
    helpful: 24,
    images: 3,
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 2,
    product: 'Mountain Landscape Print Set',
    customer: 'Ananya Gupta',
    email: 'ananya.g@example.com',
    rating: 4,
    title: 'Beautiful but packaging needs improvement',
    comment: 'The prints are gorgeous and the quality is great. However, the packaging was a bit flimsy and one corner got slightly bent during shipping. Still very happy with the purchase overall!',
    date: '2025-10-14',
    status: 'Published',
    verified: true,
    helpful: 18,
    images: 2,
    avatar: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 3,
    product: 'Forest Trail Photo Print',
    customer: 'Vikram Iyer',
    email: 'vikram.i@example.com',
    rating: 5,
    title: 'Perfect for my office!',
    comment: 'Excellent quality print with amazing detail. The calming forest scene is perfect for my home office. Frame quality is also top-notch. Will definitely order more!',
    date: '2025-10-13',
    status: 'Pending',
    verified: false,
    helpful: 0,
    images: 1,
    avatar: 'https://images.unsplash.com/photo-1544006659-f0b21884ce1d?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 4,
    product: 'Coastal Waves Print',
    customer: 'Neha Sharma',
    email: 'neha.s@example.com',
    rating: 2,
    title: 'Not as described',
    comment: 'The print quality is okay but the colors look different from the website photos. The blue tones are much darker in person. A bit disappointed for the price.',
    date: '2025-10-12',
    status: 'Flagged',
    verified: true,
    helpful: 5,
    images: 2,
    avatar: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 5,
    product: 'Alpine Meadow Print',
    customer: 'Arjun Patel',
    email: 'arjun.p@example.com',
    rating: 5,
    title: 'Incredible detail and quality',
    comment: 'The level of detail in this print is remarkable. You can see every flower in the meadow! Fast shipping and excellent customer service. Love supporting this business!',
    date: '2025-10-11',
    status: 'Published',
    verified: true,
    helpful: 31,
    images: 4,
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 6,
    product: 'Sunset Valley Canvas',
    customer: 'Priya Desai',
    email: 'priya.d@example.com',
    rating: 5,
    title: 'Best purchase this year!',
    comment: 'This canvas is absolutely breathtaking. The sunset colors are so warm and inviting. Everyone who visits compliments it. Worth every rupee!',
    date: '2025-10-10',
    status: 'Published',
    verified: true,
    helpful: 27,
    images: 2,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 7,
    product: 'Ocean Depths Print',
    customer: 'Karan Singh',
    email: 'karan.s@example.com',
    rating: 3,
    title: 'Average quality',
    comment: 'The print is decent but nothing special. Expected more depth in the colors based on the reviews. It is okay for the price I guess.',
    date: '2025-10-09',
    status: 'Pending',
    verified: true,
    helpful: 2,
    images: 0,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop'
  },
]

const STATS = [
  { title: 'Total Reviews', value: '847', change: '+12.5%', icon: MessageCircle, color: 'from-blue-500 to-cyan-500' },
  { title: 'Average Rating', value: '4.6', change: '+0.3', icon: Star, color: 'from-amber-500 to-yellow-500' },
  { title: 'Pending Reviews', value: '12', change: '-5', icon: AlertTriangle, color: 'from-orange-500 to-red-500' },
  { title: 'Response Rate', value: '94%', change: '+8%', icon: TrendingUp, color: 'from-emerald-500 to-teal-500' },
]

const RATING_DIST = [
  { stars: 5, count: 547, percentage: 64.6 },
  { stars: 4, count: 189, percentage: 22.3 },
  { stars: 3, count: 78, percentage: 9.2 },
  { stars: 2, count: 21, percentage: 2.5 },
  { stars: 1, count: 12, percentage: 1.4 },
]

export default function ReviewManagement() {
  const [reviews, setReviews] = useState(REVIEWS)
  const [filter, setFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedReview, setSelectedReview] = useState(null)
  const [replyModal, setReplyModal] = useState(null)
  const [notifications, setNotifications] = useState([])

  const filtered = useMemo(() => {
    return reviews.filter(r => {
      const matchesSearch = r.product.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           r.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           r.title.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesFilter = filter === 'all' || r.status.toLowerCase() === filter
      return matchesSearch && matchesFilter
    })
  }, [reviews, filter, searchQuery])

  const notify = (msg, type = 'success') => {
    const id = Date.now()
    setNotifications(prev => [...prev, { id, msg, type }])
    setTimeout(() => setNotifications(prev => prev.filter(n => n.id !== id)), 3000)
  }

  const updateStatus = (id, newStatus) => {
    setReviews(prev => prev.map(r => r.id === id ? { ...r, status: newStatus } : r))
    const action = newStatus === 'Published' ? 'approved' : newStatus === 'Rejected' ? 'rejected' : 'flagged'
    notify(`Review ${action} successfully`)
  }

  const incrementHelpful = (id) => {
    setReviews(prev => prev.map(r => r.id === id ? { ...r, helpful: r.helpful + 1 } : r))
  }

  const renderStars = (rating) => (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          size={14}
          className={i < rating ? 'text-amber-400 fill-amber-400' : 'text-gray-300 dark:text-neutral-600'}
        />
      ))}
    </div>
  )

  const getStatusConfig = (status) => {
    const configs = {
      Published: { bg: 'bg-emerald-100 dark:bg-emerald-900/30', text: 'text-emerald-700 dark:text-emerald-300', icon: Check },
      Pending: { bg: 'bg-amber-100 dark:bg-amber-900/30', text: 'text-amber-700 dark:text-amber-300', icon: AlertTriangle },
      Flagged: { bg: 'bg-red-100 dark:bg-red-900/30', text: 'text-red-700 dark:text-red-300', icon: Flag },
      Rejected: { bg: 'bg-gray-100 dark:bg-gray-800', text: 'text-gray-700 dark:text-gray-400', icon: X }
    }
    return configs[status] || configs.Pending
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-pink-50 dark:from-neutral-950 dark:via-purple-950/20 dark:to-neutral-900 p-6">
      {/* Notifications */}
      <div className="fixed top-4 right-4 z-50 space-y-2">
        <AnimatePresence>
          {notifications.map(n => (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100 }}
              className={`px-4 py-3 rounded-xl shadow-xl flex items-center gap-2 ${
                n.type === 'success' ? 'bg-emerald-500 text-white' : 'bg-blue-500 text-white'
              }`}
            >
              <Check size={16} />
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
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
          Customer Reviews
        </h1>
        <p className="text-gray-600 dark:text-gray-400">Manage and moderate customer reviews and ratings</p>
      </motion.div>

      {/* Stats */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className={`bg-gradient-to-br ${stat.color} rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-shadow`}
          >
            <div className="flex items=center justify-between mb-3">
              <stat.icon size={28} className="opacity-90" />
              <span className="text-3xl font-bold">{stat.value}</span>
            </div>
            <p className="text-sm font-medium opacity-90 mb-1">{stat.title}</p>
            <p className="text-xs opacity-75">↑ {stat.change} this month</p>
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
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-4">
          <div className="relative flex-1 w-full md:max-w-md">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search reviews by product, customer, or title..."
              className="w-full pl-10 pr-4 py-3 text-sm rounded-xl border-2 border-gray-200 dark:border-neutral-700 bg-gray-50 dark:bg-neutral-800 focus:outline-none focus:border-purple-500 transition-colors"
            />
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'all', label: 'All Reviews', count: reviews.length },
            { id: 'published', label: 'Published', count: reviews.filter(r => r.status === 'Published').length },
            { id: 'pending', label: 'Pending', count: reviews.filter(r => r.status === 'Pending').length },
            { id: 'flagged', label: 'Flagged', count: reviews.filter(r => r.status === 'Flagged').length }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                filter === tab.id
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                  : 'bg-gray-100 dark:bg-neutral-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-neutral-700'
              }`}
            >
              {tab.label}
              <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
                filter === tab.id ? 'bg-white/20' : 'bg-gray-200 dark:bg-neutral-700'
              }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Reviews List */}
        <div className="lg:col-span-2 space-y-4">
          {filtered.map((review, i) => {
            const statusConfig = getStatusConfig(review.status)
            return (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-white dark:bg-neutral-900 rounded-2xl shadow-lg hover:shadow-2xl transition-all overflow-hidden border border-gray-100 dark:border-neutral-800"
              >
                <div className="p-6">
                  {/* Header */}
                  <div className="flex items-start gap-4 mb-4">
                    <img 
                      src={review.avatar} 
                      alt={review.customer}
                      className="h-12 w-12 rounded-xl object-cover ring-2 ring-purple-100 dark:ring-purple-900/30"
                    />
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-bold text-gray-900 dark:text-white">{review.customer}</h3>
                            {review.verified && (
                              <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs px-2 py-0.5 rounded-full font-medium">
                                ✓ Verified
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{review.email}</p>
                        </div>
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${statusConfig.bg} ${statusConfig.text}`}>
                          <statusConfig.icon size={12} />
                          {review.status}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-3 mb-2">
                        {renderStars(review.rating)}
                        <span className="text-xs text-gray-500">•</span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">{review.date}</span>
                      </div>
                      
                      <p className="text-xs text-gray-600 dark:text-gray-400 mb-3">
                        Product: <span className="font-medium text-gray-900 dark:text-white">{review.product}</span>
                      </p>
                    </div>
                  </div>

                  {/* Review Content */}
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">{review.title}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{review.comment}</p>
                  </div>

                  {/* Images */}
                  {review.images > 0 && (
                    <div className="flex gap-2 mb-4">
                      {Array.from({ length: review.images }, (_, idx) => (
                        <div 
                          key={idx} 
                          className="w-16 h-16 bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 rounded-lg flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
                        >
                          <ImageIcon size={20} className="text-purple-500" />
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-neutral-800">
                    <div className="flex items-center gap-4">
                      <button 
                        onClick={() => incrementHelpful(review.id)}
                        className="flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                      >
                        <ThumbsUp size={14} />
                        <span className="font-medium">{review.helpful}</span>
                      </button>
                      <button 
                        onClick={() => setReplyModal(review)}
                        className="flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                      >
                        <Reply size={14} />
                        <span>Reply</span>
                      </button>
                      <button 
                        onClick={() => setSelectedReview(review)}
                        className="flex items-center gap-1.5 text-sm text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                      >
                        <Eye size={14} />
                        <span>View</span>
                      </button>
                    </div>

                    {review.status === 'Pending' && (
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => updateStatus(review.id, 'Published')}
                          className="px-3 py-1.5 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-200 dark:hover:bg-emerald-900/50 text-xs font-medium flex items-center gap-1 transition-colors"
                        >
                          <Check size={12} />
                          Approve
                        </button>
                        <button 
                          onClick={() => updateStatus(review.id, 'Rejected')}
                          className="px-3 py-1.5 rounded-lg bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 hover:bg-red-200 dark:hover:bg-red-900/50 text-xs font-medium flex items-center gap-1 transition-colors"
                        >
                          <X size={12} />
                          Reject
                        </button>
                        <button 
                          onClick={() => updateStatus(review.id, 'Flagged')}
                          className="px-3 py-1.5 rounded-lg bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 hover:bg-amber-200 dark:hover:bg-amber-900/50 text-xs font-medium flex items-center gap-1 transition-colors"
                        >
                          <Flag size={12} />
                          Flag
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Rating Distribution */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white dark:bg-neutral-900 rounded-2xl shadow-lg p-6 border border-gray-100 dark:border-neutral-800"
          >
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Star size={20} className="text-amber-500" />
              Rating Distribution
            </h3>
            <div className="space-y-3">
              {RATING_DIST.map((item) => (
                <div key={item.stars} className="flex items-center gap-3">
                  <div className="flex items-center gap-1 w-12">
                    <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">{item.stars}</span>
                    <Star size={12} className="text-amber-400 fill-amber-400" />
                  </div>
                  <div className="flex-1 bg-gray-200 dark:bg-neutral-800 rounded-full h-2.5 overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${item.percentage}%` }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      className="bg-gradient-to-r from-amber-400 to-yellow-500 h-2.5 rounded-full"
                    />
                  </div>
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-400 w-16 text-right">
                    {item.count}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white dark:bg-neutral-900 rounded-2xl shadow-lg p-6 border border-gray-100 dark:border-neutral-800"
          >
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <TrendingUp size={20} className="text-purple-500" />
              Recent Activity
            </h3>
            <div className="space-y-3">
              {[
                { action: 'New review received', product: 'Northern Lights Canvas', time: '2 hours ago', color: 'bg-blue-500' },
                { action: 'Review approved', product: 'Mountain Print', time: '4 hours ago', color: 'bg-emerald-500' },
                { action: 'Review flagged', product: 'Coastal Waves', time: '6 hours ago', color: 'bg-red-500' },
                { action: 'Reply sent', product: 'Alpine Meadow', time: '8 hours ago', color: 'bg-purple-500' }
              ].map((activity, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + idx * 0.1 }}
                  className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-neutral-800 rounded-xl hover:bg-gray-100 dark:hover:bg-neutral-700 transition-colors"
                >
                  <div className={`${activity.color} w-2 h-2 rounded-full mt-2 flex-shrink-0`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{activity.action}</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400 truncate">{activity.product}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Reply Modal */}
      <AnimatePresence>
        {replyModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 flex items-center justify-center p-4"
            onClick={() => setReplyModal(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-neutral-900 rounded-3xl shadow-2xl max-w-2xl w-full"
              onClick={e => e.stopPropagation()}
            >
              <div className="p-6 border-b border-gray-200 dark:border-neutral-800 flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Reply to Review</h2>
                <button
                  onClick={() => setReplyModal(null)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-neutral-800 rounded-lg transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
              
              <div className="p-6">
                <div className="bg-gray-50 dark:bg-neutral-800 rounded-xl p-4 mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <img src={replyModal.avatar} alt={replyModal.customer} className="h-8 w-8 rounded-lg object-cover" />
                    <div>
                      <p className="font-semibold text-sm text-gray-900 dark:text-white">{replyModal.customer}</p>
                      <div className="flex items-center gap-1">
                        {renderStars(replyModal.rating)}
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 italic">"{replyModal.comment}"</p>
                </div>

                <textarea
                  placeholder="Write your response here..."
                  rows={6}
                  className="w-full p-4 text-sm rounded-xl border-2 border-gray-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 focus:outline-none focus:border-purple-500 resize-none"
                />

                <div className="flex gap-3 mt-4">
                  <button
                    onClick={() => {
                      notify('Reply sent to ' + replyModal.customer)
                      setReplyModal(null)
                    }}
                    className="flex-1 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-medium inline-flex items-center justify-center gap-2 transition-all hover:scale-105 shadow-lg"
                  >
                    <Send size={18} />
                    Send Reply
                  </button>
                  <button
                    onClick={() => setReplyModal(null)}
                    className="px-6 py-3 rounded-xl bg-gray-100 dark:bg-neutral-800 text-gray-700 dark:text-gray-300 font-medium inline-flex items-center justify-center gap-2 hover:bg-gray-200 dark:hover:bg-neutral-700 transition-colors"
                  >
                    <X size={18} />
                    Cancel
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