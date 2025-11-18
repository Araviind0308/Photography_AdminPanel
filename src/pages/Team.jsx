import { motion } from 'framer-motion'
import { 
  UserPlus, 
  Search, 
  Filter,
  MoreVertical,
  Edit,
  Trash2,
  Shield,
  Mail,
  Phone,
  Calendar,
  CheckCircle,
  XCircle,
  Clock,
  Crown,
  User,
  Settings,
  Eye,
  Send
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { toast } from 'react-hot-toast'

const SEED_MEMBERS = [
  {
    id: 1,
    name: 'Sarah Wilson',
    email: 'sarah@company.com',
    role: 'Admin',
    department: 'Management',
    status: 'Active',
    lastActive: '2 hours ago',
    permissions: ['All Access'],
    avatar: 'SW',
    joinDate: '2023-01-15',
    phone: '+1 (555) 123-4567'
  },
  {
    id: 2,
    name: 'Mike Johnson',
    email: 'mike@company.com',
    role: 'Manager',
    department: 'Customer Support',
    status: 'Active',
    lastActive: '1 hour ago',
    permissions: ['Support', 'Orders', 'Customers'],
    avatar: 'MJ',
    joinDate: '2023-03-20',
    phone: '+1 (555) 234-5678'
  },
  {
    id: 3,
    name: 'Emily Davis',
    email: 'emily@company.com',
    role: 'Staff',
    department: 'Inventory',
    status: 'Active',
    lastActive: '30 minutes ago',
    permissions: ['Products', 'Inventory'],
    avatar: 'ED',
    joinDate: '2023-06-10',
    phone: '+1 (555) 345-6789'
  },
  {
    id: 4,
    name: 'David Brown',
    email: 'david@company.com',
    role: 'Staff',
    department: 'Marketing',
    status: 'Inactive',
    lastActive: '3 days ago',
    permissions: ['Marketing', 'Analytics'],
    avatar: 'DB',
    joinDate: '2023-04-05',
    phone: '+1 (555) 456-7890'
  },
  {
    id: 5,
    name: 'Lisa Garcia',
    email: 'lisa@company.com',
    role: 'Staff',
    department: 'Sales',
    status: 'Active',
    lastActive: '4 hours ago',
    permissions: ['Orders', 'Customers', 'Analytics'],
    avatar: 'LG',
    joinDate: '2023-08-15',
    phone: '+1 (555) 567-8901'
  }
]

const roles = [
  { name: 'Admin', description: 'Full access to all features', color: 'bg-red-500', permissions: ['All Access'] },
  { name: 'Manager', description: 'Management and oversight access', color: 'bg-blue-500', permissions: ['Support', 'Orders', 'Customers', 'Analytics'] },
  { name: 'Staff', description: 'Limited access based on department', color: 'bg-green-500', permissions: ['Products', 'Orders'] },
  { name: 'Viewer', description: 'Read-only access', color: 'bg-gray-500', permissions: ['Dashboard', 'Reports'] }
]

const permissions = [
  'Dashboard', 'Products', 'Orders', 'Customers', 'Analytics', 'Marketing', 'Support', 'Settings', 'Team', 'Reports'
]

const teamStats = [
  {
    title: 'Total Members',
    value: '24',
    change: '+2',
    icon: User,
    color: 'from-gray-600 to-gray-800'
  },
  {
    title: 'Active Members',
    value: '22',
    change: '+1',
    icon: CheckCircle,
    color: 'from-gray-700 to-gray-900'
  },
  {
    title: 'Admins',
    value: '3',
    change: '0',
    icon: Crown,
    color: 'from-gray-500 to-gray-700'
  },
  {
    title: 'New This Month',
    value: '4',
    change: '+2',
    icon: UserPlus,
    color: 'from-gray-800 to-gray-600'
  }
]

export default function Team() {
  const [selectedMember, setSelectedMember] = useState(null)
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [members, setMembers] = useState(SEED_MEMBERS)
  const [newMember, setNewMember] = useState({ name: '', email: '', role: 'Staff', department: '', phone: '' })


  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
      case 'Inactive': return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
      case 'Pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200'
    }
  }

  const getRoleColor = (role) => {
    const roleData = roles.find(r => r.name === role)
    return roleData ? roleData.color : 'bg-gray-500'
  }

  const filteredMembers = useMemo(() => {
    return members.filter(member => {
      const statusMatch = filter === 'all' || member.status.toLowerCase() === filter
      const q = query.toLowerCase()
      const searchMatch = !q || member.name.toLowerCase().includes(q) || member.email.toLowerCase().includes(q) || String(member.id).toLowerCase().includes(q) || member.role.toLowerCase().includes(q)
      return statusMatch && searchMatch
    })
  }, [members, filter, query])

  const handleAddMember = () => {
    if (!newMember.name.trim() || !newMember.email.trim()) { toast.error('Name and email are required'); return }
    if (editingId) {
      setMembers(prev => prev.map(m => m.id === editingId ? { ...m, ...newMember } : m))
      toast.success('Member updated')
    } else {
      const id = Math.max(0, ...members.map(m => Number(m.id) || 0)) + 1
      const record = { id, status: 'Active', lastActive: 'just now', permissions: ['Dashboard'], avatar: (newMember.name.split(' ').map(w=>w[0]).join('') || 'NM').slice(0,2), joinDate: new Date().toISOString().slice(0,10), ...newMember }
      setMembers(prev => [record, ...prev])
      toast.success('Member added')
    }
    setShowAddModal(false); setEditingId(null); setNewMember({ name: '', email: '', role: 'Staff', department: '', phone: '' })
  }

  const startAdd = () => { setEditingId(null); setNewMember({ name: '', email: '', role: 'Staff', department: '', phone: '' }); setShowAddModal(true) }
  const startEdit = (m) => { setEditingId(m.id); setNewMember({ name: m.name, email: m.email, role: m.role, department: m.department, phone: m.phone }); setShowAddModal(true) }
  const handleDeleteMember = (id) => { setMembers(prev => prev.filter(m => m.id !== id)); toast.success('Member removed') }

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
            Team Management
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage team members, roles, and permissions
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search by name, email, role" className="pl-9 pr-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-neutral-700 bg-white dark:bg-neutral-800" />
          </div>
          <button 
            onClick={startAdd}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <UserPlus size={16} />
            <span>Add Member</span>
          </button>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {teamStats.map((stat, index) => {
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
        {/* Team Members List */}
        <div className="lg:col-span-3 space-y-4">
          {/* Filter Tabs */}
          <div className="flex space-x-1 bg-gray-100 dark:bg-neutral-800 p-1 rounded-lg">
            {[
              { id: 'all', label: 'All Members', count: members.length },
              { id: 'active', label: 'Active', count: members.filter(m => m.status === 'Active').length },
              { id: 'inactive', label: 'Inactive', count: members.filter(m => m.status === 'Inactive').length }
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

          {/* Members Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-neutral-700 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-full ${getRoleColor(member.role)} flex items-center justify-center text-white font-bold`}>
                      {member.avatar}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-gray-100">{member.name}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{member.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="p-1 hover:bg-gray-100 dark:hover:bg-neutral-700 rounded" onClick={()=>startEdit(member)}>
                      <Edit size={16} />
                    </button>
                    <button className="p-1 hover:bg-red-100 text-red-700 dark:hover:bg-red-900/30 dark:text-red-200 rounded" onClick={()=>handleDeleteMember(member.id)}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Role</span>
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full text-white ${getRoleColor(member.role)}`}>
                      {member.role}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Department</span>
                    <span className="text-sm font-medium">{member.department}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Status</span>
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(member.status)}`}>
                      {member.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Last Active</span>
                    <span className="text-sm text-gray-500">{member.lastActive}</span>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Permissions:</p>
                  <div className="flex flex-wrap gap-1">
                    {member.permissions.map((permission, idx) => (
                      <span key={idx} className="px-2 py-1 bg-gray-100 dark:bg-neutral-700 text-xs rounded">
                        {permission}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex space-x-2">
                  <button 
                    onClick={() => setSelectedMember(member)}
                    className="flex-1 px-3 py-2 text-sm bg-gray-100 dark:bg-neutral-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-neutral-600 transition-colors"
                  >
                    <Eye size={14} className="inline mr-1" />
                    View
                  </button>
                  <button className="flex-1 px-3 py-2 text-sm bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors">
                    <Edit size={14} className="inline mr-1" />
                    Edit
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Roles */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-neutral-700"
          >
            <h3 className="text-lg font-semibold mb-4">Roles & Permissions</h3>
            <div className="space-y-3">
              {roles.map((role) => (
                <div key={role.name} className="p-3 bg-gray-50 dark:bg-neutral-700 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <div className={`w-3 h-3 rounded-full ${role.color}`}></div>
                    <span className="font-medium text-sm">{role.name}</span>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">{role.description}</p>
                  <div className="flex flex-wrap gap-1">
                    {role.permissions.slice(0, 3).map((permission, idx) => (
                      <span key={idx} className="px-2 py-1 bg-white dark:bg-neutral-600 text-xs rounded">
                        {permission}
                      </span>
                    ))}
                    {role.permissions.length > 3 && (
                      <span className="px-2 py-1 bg-white dark:bg-neutral-600 text-xs rounded">
                        +{role.permissions.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-lg border border-gray-200 dark:border-neutral-700"
          >
            <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {[
                { action: 'New member added', user: 'Emily Davis', time: '2 hours ago' },
                { action: 'Role updated', user: 'Mike Johnson', time: '4 hours ago' },
                { action: 'Member deactivated', user: 'David Brown', time: '1 day ago' },
                { action: 'Permissions updated', user: 'Sarah Wilson', time: '2 days ago' }
              ].map((activity, index) => (
                <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-neutral-700 rounded-lg">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{activity.action}</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">{activity.user}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Add/Edit Member Modal */}
      {showAddModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white dark:bg-neutral-800 rounded-xl shadow-xl max-w-md w-full"
          >
            <div className="p-6 border-b border-gray-200 dark:border-neutral-700">
              <h2 className="text-xl font-semibold">{editingId ? 'Edit Team Member' : 'Add Team Member'}</h2>
            </div>
            
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Name</label>
                <input
                  type="text"
                  value={newMember.name}
                  onChange={(e) => setNewMember({...newMember, name: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-neutral-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter full name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input
                  type="email"
                  value={newMember.email}
                  onChange={(e) => setNewMember({...newMember, email: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-neutral-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter email address"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Role</label>
                <select
                  value={newMember.role}
                  onChange={(e) => setNewMember({...newMember, role: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-neutral-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {roles.map(role => (
                    <option key={role.name} value={role.name}>{role.name}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Department</label>
                <input
                  type="text"
                  value={newMember.department}
                  onChange={(e) => setNewMember({...newMember, department: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-neutral-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter department"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Phone</label>
                <input
                  type="tel"
                  value={newMember.phone}
                  onChange={(e) => setNewMember({...newMember, phone: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-neutral-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter phone number"
                />
              </div>
            </div>
            
            <div className="p-6 border-t border-gray-200 dark:border-neutral-700 flex justify-end space-x-3">
              <button
                onClick={() => { setShowAddModal(false); setEditingId(null) }}
                className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddMember}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                {editingId ? 'Save Changes' : 'Add Member'}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}
