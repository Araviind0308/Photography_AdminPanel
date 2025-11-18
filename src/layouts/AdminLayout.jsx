import { Link, NavLink, Outlet } from 'react-router-dom'
import { 
  Menu, 
  Moon, 
  Sun, 
  LogOut, 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Users, 
  FolderOpen, 
  Settings, 
  BarChart3, 
  Megaphone, 
  Star, 
  MessageCircle, 
  UserPlus, 
  Bell
} from 'lucide-react'
import { useTheme } from '../contexts/ThemeContext.jsx'
import { useAuth } from '../contexts/AuthContext.jsx'
import { useState } from 'react'
import logo from '../assets/Images/logo.jpg'

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/products', label: 'Products', icon: Package },
  { to: '/orders', label: 'Orders', icon: ShoppingCart },
  { to: '/customers', label: 'Customers', icon: Users },
  { to: '/collections', label: 'Collections', icon: FolderOpen },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/marketing', label: 'Marketing', icon: Megaphone },
  { to: '/reviews', label: 'Reviews', icon: Star },
  { to: '/support', label: 'Support', icon: MessageCircle },
  { to: '/team', label: 'Team', icon: UserPlus },
  { to: '/settings', label: 'Settings', icon: Settings },
]

export default function AdminLayout() {
  const { theme, toggle } = useTheme()
  const { user, logout } = useAuth()
  const [open, setOpen] = useState(true)

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-neutral-900 text-gray-900 dark:text-gray-100">
      <header className="sticky top-0 z-10 bg-white/70 dark:bg-neutral-950/60 backdrop-blur border-b border-gray-200 dark:border-neutral-800">
        <div className="flex items-center gap-3 px-4 h-14">
          <button className="p-2 rounded hover:bg-gray-100 dark:hover:bg-neutral-800 transition-colors" onClick={() => setOpen(o => !o)} aria-label="Toggle sidebar">
            <Menu size={18} />
          </button>
          <Link to="/dashboard" className="flex items-center gap-2">
            <img src={logo} alt="Northlandscapes" className="h-7 w-7 rounded object-cover border border-gray-200 dark:border-neutral-800" />
            <span className="font-semibold tracking-wide text-lg bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">Harshavardhan Admin</span>
          </Link>
          <div className="ml-auto flex items-center gap-2">
            <button className="p-2 rounded hover:bg-gray-100 dark:hover:bg-neutral-800 transition-colors relative" aria-label="Notifications">
              <Bell size={18} />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs flex items-center justify-center text-white">3</span>
            </button>
            <button className="p-2 rounded hover:bg-gray-100 dark:hover:bg-neutral-800 transition-colors" onClick={toggle} aria-label="Toggle theme">
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            {user && (
              <button className="p-2 rounded hover:bg-gray-100 dark:hover:bg-neutral-800 transition-colors" onClick={logout} aria-label="Logout">
                <LogOut size={18} />
                </button>
            )}
          </div>
        </div>
      </header>

      <div className="grid" style={{ gridTemplateColumns: open ? '240px 1fr' : '64px 1fr' }}>
        <aside className="border-r border-gray-200 dark:border-neutral-800 min-h-[calc(100vh-56px)] bg-white/50 dark:bg-neutral-900/50 backdrop-blur">
          <nav className="p-2 space-y-1">
            {navItems.map(item => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center h-10 rounded-lg px-3 text-sm font-medium transition-all duration-200 group ${
                      isActive
                        ? 'bg-gradient-to-r from-gray-800 to-gray-700 text-white shadow-lg transform scale-105' 
                        : 'hover:bg-gray-100 dark:hover:bg-neutral-800 hover:transform hover:scale-105'
                    }`
                  }
                >
                  <Icon size={18} className="flex-shrink-0" />
                  {open && <span className="ml-3 truncate">{item.label}</span>}
                  {!open && (
                    <div className="absolute left-12 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                      {item.label}
                    </div>
                  )}
                </NavLink>
              )
            })}
          </nav>
        </aside>
        <main className="p-4">
            <Outlet />
        </main>
      </div>
    </div>
  )
}



