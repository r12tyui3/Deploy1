import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import {
    HiOutlineHome,
    HiOutlineUser,
    HiOutlineUserGroup,
    HiOutlineLogout,
    HiOutlineMenu,
    HiOutlineX,
    HiOutlineShieldCheck
} from 'react-icons/hi'

const Navbar = () => {
    const { user, logout, isAdmin } = useAuth()
    const location = useLocation()
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    const navigation = [
        { name: 'Dashboard', href: '/dashboard', icon: HiOutlineHome },
        { name: 'Profile', href: '/profile', icon: HiOutlineUser },
    ]

    // Add admin link if user is admin
    if (isAdmin()) {
        navigation.push({
            name: 'Admin Panel',
            href: '/admin',
            icon: HiOutlineUserGroup
        })
    }

    const isActive = (path) => location.pathname === path

    const handleLogout = async () => {
        setMobileMenuOpen(false)
        await logout()
    }

    return (
        <nav className="sticky top-0 z-50 glass-card mx-4 mt-4 rounded-2xl border-dark-700/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <div className="flex items-center">
                        <Link to="/dashboard" className="flex items-center space-x-2">
                            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center">
                                <HiOutlineShieldCheck className="w-6 h-6 text-white" />
                            </div>
                            <span className="text-xl font-bold gradient-text hidden sm:block">
                                UserHub
                            </span>
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-1">
                        {navigation.map((item) => {
                            const Icon = item.icon
                            return (
                                <Link
                                    key={item.name}
                                    to={item.href}
                                    className={`
                    flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-medium
                    transition-all duration-200
                    ${isActive(item.href)
                                            ? 'bg-primary-500/20 text-primary-300 shadow-glow'
                                            : 'text-dark-300 hover:text-white hover:bg-dark-700/50'
                                        }
                  `}
                                >
                                    <Icon className="w-5 h-5" />
                                    <span>{item.name}</span>
                                </Link>
                            )
                        })}
                    </div>

                    {/* User Info & Logout */}
                    <div className="hidden md:flex items-center space-x-4">
                        {/* User Badge */}
                        <div className="flex items-center space-x-3 px-4 py-2 bg-dark-800/50 rounded-xl">
                            <div className="avatar">
                                {user?.fullName?.charAt(0).toUpperCase()}
                            </div>
                            <div className="flex flex-col">
                                <span className="text-sm font-medium text-white">
                                    {user?.fullName?.split(' ')[0]}
                                </span>
                                <span className={`text-xs ${user?.role === 'admin' ? 'text-primary-400' : 'text-secondary-400'
                                    }`}>
                                    {user?.role?.charAt(0).toUpperCase() + user?.role?.slice(1)}
                                </span>
                            </div>
                        </div>

                        {/* Logout Button */}
                        <button
                            onClick={handleLogout}
                            className="flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-medium
                         text-red-400 hover:text-red-300 hover:bg-red-500/10
                         transition-all duration-200"
                        >
                            <HiOutlineLogout className="w-5 h-5" />
                            <span>Logout</span>
                        </button>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="p-2 rounded-xl text-dark-300 hover:text-white hover:bg-dark-700/50
                         transition-all duration-200"
                        >
                            {mobileMenuOpen ? (
                                <HiOutlineX className="w-6 h-6" />
                            ) : (
                                <HiOutlineMenu className="w-6 h-6" />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation */}
            {mobileMenuOpen && (
                <div className="md:hidden border-t border-dark-700/50 px-4 py-4 space-y-2 animate-slide-down">
                    {/* User Info */}
                    <div className="flex items-center space-x-3 px-4 py-3 bg-dark-800/50 rounded-xl mb-4">
                        <div className="avatar">
                            {user?.fullName?.charAt(0).toUpperCase()}
                        </div>
                        <div className="flex flex-col">
                            <span className="text-sm font-medium text-white">
                                {user?.fullName}
                            </span>
                            <span className={`text-xs ${user?.role === 'admin' ? 'text-primary-400' : 'text-secondary-400'
                                }`}>
                                {user?.role?.charAt(0).toUpperCase() + user?.role?.slice(1)}
                            </span>
                        </div>
                    </div>

                    {/* Navigation Links */}
                    {navigation.map((item) => {
                        const Icon = item.icon
                        return (
                            <Link
                                key={item.name}
                                to={item.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`
                  flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium
                  transition-all duration-200
                  ${isActive(item.href)
                                        ? 'bg-primary-500/20 text-primary-300'
                                        : 'text-dark-300 hover:text-white hover:bg-dark-700/50'
                                    }
                `}
                            >
                                <Icon className="w-5 h-5" />
                                <span>{item.name}</span>
                            </Link>
                        )
                    })}

                    {/* Logout */}
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium
                       text-red-400 hover:text-red-300 hover:bg-red-500/10
                       transition-all duration-200"
                    >
                        <HiOutlineLogout className="w-5 h-5" />
                        <span>Logout</span>
                    </button>
                </div>
            )}
        </nav>
    )
}

export default Navbar
