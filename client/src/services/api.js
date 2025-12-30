import axios from 'axios'

// Create axios instance with base configuration
const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
    headers: {
        'Content-Type': 'application/json'
    },
    timeout: 10000 // 10 seconds
})

// Request interceptor to add auth token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token')
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    (error) => {
        return Promise.reject(error)
    }
)

// Response interceptor to handle errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        // Handle specific error cases
        if (error.response) {
            const { status, data } = error.response

            // Unauthorized - token expired or invalid
            if (status === 401) {
                // Clear token and redirect to login
                localStorage.removeItem('token')

                // Only redirect if not already on login/signup page
                if (!window.location.pathname.includes('/login') &&
                    !window.location.pathname.includes('/signup')) {
                    window.location.href = '/login'
                }
            }

            // Forbidden - insufficient permissions
            if (status === 403) {
                console.error('Access denied:', data.message)
            }

            // Server error
            if (status >= 500) {
                console.error('Server error:', data.message)
            }
        } else if (error.request) {
            // Request made but no response received
            console.error('Network error: No response received')
        } else {
            // Error setting up request
            console.error('Error:', error.message)
        }

        return Promise.reject(error)
    }
)

export default api
