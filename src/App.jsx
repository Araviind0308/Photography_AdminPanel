import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import { AuthProvider, useAuth } from './contexts/AuthContext.jsx'
import { ThemeProvider } from './contexts/ThemeContext.jsx'
import AdminLayout from './layouts/AdminLayout.jsx'
import Login from './pages/Login.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Products from './pages/Products.jsx'
import Orders from './pages/Orders.jsx'
import Customers from './pages/Customers.jsx'
import Collections from './pages/Collections.jsx'
import Analytics from './pages/Analytics.jsx'
import Marketing from './pages/Marketing.jsx'
import Reviews from './pages/Reviews.jsx'
import Support from './pages/Support.jsx'
import Team from './pages/Team.jsx'
import Settings from './pages/Settings.jsx'
import { Toaster } from 'react-hot-toast'

// removed inline LoginPage - now using pages/Login.jsx

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth()
  return isAuthenticated ? children : <Navigate to="/login" replace />
}

function AppRouter() {
  const router = createBrowserRouter([
    {
      path: "/login",
      element: <Login />
    },
    {
      path: "/",
      element: (
        <ProtectedRoute>
          <AdminLayout />
        </ProtectedRoute>
      ),
      children: [
        { index: true, element: <Dashboard /> },
        { path: 'dashboard', element: <Dashboard /> },
        { path: 'products', element: <Products /> },
        { path: 'orders', element: <Orders /> },
        { path: 'customers', element: <Customers /> },
        { path: 'collections', element: <Collections /> },
        { path: 'analytics', element: <Analytics /> },
        { path: 'marketing', element: <Marketing /> },
        { path: 'reviews', element: <Reviews /> },
        { path: 'support', element: <Support /> },
        { path: 'team', element: <Team /> },
        { path: 'settings', element: <Settings /> },
      ],
    },
  ])

  return <RouterProvider router={router} />
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppRouter />
        <Toaster position="top-right" toastOptions={{ duration: 2500 }} />
      </AuthProvider>
    </ThemeProvider>
  )
}