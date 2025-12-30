import { useState } from 'react'
import {
    HiOutlineDotsVertical,
    HiOutlineCheck,
    HiOutlineBan,
    HiOutlineTrash,
    HiOutlineEye
} from 'react-icons/hi'

const UserTable = ({ users, onStatusChange, onDelete, loading }) => {
    const [openDropdown, setOpenDropdown] = useState(null)

    const formatDate = (dateString) => {
        if (!dateString) return 'Never'
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })
    }

    const toggleDropdown = (userId) => {
        setOpenDropdown(openDropdown === userId ? null : userId)
    }

    // Close dropdown when clicking outside
    const handleOutsideClick = () => {
        setOpenDropdown(null)
    }

    if (loading) {
        return (
            <div className="table-container">
                <div className="animate-pulse">
                    <div className="h-14 bg-dark-800/50" />
                    {[...Array(5)].map((_, i) => (
                        <div key={i} className="h-16 bg-dark-900/50 border-t border-dark-700/50" />
                    ))}
                </div>
            </div>
        )
    }

    if (!users?.length) {
        return (
            <div className="glass-card p-12 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-dark-700/50 
                        flex items-center justify-center">
                    <HiOutlineEye className="w-8 h-8 text-dark-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">No users found</h3>
                <p className="text-dark-400">Try adjusting your search or filter criteria.</p>
            </div>
        )
    }

    return (
        <div className="table-container" onClick={handleOutsideClick}>
            <table className="table">
                <thead>
                    <tr>
                        <th>User</th>
                        <th>Role</th>
                        <th>Status</th>
                        <th>Last Login</th>
                        <th>Joined</th>
                        <th className="text-right">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user) => (
                        <tr key={user.id} className="group">
                            {/* User info */}
                            <td>
                                <div className="flex items-center space-x-3">
                                    <div className="avatar">
                                        {user.fullName?.charAt(0).toUpperCase()}
                                    </div>
                                    <div>
                                        <p className="font-medium text-white">{user.fullName}</p>
                                        <p className="text-sm text-dark-400">{user.email}</p>
                                    </div>
                                </div>
                            </td>

                            {/* Role */}
                            <td>
                                <span className={`badge ${user.role === 'admin' ? 'badge-admin' : 'badge-user'
                                    }`}>
                                    {user.role}
                                </span>
                            </td>

                            {/* Status */}
                            <td>
                                <span className={`badge ${user.status === 'active' ? 'badge-active' : 'badge-inactive'
                                    }`}>
                                    {user.status}
                                </span>
                            </td>

                            {/* Last Login */}
                            <td className="text-dark-300 text-sm">
                                {formatDate(user.lastLogin)}
                            </td>

                            {/* Joined */}
                            <td className="text-dark-300 text-sm">
                                {formatDate(user.createdAt)}
                            </td>

                            {/* Actions */}
                            <td className="text-right">
                                <div className="relative inline-block">
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            toggleDropdown(user.id)
                                        }}
                                        className="p-2 rounded-lg text-dark-400 hover:text-white 
                               hover:bg-dark-700/50 transition-colors
                               opacity-0 group-hover:opacity-100"
                                    >
                                        <HiOutlineDotsVertical className="w-5 h-5" />
                                    </button>

                                    {/* Dropdown menu */}
                                    {openDropdown === user.id && (
                                        <div
                                            className="absolute right-0 top-full mt-1 w-48 py-2 
                                 glass-card z-10 animate-slide-down"
                                            onClick={(e) => e.stopPropagation()}
                                        >
                                            {user.status === 'active' ? (
                                                <button
                                                    onClick={() => {
                                                        onStatusChange(user.id, 'inactive')
                                                        setOpenDropdown(null)
                                                    }}
                                                    className="w-full flex items-center space-x-2 px-4 py-2 text-sm
                                     text-dark-300 hover:text-white hover:bg-dark-700/50"
                                                >
                                                    <HiOutlineBan className="w-4 h-4 text-orange-400" />
                                                    <span>Deactivate</span>
                                                </button>
                                            ) : (
                                                <button
                                                    onClick={() => {
                                                        onStatusChange(user.id, 'active')
                                                        setOpenDropdown(null)
                                                    }}
                                                    className="w-full flex items-center space-x-2 px-4 py-2 text-sm
                                     text-dark-300 hover:text-white hover:bg-dark-700/50"
                                                >
                                                    <HiOutlineCheck className="w-4 h-4 text-green-400" />
                                                    <span>Activate</span>
                                                </button>
                                            )}

                                            <button
                                                onClick={() => {
                                                    onDelete(user)
                                                    setOpenDropdown(null)
                                                }}
                                                className="w-full flex items-center space-x-2 px-4 py-2 text-sm
                                   text-red-400 hover:text-red-300 hover:bg-red-500/10"
                                            >
                                                <HiOutlineTrash className="w-4 h-4" />
                                                <span>Delete User</span>
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default UserTable
