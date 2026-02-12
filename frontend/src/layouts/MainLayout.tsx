import { Outlet, Link } from 'react-router-dom'
import { useAuthStore } from '@/store/auth.store'
import { ROUTES } from '@/constants/app'

const MainLayout = () => {
    const { user, clearAuth } = useAuthStore()

    const handleLogout = () => {
        clearAuth()
        window.location.href = ROUTES.LOGIN
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <nav className="bg-white shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex">
                            <div className="flex-shrink-0 flex items-center">
                                <Link to={ROUTES.DASHBOARD} className="text-xl font-bold text-primary-600">
                                    KodNestCareers
                                </Link>
                            </div>
                            <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                                <Link
                                    to={ROUTES.DASHBOARD}
                                    className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium"
                                >
                                    Dashboard
                                </Link>
                                <Link
                                    to={ROUTES.JOBS}
                                    className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium"
                                >
                                    Jobs
                                </Link>
                                <Link
                                    to={ROUTES.APPLICATIONS}
                                    className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium"
                                >
                                    Applications
                                </Link>
                                <Link
                                    to={ROUTES.RESUME}
                                    className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium"
                                >
                                    Resume
                                </Link>
                                <Link
                                    to={ROUTES.READINESS}
                                    className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium"
                                >
                                    Readiness
                                </Link>
                            </div>
                        </div>
                        <div className="flex items-center">
                            <Link
                                to={ROUTES.NOTIFICATIONS}
                                className="p-1 rounded-full text-gray-400 hover:text-gray-500 mr-4"
                            >
                                <span className="sr-only">View notifications</span>
                                🔔
                            </Link>
                            <div className="ml-3 relative flex items-center space-x-4">
                                <span className="text-sm text-gray-700">{user?.firstName}</span>
                                <button
                                    onClick={handleLogout}
                                    className="text-sm text-gray-500 hover:text-gray-700"
                                >
                                    Logout
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                <Outlet />
            </main>
        </div>
    )
}

export default MainLayout
