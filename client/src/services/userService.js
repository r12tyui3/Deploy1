import api from './api'

// Auth services
export const authService = {
    login: (email, password) => api.post('/auth/login', { email, password }),
    signup: (data) => api.post('/auth/signup', data),
    logout: () => api.post('/auth/logout'),
    getMe: () => api.get('/auth/me')
}

// User services
export const userService = {
    getProfile: () => api.get('/users/profile'),
    updateProfile: (data) => api.put('/users/profile', data),
    changePassword: (data) => api.put('/users/change-password', data)
}

// Admin services
export const adminService = {
    getAllUsers: (params = {}) => {
        const queryString = new URLSearchParams(params).toString()
        return api.get(`/admin/users${queryString ? `?${queryString}` : ''}`)
    },
    getUserById: (id) => api.get(`/admin/users/${id}`),
    updateUserStatus: (id, status) => api.patch(`/admin/users/${id}/status`, { status }),
    updateUserRole: (id, role) => api.patch(`/admin/users/${id}/role`, { role }),
    deleteUser: (id) => api.delete(`/admin/users/${id}`),
    getDashboardStats: () => api.get('/admin/stats')
}

export default {
    auth: authService,
    user: userService,
    admin: adminService
}
