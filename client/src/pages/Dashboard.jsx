import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'
import {
    HiOutlineUserCircle,
    HiOutlineShieldCheck,
    HiOutlineClock,
    HiOutlineArrowRight,
    HiOutlinePencil,
    HiOutlineKey
} from 'react-icons/hi'

const Dashboard = () => {
    const { user, isAdmin } = useAuth()

    const formatDate = (dateString) => {
        if (!dateString) return 'Never'
        return new Date(dateString).toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })
    }

    const quickActions = [
        {
            title: 'Edit Profile',
            description: 'Update your name and email',
            icon: HiOutlinePencil,
            link: '/profile',
            color: 'primary'
        },
        {
            title: 'Change Password',
            description: 'Keep your account secure',
            icon: HiOutlineKey,
            link: '/profile',
            color: 'secondary'
        }
    ]

    if (isAdmin()) {
        quickActions.push({
            title: 'Admin Panel',
            description: 'Manage all users',
            icon: HiOutlineShieldCheck,
            link: '/admin',
            color: 'success'
        })
    }

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            {/* Welcome Header */}
            <div className="mb-8 animate-fade-in">
                <h1 className="text-3xl font-bold text-white mb-2">
                    Welcome back, <span className="gradient-text">{user?.fullName?.split(' ')[0]}</span>! 👋
                </h1>
                <p className="text-dark-400">
                    Here's what's happening with your account today.
                </p>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Profile Card */}
                <div className="lg:col-span-2 glass-card p-6 animate-slide-up">
                    <div className="flex items-start justify-between mb-6">
                        <h2 className="text-xl font-semibold text-white">Your Profile</h2>
                        <Link
                            to="/profile"
                            className="text-sm text-primary-400 hover:text-primary-300 
                         flex items-center space-x-1 transition-colors"
                        >
                            <span>Edit</span>
                            <HiOutlineArrowRight className="w-4 h-4" />
                        </Link>
                    </div>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                        {/* Avatar */}
                        <div className="avatar avatar-lg bg-gradient-to-br from-primary-500 via-purple-500 to-secondary-500 
                            shadow-glow flex-shrink-0">
                            {user?.fullName?.charAt(0).toUpperCase()}
                        </div>

                        {/* Info */}
                        <div className="flex-1 space-y-4">
                            <div>
                                <h3 className="text-2xl font-bold text-white">{user?.fullName}</h3>
                                <p className="text-dark-400">{user?.email}</p>
                            </div>

                            <div className="flex flex-wrap gap-3">
                                {/* Role Badge */}
                                <div className={`badge ${user?.role === 'admin' ? 'badge-admin' : 'badge-user'}`}>
                                    <HiOutlineShieldCheck className="w-4 h-4 mr-1" />
                                    {user?.role?.charAt(0).toUpperCase() + user?.role?.slice(1)}
                                </div>

                                {/* Status Badge */}
                                <div className={`badge ${user?.status === 'active' ? 'badge-active' : 'badge-inactive'}`}>
                                    <HiOutlineUserCircle className="w-4 h-4 mr-1" />
                                    {user?.status?.charAt(0).toUpperCase() + user?.status?.slice(1)}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-dark-700/50">
                        <div className="glass-card p-4 bg-dark-800/30">
                            <div className="flex items-center space-x-3">
                                <div className="p-2 bg-primary-500/20 rounded-lg">
                                    <HiOutlineClock className="w-5 h-5 text-primary-400" />
                                </div>
                                <div>
                                    <p className="text-xs text-dark-400">Last Login</p>
                                    <p className="text-sm font-medium text-white">
                                        {formatDate(user?.lastLogin)}
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="glass-card p-4 bg-dark-800/30">
                            <div className="flex items-center space-x-3">
                                <div className="p-2 bg-secondary-500/20 rounded-lg">
                                    <HiOutlineUserCircle className="w-5 h-5 text-secondary-400" />
                                </div>
                                <div>
                                    <p className="text-xs text-dark-400">Member Since</p>
                                    <p className="text-sm font-medium text-white">
                                        {new Date(user?.createdAt).toLocaleDateString('en-US', {
                                            month: 'short',
                                            year: 'numeric'
                                        })}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="space-y-4 animate-slide-up" style={{ animationDelay: '100ms' }}>
                    <h2 className="text-xl font-semibold text-white">Quick Actions</h2>

                    {quickActions.map((action, index) => {
                        const Icon = action.icon
                        const colorStyles = {
                            primary: 'from-primary-500/20 to-primary-600/10 border-primary-500/20 hover:border-primary-500/40',
                            secondary: 'from-secondary-500/20 to-secondary-600/10 border-secondary-500/20 hover:border-secondary-500/40',
                            success: 'from-green-500/20 to-green-600/10 border-green-500/20 hover:border-green-500/40'
                        }
                        const iconStyles = {
                            primary: 'bg-primary-500/20 text-primary-400',
                            secondary: 'bg-secondary-500/20 text-secondary-400',
                            success: 'bg-green-500/20 text-green-400'
                        }

                        return (
                            <Link
                                key={index}
                                to={action.link}
                                className={`
                  block glass-card p-4 card-hover
                  bg-gradient-to-br ${colorStyles[action.color]}
                  group
                `}
                            >
                                <div className="flex items-center space-x-4">
                                    <div className={`p-3 rounded-xl ${iconStyles[action.color]}`}>
                                        <Icon className="w-6 h-6" />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-white font-medium group-hover:text-primary-300 transition-colors">
                                            {action.title}
                                        </h3>
                                        <p className="text-sm text-dark-400">{action.description}</p>
                                    </div>
                                    <HiOutlineArrowRight className="w-5 h-5 text-dark-500 group-hover:text-primary-400 
                                                   group-hover:translate-x-1 transition-all" />
                                </div>
                            </Link>
                        )
                    })}
                </div>
            </div>

            {/* Admin Notice */}
            {isAdmin() && (
                <div className="mt-8 glass-card p-6 bg-gradient-to-r from-primary-500/10 to-secondary-500/10 
                        border border-primary-500/20 animate-slide-up" style={{ animationDelay: '200ms' }}>
                    <div className="flex items-start space-x-4">
                        <div className="p-3 bg-primary-500/20 rounded-xl">
                            <HiOutlineShieldCheck className="w-8 h-8 text-primary-400" />
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold text-white mb-1">Admin Access</h3>
                            <p className="text-dark-400 mb-4">
                                You have administrator privileges. You can manage users, view system statistics,
                                and control account statuses from the Admin Panel.
                            </p>
                            <Link to="/admin" className="btn-primary inline-flex items-center space-x-2">
                                <span>Go to Admin Panel</span>
                                <HiOutlineArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Dashboard
