import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext.jsx'
import { Camera, ShieldCheck, Lock, Mail } from 'lucide-react'
import { motion } from 'framer-motion'
import logo from '../assets/Images/logo.jpg'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    const res = await login(email, password)
    if (!res.ok) {
      setError(res.message || 'Login failed')
      return
    }
    navigate('/dashboard', { replace: true })
  }

  // Framer Motion variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { when: 'beforeChildren', staggerChildren: 0.08 } },
  }
  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
  }

  return (
    <motion.div
      className="min-h-screen grid lg:grid-cols-2 bg-neutral-950 text-gray-100 relative overflow-hidden"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* Animated background accents */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full blur-3xl"
        style={{ background: 'radial-gradient(closest-side, rgba(255,255,255,0.06), transparent)' }}
        animate={{ scale: [1, 1.05, 1], rotate: [0, 8, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -right-24 h-[28rem] w-[28rem] rounded-full blur-3xl"
        style={{ background: 'radial-gradient(closest-side, rgba(255,255,255,0.05), transparent)' }}
        animate={{ scale: [1, 1.08, 1], rotate: [0, -10, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Left: Visual/Branding */}
      <div className="hidden lg:flex relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.06),transparent_35%),radial-gradient(circle_at_80%_30%,rgba(255,255,255,0.04),transparent_35%),radial-gradient(circle_at_50%_80%,rgba(255,255,255,0.05),transparent_35%)]" />
        <motion.div className="m-auto max-w-md p-10" variants={itemVariants}>
          <motion.div className="flex items-center gap-3 mb-6" variants={itemVariants}>
            <motion.div
              className="p-0 rounded-xl shadow-xl overflow-hidden border border-neutral-800"
              whileHover={{ y: -2 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              <img src={logo} alt="harshavardhan" className="h-12 w-12 object-cover" />
            </motion.div>
            <div>
              <div className="text-2xl font-bold tracking-wide">Harshavardhan Admin</div>
              <div className="text-sm text-gray-400">Fine Art Photography by harshavardhan</div>
            </div>
          </motion.div>
          <motion.div className="space-y-4 text-gray-300" variants={itemVariants}>
            <p className="text-lg leading-relaxed">
              Manage prints, orders, customers, campaigns, and analytics in one elegant dashboard.
            </p>
            <div className="flex items-center gap-3 text-sm">
              <ShieldCheck size={18} className="text-emerald-400" />
              <span>Secure access. Role-based permissions.</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Right: Form */}
      <motion.div className="relative flex items-center justify-center p-6 lg:p-10 bg-neutral-950" variants={itemVariants}>
        <div className="absolute inset-0 bg-[radial-gradient(60%_40%_at_80%_20%,rgba(255,255,255,0.06),transparent_60%)]" />
        <motion.div className="w-full max-w-sm relative z-10" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <motion.div className="mb-8" variants={itemVariants}>
            <h1 className="text-3xl font-extrabold bg-gradient-to-r from-gray-200 to-gray-400 bg-clip-text text-transparent tracking-tight">Sign in</h1>
            <p className="text-sm text-gray-400 mt-1">Use your admin credentials to access the panel.</p>
          </motion.div>

          {error && (
            <motion.div className="mb-4 rounded-lg border border-red-500/30 bg-red-500/10 text-red-300 text-sm px-3 py-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              {error}
            </motion.div>
          )}

          <motion.form onSubmit={handleSubmit} className="space-y-4" variants={itemVariants}>
            <motion.div variants={itemVariants}>
              <label className="block text-sm font-medium mb-2 text-gray-300">Email</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <motion.input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  className="w-full pl-10 pr-3 py-2 rounded-lg bg-neutral-900/80 border border-neutral-800 text-gray-100 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-600 focus:border-transparent"
                  placeholder="admin@example.com"
                  required
                  whileFocus={{ scale: 1.01 }}
                  transition={{ type: 'spring', stiffness: 250, damping: 18 }}
                />
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <label className="block text-sm font-medium mb-2 text-gray-300">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <motion.input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type="password"
                  className="w-full pl-10 pr-3 py-2 rounded-lg bg-neutral-900/80 border border-neutral-800 text-gray-100 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-600 focus:border-transparent"
                  placeholder="••••••••"
                  required
                  whileFocus={{ scale: 1.01 }}
                  transition={{ type: 'spring', stiffness: 250, damping: 18 }}
                />
              </div>
            </motion.div>

            <motion.button
              type="submit"
              className="w-full py-2 rounded-lg bg-gradient-to-r from-gray-800 to-gray-700 text-white text-sm font-medium transition-all duration-200 shadow-lg"
              whileHover={{ y: -1, boxShadow: '0 10px 30px rgba(0,0,0,0.35)' }}
              whileTap={{ scale: 0.98 }}
            >
              Sign in
            </motion.button>
          </motion.form>

          <motion.div className="mt-6 text-xs text-gray-500 flex items-center gap-2" variants={itemVariants}>
            <ShieldCheck size={14} className="text-emerald-400" />
            <span>Protected area — authorized personnel only</span>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}


