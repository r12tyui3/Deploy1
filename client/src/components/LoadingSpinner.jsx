const LoadingSpinner = ({ size = 'md', className = '' }) => {
    const sizeClasses = {
        sm: 'w-5 h-5',
        md: 'w-8 h-8',
        lg: 'w-12 h-12',
        xl: 'w-16 h-16'
    }

    return (
        <div className={`flex items-center justify-center ${className}`}>
            <div className={`${sizeClasses[size]} relative`}>
                {/* Outer ring */}
                <div className="absolute inset-0 rounded-full border-2 border-primary-500/20"></div>
                {/* Spinning arc */}
                <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-primary-500 animate-spin"></div>
                {/* Inner glow */}
                <div className="absolute inset-2 rounded-full bg-primary-500/10 animate-pulse"></div>
            </div>
        </div>
    )
}

export default LoadingSpinner
