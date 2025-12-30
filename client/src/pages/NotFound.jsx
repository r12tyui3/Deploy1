import { Link } from 'react-router-dom'
import { HiOutlineHome, HiOutlineExclamationCircle } from 'react-icons/hi'

const NotFound = () => {
    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <div className="text-center">
                <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-primary-500/20 to-secondary-500/20 
                        rounded-full flex items-center justify-center animate-pulse-slow">
                    <HiOutlineExclamationCircle className="w-12 h-12 text-primary-400" />
                </div>
                <h1 className="text-6xl font-bold gradient-text mb-4">404</h1>
                <h2 className="text-2xl font-semibold text-white mb-2">Page Not Found</h2>
                <p className="text-dark-400 mb-8 max-w-md mx-auto">
                    The page you're looking for doesn't exist or has been moved.
                </p>
                <Link to="/dashboard" className="btn-primary inline-flex items-center space-x-2">
                    <HiOutlineHome className="w-5 h-5" />
                    <span>Back to Dashboard</span>
                </Link>
            </div>
        </div>
    )
}

export default NotFound
