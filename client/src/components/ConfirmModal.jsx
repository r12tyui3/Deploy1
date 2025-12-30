import { HiOutlineExclamation, HiOutlineX } from 'react-icons/hi'

const ConfirmModal = ({
    isOpen,
    onClose,
    onConfirm,
    title,
    message,
    confirmText = 'Confirm',
    confirmVariant = 'danger',
    loading = false
}) => {
    if (!isOpen) return null

    const confirmButtonStyles = {
        danger: 'btn-danger',
        success: 'btn-success',
        primary: 'btn-primary'
    }

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div
                className="modal-content"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 rounded-lg text-dark-400 hover:text-white
                     hover:bg-dark-700/50 transition-colors"
                >
                    <HiOutlineX className="w-5 h-5" />
                </button>

                {/* Icon */}
                <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4
                        bg-red-500/20 rounded-full">
                    <HiOutlineExclamation className="w-8 h-8 text-red-400" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white text-center mb-2">
                    {title}
                </h3>

                {/* Message */}
                <p className="text-dark-300 text-center mb-6">
                    {message}
                </p>

                {/* Actions */}
                <div className="flex items-center justify-center space-x-3">
                    <button
                        onClick={onClose}
                        disabled={loading}
                        className="btn-secondary"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onConfirm}
                        disabled={loading}
                        className={confirmButtonStyles[confirmVariant]}
                    >
                        {loading ? 'Processing...' : confirmText}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ConfirmModal
