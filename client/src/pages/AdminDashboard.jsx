import { useState, useEffect, useCallback } from 'react'
import { adminService } from '../services/userService'
import toast from 'react-hot-toast'
import { HiOutlineSearch, HiOutlineRefresh, HiOutlineFilter } from 'react-icons/hi'
import StatsGrid from '../components/StatsGrid'
import UserTable from '../components/UserTable'
import Pagination from '../components/Pagination'
import ConfirmModal from '../components/ConfirmModal'
import LoadingSpinner from '../components/LoadingSpinner'

const AdminDashboard = () => {
    const [users, setUsers] = useState([])
    const [stats, setStats] = useState(null)
    const [loading, setLoading] = useState(true)
    const [pagination, setPagination] = useState({ currentPage: 1, totalPages: 1, totalUsers: 0, limit: 10 })
    const [filters, setFilters] = useState({ search: '', role: '', status: '' })
    const [deleteModal, setDeleteModal] = useState({ open: false, user: null, loading: false })

    const fetchStats = useCallback(async () => {
        try {
            const response = await adminService.getDashboardStats()
            setStats(response.data.data.stats)
        } catch (error) {
            console.error('Failed to fetch stats')
        }
    }, [])

    const fetchUsers = useCallback(async (page = 1) => {
        setLoading(true)
        try {
            const params = { page, limit: 10, ...filters }
            Object.keys(params).forEach(key => !params[key] && delete params[key])
            const response = await adminService.getAllUsers(params)
            setUsers(response.data.data.users)
            setPagination(response.data.data.pagination)
        } catch (error) {
            toast.error('Failed to fetch users')
        } finally {
            setLoading(false)
        }
    }, [filters])

    useEffect(() => { fetchStats(); fetchUsers() }, [fetchStats, fetchUsers])

    const handleStatusChange = async (userId, newStatus) => {
        try {
            await adminService.updateUserStatus(userId, newStatus)
            toast.success(`User ${newStatus === 'active' ? 'activated' : 'deactivated'}`)
            fetchUsers(pagination.currentPage)
            fetchStats()
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to update status')
        }
    }

    const handleDelete = async () => {
        if (!deleteModal.user) return
        setDeleteModal(prev => ({ ...prev, loading: true }))
        try {
            await adminService.deleteUser(deleteModal.user.id)
            toast.success('User deleted')
            setDeleteModal({ open: false, user: null, loading: false })
            fetchUsers(pagination.currentPage)
            fetchStats()
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to delete')
            setDeleteModal(prev => ({ ...prev, loading: false }))
        }
    }

    const handleSearch = (e) => {
        e.preventDefault()
        fetchUsers(1)
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Admin Dashboard</h1>
                    <p className="text-dark-400">Manage users and monitor activity</p>
                </div>
                <button onClick={() => { fetchStats(); fetchUsers(pagination.currentPage) }} className="btn-secondary flex items-center gap-2">
                    <HiOutlineRefresh className="w-5 h-5" />Refresh
                </button>
            </div>

            <StatsGrid stats={stats} />

            <div className="glass-card p-6 mt-8">
                <div className="flex flex-col md:flex-row gap-4 mb-6">
                    <form onSubmit={handleSearch} className="flex-1 relative">
                        <HiOutlineSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-dark-400" />
                        <input
                            type="text"
                            value={filters.search}
                            onChange={(e) => setFilters(f => ({ ...f, search: e.target.value }))}
                            placeholder="Search by name or email..."
                            className="input-field pl-12 w-full"
                        />
                    </form>
                    <select value={filters.role} onChange={(e) => setFilters(f => ({ ...f, role: e.target.value }))} className="input-field w-full md:w-40">
                        <option value="">All Roles</option>
                        <option value="admin">Admin</option>
                        <option value="user">User</option>
                    </select>
                    <select value={filters.status} onChange={(e) => setFilters(f => ({ ...f, status: e.target.value }))} className="input-field w-full md:w-40">
                        <option value="">All Status</option>
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                    </select>
                    <button onClick={() => fetchUsers(1)} className="btn-primary">Apply</button>
                </div>

                <UserTable
                    users={users}
                    loading={loading}
                    onStatusChange={handleStatusChange}
                    onDelete={(user) => setDeleteModal({ open: true, user, loading: false })}
                />

                <Pagination
                    currentPage={pagination.currentPage}
                    totalPages={pagination.totalPages}
                    totalItems={pagination.totalUsers}
                    itemsPerPage={pagination.limit}
                    onPageChange={(page) => fetchUsers(page)}
                />
            </div>

            <ConfirmModal
                isOpen={deleteModal.open}
                onClose={() => setDeleteModal({ open: false, user: null, loading: false })}
                onConfirm={handleDelete}
                title="Delete User"
                message={`Are you sure you want to delete ${deleteModal.user?.fullName}? This action cannot be undone.`}
                confirmText="Delete"
                confirmVariant="danger"
                loading={deleteModal.loading}
            />
        </div>
    )
}

export default AdminDashboard
