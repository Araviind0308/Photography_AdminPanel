import { API_BASE_URL } from '../config/api.js'

/**
 * Get authentication token from localStorage
 */
export const getAuthToken = () => {
  return localStorage.getItem('admin_token')
}

/**
 * Set authentication token in localStorage
 */
export const setAuthToken = (token) => {
  if (token) {
    localStorage.setItem('admin_token', token)
  } else {
    localStorage.removeItem('admin_token')
  }
}

/**
 * Make an authenticated API request
 * Automatically includes the auth token in headers
 */
export const apiRequest = async (endpoint, options = {}) => {
  const token = getAuthToken()
  const url = `${API_BASE_URL}${endpoint}`

  const defaultHeaders = {
    'Content-Type': 'application/json',
  }

  if (token) {
    defaultHeaders['Authorization'] = `Bearer ${token}`
  }

  const config = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  }

  try {
    const response = await fetch(url, config)
    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || `HTTP error! status: ${response.status}`)
    }

    return { ok: true, data }
  } catch (error) {
    return {
      ok: false,
      message: error.message || 'An error occurred',
      error,
    }
  }
}

/**
 * Authentication API calls
 */
export const authAPI = {
  /**
   * Login with email and password
   * @param {string} email
   * @param {string} password
   * @returns {Promise<{ok: boolean, data?: object, message?: string}>}
   */
  login: async (email, password) => {
    try {
      const response = await fetch(`${API_BASE_URL}/admin/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      })

      // Handle network errors (CORS, connection refused, etc.)
      if (!response.ok) {
        let errorMessage = 'Login failed'
        
        try {
          const errorData = await response.json()
          errorMessage = errorData.message || errorData.error || `Server error (${response.status})`
        } catch (parseError) {
          // Response is not JSON
          errorMessage = `Server error (${response.status}): ${response.statusText}`
        }
        
        return {
          ok: false,
          message: errorMessage,
        }
      }

      // Parse successful response
      let data
      try {
        data = await response.json()
      } catch (parseError) {
        return {
          ok: false,
          message: 'Invalid response from server',
        }
      }

      return {
        ok: true,
        data,
      }
    } catch (error) {
      // Handle network errors (CORS, fetch failures, etc.)
      let errorMessage = 'Network error. Please try again.'
      
      // Check for CORS errors
      if (error.message && error.message.includes('CORS')) {
        errorMessage = 'CORS error: Server is not allowing requests from this origin. Please check server CORS settings.'
      } 
      // Check for network/fetch failures
      else if (error.message && (error.message.includes('Failed to fetch') || error.message.includes('NetworkError'))) {
        errorMessage = 'Connection failed: Unable to reach the server. Please check if the server is running and accessible at ' + API_BASE_URL
      }
      // Check for other TypeError from fetch
      else if (error.name === 'TypeError') {
        errorMessage = `Network error: ${error.message}. Please check your connection and server status.`
      }
      // Use error message if available
      else if (error.message) {
        errorMessage = error.message
      }
      
      console.error('Login API error:', {
        name: error.name,
        message: error.message,
        stack: error.stack,
        url: `${API_BASE_URL}/admin/login`
      })
      
      return {
        ok: false,
        message: errorMessage,
      }
    }
  },

  /**
   * Logout (optional - if your API has a logout endpoint)
   */
  logout: async () => {
    return apiRequest('/admin/logout', { method: 'POST' })
  },
}

