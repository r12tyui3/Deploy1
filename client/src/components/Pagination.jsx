import { HiOutlineChevronLeft, HiOutlineChevronRight } from 'react-icons/hi'

const Pagination = ({
    currentPage,
    totalPages,
    onPageChange,
    totalItems,
    itemsPerPage
}) => {
    const startItem = (currentPage - 1) * itemsPerPage + 1
    const endItem = Math.min(currentPage * itemsPerPage, totalItems)

    // Generate page numbers to display
    const getPageNumbers = () => {
        const pages = []
        const maxPagesToShow = 5

        if (totalPages <= maxPagesToShow) {
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i)
            }
        } else {
            // Always show first page
            pages.push(1)

            // Calculate range around current page
            let start = Math.max(2, currentPage - 1)
            let end = Math.min(totalPages - 1, currentPage + 1)

            // Adjust if at the beginning
            if (currentPage <= 3) {
                end = 4
            }

            // Adjust if at the end
            if (currentPage >= totalPages - 2) {
                start = totalPages - 3
            }

            // Add ellipsis if needed
            if (start > 2) {
                pages.push('...')
            }

            // Add middle pages
            for (let i = start; i <= end; i++) {
                pages.push(i)
            }

            // Add ellipsis if needed
            if (end < totalPages - 1) {
                pages.push('...')
            }

            // Always show last page
            pages.push(totalPages)
        }

        return pages
    }

    if (totalPages <= 1) return null

    return (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
            {/* Info */}
            <div className="text-sm text-dark-400">
                Showing <span className="font-medium text-white">{startItem}</span> to{' '}
                <span className="font-medium text-white">{endItem}</span> of{' '}
                <span className="font-medium text-white">{totalItems}</span> users
            </div>

            {/* Pagination controls */}
            <div className="flex items-center space-x-1">
                {/* Previous button */}
                <button
                    onClick={() => onPageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="p-2 rounded-lg text-dark-400 hover:text-white hover:bg-dark-700/50
                     disabled:opacity-50 disabled:cursor-not-allowed
                     transition-all duration-200"
                >
                    <HiOutlineChevronLeft className="w-5 h-5" />
                </button>

                {/* Page numbers */}
                {getPageNumbers().map((page, index) => (
                    page === '...' ? (
                        <span key={`ellipsis-${index}`} className="px-3 py-2 text-dark-400">
                            ...
                        </span>
                    ) : (
                        <button
                            key={page}
                            onClick={() => onPageChange(page)}
                            className={`
                min-w-[40px] h-10 rounded-lg font-medium text-sm
                transition-all duration-200
                ${currentPage === page
                                    ? 'bg-primary-500/20 text-primary-300 border border-primary-500/30'
                                    : 'text-dark-400 hover:text-white hover:bg-dark-700/50'
                                }
              `}
                        >
                            {page}
                        </button>
                    )
                ))}

                {/* Next button */}
                <button
                    onClick={() => onPageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="p-2 rounded-lg text-dark-400 hover:text-white hover:bg-dark-700/50
                     disabled:opacity-50 disabled:cursor-not-allowed
                     transition-all duration-200"
                >
                    <HiOutlineChevronRight className="w-5 h-5" />
                </button>
            </div>
        </div>
    )
}

export default Pagination
