import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { authAPI, getAuthToken, setAuthToken } from '../utils/api.js'

const AuthContext = createContext()

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  
  // Load user data and token from localStorage on mount
  useEffect(() => {
    const loadUserFromStorage = () => {
      try {
        const token = getAuthToken()
        const userData = localStorage.getItem('admin_user')
        
        if (token && userData) {
          const parsedUser = JSON.parse(userData)
          setUser(parsedUser)
        } else {
          // Clear invalid/incomplete data
          localStorage.removeItem('admin_user')
          setAuthToken(null)
        }
      } catch (error) {
        console.error('Error loading user data:', error)
        localStorage.removeItem('admin_user')
        setAuthToken(null)
      } finally {
        setLoading(false)
      }
    }

    loadUserFromStorage()
  }, [])

  const login = async (email, password) => {
    try {
      const response = await authAPI.login(email, password)
      
      if (!response.ok) {
        return { ok: false, message: response.message || 'Login failed' }
      }

      // Extract admin data and token from response
      const { admin, token } = response.data

      if (!admin || !token) {
        return { ok: false, message: 'Invalid response from server' }
      }

      // Store token and user data
      setAuthToken(token)
      localStorage.setItem('admin_user', JSON.stringify(admin))
      setUser(admin)

      return { ok: true }
    } catch (error) {
      console.error('Login error:', error)
      return { 
        ok: false, 
        message: error.message || 'An unexpected error occurred' 
      }
    }
  }

  const logout = () => {
    // Clear token and user data
    setAuthToken(null)
    localStorage.removeItem('admin_user')
    setUser(null)
    
    // Optionally call logout API endpoint
    // authAPI.logout().catch(console.error)
  }

  const value = useMemo(() => ({ 
    user, 
    login, 
    logout, 
    isAuthenticated: !!user && !!getAuthToken(),
    loading,
  }), [user, loading])

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}