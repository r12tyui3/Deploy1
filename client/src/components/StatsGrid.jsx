import {
    HiOutlineUsers,
    HiOutlineUserGroup,
    HiOutlineCheckCircle,
    HiOutlineXCircle
} from 'react-icons/hi'

const StatCard = ({ title, value, icon: Icon, color = 'primary', trend }) => {
    const colorStyles = {
        primary: {
            bg: 'from-primary-500/20 to-primary-600/10',
            icon: 'bg-primary-500/20 text-primary-400',
            border: 'border-primary-500/20'
        },
        secondary: {
            bg: 'from-secondary-500/20 to-secondary-600/10',
            icon: 'bg-secondary-500/20 text-secondary-400',
            border: 'border-secondary-500/20'
        },
        success: {
            bg: 'from-green-500/20 to-green-600/10',
            icon: 'bg-green-500/20 text-green-400',
            border: 'border-green-500/20'
        },
        danger: {
            bg: 'from-red-500/20 to-red-600/10',
            icon: 'bg-red-500/20 text-red-400',
            border: 'border-red-500/20'
        }
    }

    const styles = colorStyles[color]

    return (
        <div className={`
      stat-card relative overflow-hidden
      bg-gradient-to-br ${styles.bg}
      border ${styles.border}
    `}>
            {/* Background decoration */}
            <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full bg-white/5 blur-2xl" />

            <div className="relative flex items-center justify-between">
                <div>
                    <p className="text-sm font-medium text-dark-400 mb-1">{title}</p>
                    <p className="text-3xl font-bold text-white">{value}</p>
                    {trend && (
                        <p className={`text-sm mt-1 ${trend > 0 ? 'text-green-400' : 'text-red-400'}`}>
                            {trend > 0 ? '+' : ''}{trend}% from last month
                        </p>
                    )}
                </div>
                <div className={`p-3 rounded-xl ${styles.icon}`}>
                    <Icon className="w-8 h-8" />
                </div>
            </div>
        </div>
    )
}

const StatsGrid = ({ stats }) => {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
                title="Total Users"
                value={stats?.totalUsers || 0}
                icon={HiOutlineUsers}
                color="primary"
            />
            <StatCard
                title="Active Users"
                value={stats?.activeUsers || 0}
                icon={HiOutlineCheckCircle}
                color="success"
            />
            <StatCard
                title="Inactive Users"
                value={stats?.inactiveUsers || 0}
                icon={HiOutlineXCircle}
                color="danger"
            />
            <StatCard
                title="Admins"
                value={stats?.adminCount || 0}
                icon={HiOutlineUserGroup}
                color="secondary"
            />
        </div>
    )
}

export { StatCard, StatsGrid }
export default StatsGrid
