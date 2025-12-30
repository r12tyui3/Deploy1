import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import api from '../services/api'

// Create context
const AuthContext = createContext(null)

// Custom hook to use auth context
export const useAuth = () => {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}

// Auth Provider component
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [token, setToken] = useState(localStorage.getItem('token'))
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()

    // Check if user is authenticated on mount
    useEffect(() => {
        const initAuth = async () => {
            const storedToken = localStorage.getItem('token')
            if (storedToken) {
                try {
                    const response = await api.get('/auth/me')
                    setUser(response.data.data.user)
                    setToken(storedToken)
                } catch (error) {
                    // Token is invalid or expired
                    localStorage.removeItem('token')
                    setToken(null)
                    setUser(null)
                }
            }
            setLoading(false)
        }

        initAuth()
    }, [])

    // Login function
    const login = useCallback(async (email, password) => {
        try {
            const response = await api.post('/auth/login', { email, password })
            const { token: newToken, user: userData } = response.data.data

            // Store token
            localStorage.setItem('token', newToken)
            setToken(newToken)
            setUser(userData)

            toast.success('Login successful! Welcome back.')

            // Redirect based on role
            if (userData.role === 'admin') {
                navigate('/admin')
            } else {
                navigate('/dashboard')
            }

            return { success: true }
        } catch (error) {
            const message = error.response?.data?.message || 'Login failed. Please try again.'
            toast.error(message)
            return { success: false, error: message }
        }
    }, [navigate])

    // Signup function
    const signup = useCallback(async (email, password, confirmPassword, fullName) => {
        try {
            const response = await api.post('/auth/signup', {
                email,
                password,
                confirmPassword,
                fullName
            })
            const { token: newToken, user: userData } = response.data.data

            // Store token
            localStorage.setItem('token', newToken)
            setToken(newToken)
            setUser(userData)

            toast.success('Account created successfully! Welcome aboard.')
            navigate('/dashboard')

            return { success: true }
        } catch (error) {
            const message = error.response?.data?.message || 'Signup failed. Please try again.'
            const details = error.response?.data?.error?.details || []

            if (details.length > 0) {
                details.forEach(detail => toast.error(detail.message))
            } else {
                toast.error(message)
            }

            return { success: false, error: message, details }
        }
    }, [navigate])

    // Logout function
    const logout = useCallback(async () => {
        try {
            await api.post('/auth/logout')
        } catch (error) {
            // Ignore logout errors
        } finally {
            localStorage.removeItem('token')
            setToken(null)
            setUser(null)
            toast.success('Logged out successfully')
            navigate('/login')
        }
    }, [navigate])

    // Update user data (after profile update)
    const updateUser = useCallback((updatedData) => {
        setUser(prev => ({ ...prev, ...updatedData }))
    }, [])

    // Refresh user data from server
    const refreshUser = useCallback(async () => {
        try {
            const response = await api.get('/auth/me')
            setUser(response.data.data.user)
            return response.data.data.user
        } catch (error) {
            return null
        }
    }, [])

    // Check if user has specific role
    const hasRole = useCallback((role) => {
        return user?.role === role
    }, [user])

    // Check if user is admin
    const isAdmin = useCallback(() => {
        return user?.role === 'admin'
    }, [user])

    const value = {
        user,
        token,
        loading,
        isAuthenticated: !!token && !!user,
        login,
        signup,
        logout,
        updateUser,
        refreshUser,
        hasRole,
        isAdmin
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthContext
