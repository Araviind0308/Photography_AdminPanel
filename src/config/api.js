// API Configuration
// In development, use proxy (relative path) to avoid CORS issues
// In production, use full URL or environment variable
const isDevelopment = import.meta.env.DEV
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || (isDevelopment ? '/api' : 'http://192.168.184.44:5000/api')

// API Endpoints
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/admin/login',
    LOGOUT: '/admin/logout',
    REFRESH: '/admin/refresh',
  },
}

