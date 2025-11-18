import { useState, useEffect } from 'react'
import { useTheme } from '../contexts/ThemeContext.jsx'
import { motion } from 'framer-motion'
import { toast } from 'react-hot-toast'
import { Shield, User, Save, Lock } from 'lucide-react'

export default function Settings() {
  const { theme, toggle } = useTheme()

  const [profile, setProfile] = useState({ name: '', email: '', phone: '', avatarUrl: '' })
  const [security, setSecurity] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' })

  useEffect(() => {
    // Load existing admin (mock) from localStorage
    try {
      const raw = localStorage.getItem('admin_user')
      if (raw) {
        const u = JSON.parse(raw)
        setProfile(p => ({
          ...p,
          name: u.name || 'Admin',
          email: u.email || 'admin@example.com',
          phone: u.phone || '',
          avatarUrl: u.avatarUrl || ''
        }))
      } else {
        setProfile({ name: 'Admin', email: 'admin@example.com', phone: '', avatarUrl: '' })
      }
    } catch {}
  }, [])

  const handleSaveProfile = () => {
    if (!profile.name.trim() || !profile.email.trim()) {
      toast.error('Name and email are required')
      return
    }
    try {
      const raw = localStorage.getItem('admin_user')
      const existing = raw ? JSON.parse(raw) : {}
      const next = { ...existing, ...profile }
      localStorage.setItem('admin_user', JSON.stringify(next))
      toast.success('Profile updated')
    } catch {
      toast.error('Failed to save profile')
    }
  }

  const handleChangePassword = () => {
    const { currentPassword, newPassword, confirmPassword } = security
    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.error('Please fill all password fields')
      return
    }
    if (newPassword.length < 6) {
      toast.error('New password must be at least 6 characters')
      return
    }
    if (newPassword !== confirmPassword) {
      toast.error('Passwords do not match')
      return
    }
    // Mock validation: accept any currentPassword for demo
    toast.success('Password changed successfully')
    setSecurity({ currentPassword: '', newPassword: '', confirmPassword: '' })
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Admin Settings</h1>

      {/* Profile */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-lg border border-gray-200 dark:border-neutral-800 p-5"
      >
        <div className="flex items-center gap-2 mb-4">
          <User size={18} />
          <p className="font-medium">Profile</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Name</label>
            <input value={profile.name} onChange={e => setProfile({ ...profile, name: e.target.value })} className="w-full border border-gray-300 dark:border-neutral-700 rounded-lg px-3 py-2 bg-white dark:bg-neutral-800" placeholder="Admin" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Email</label>
            <input value={profile.email} onChange={e => setProfile({ ...profile, email: e.target.value })} type="email" className="w-full border border-gray-300 dark:border-neutral-700 rounded-lg px-3 py-2 bg-white dark:bg-neutral-800" placeholder="admin@example.com" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Phone</label>
            <input value={profile.phone} onChange={e => setProfile({ ...profile, phone: e.target.value })} className="w-full border border-gray-300 dark:border-neutral-700 rounded-lg px-3 py-2 bg-white dark:bg-neutral-800" placeholder="+91 98xxxxxxx" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Avatar URL</label>
            <input value={profile.avatarUrl} onChange={e => setProfile({ ...profile, avatarUrl: e.target.value })} className="w-full border border-gray-300 dark:border-neutral-700 rounded-lg px-3 py-2 bg-white dark:bg-neutral-800" placeholder="https://..." />
          </div>
        </div>

        <div className="mt-4 flex justify-end">
          <button onClick={handleSaveProfile} className="px-4 py-2 rounded-lg bg-gray-900 text-white dark:bg-white dark:text-black text-sm inline-flex items-center gap-2">
            <Save size={14} /> Save Profile
          </button>
        </div>
      </motion.div>

      {/* Preferences */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-lg border border-gray-200 dark:border-neutral-800 p-5"
      >
        <div className="flex items-center gap-2 mb-4">
          <Shield size={18} />
          <p className="font-medium">Preferences</p>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">Theme</p>
            <p className="text-sm text-gray-500">Current: {theme}</p>
          </div>
          <button className="px-3 py-2 rounded bg-black text-white dark:bg-white dark:text-black text-sm" onClick={() => { toggle(); toast.success(`Switched to ${theme === 'dark' ? 'light' : 'dark'} mode`) }}>Toggle Theme</button>
        </div>
      </motion.div>

      {/* Security */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-lg border border-gray-200 dark:border-neutral-800 p-5"
      >
        <div className="flex items-center gap-2 mb-4">
          <Lock size={18} />
          <p className="font-medium">Security</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Current Password</label>
            <input value={security.currentPassword} onChange={e => setSecurity({ ...security, currentPassword: e.target.value })} type="password" className="w-full border border-gray-300 dark:border-neutral-700 rounded-lg px-3 py-2 bg-white dark:bg-neutral-800" placeholder="••••••••" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">New Password</label>
            <input value={security.newPassword} onChange={e => setSecurity({ ...security, newPassword: e.target.value })} type="password" className="w-full border border-gray-300 dark:border-neutral-700 rounded-lg px-3 py-2 bg-white dark:bg-neutral-800" placeholder="••••••••" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Confirm Password</label>
            <input value={security.confirmPassword} onChange={e => setSecurity({ ...security, confirmPassword: e.target.value })} type="password" className="w-full border border-gray-300 dark:border-neutral-700 rounded-lg px-3 py-2 bg-white dark:bg-neutral-800" placeholder="••••••••" />
        </div>
      </div>
        <div className="mt-4 flex justify-end">
          <button onClick={handleChangePassword} className="px-4 py-2 rounded-lg bg-gray-900 text-white dark:bg-white dark:text-black text-sm inline-flex items-center gap-2">
            <Save size={14} /> Update Password
          </button>
        </div>
      </motion.div>
    </div>
  )
}



