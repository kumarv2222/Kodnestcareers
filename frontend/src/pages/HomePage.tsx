import { Link } from 'react-router-dom'
import { ROUTES } from '@/constants/app'

const HomePage = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="text-center">
                    <h1 className="text-5xl font-bold text-gray-900 mb-6">
                        Welcome to KodNestCareers
                    </h1>
                    <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                        Your intelligent job notification tracker. Get matched with relevant opportunities
                        and never miss a career move.
                    </p>
                    <div className="flex justify-center space-x-4">
                        <Link
                            to={ROUTES.REGISTER}
                            className="px-8 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition"
                        >
                            Get Started
                        </Link>
                        <Link
                            to={ROUTES.LOGIN}
                            className="px-8 py-3 bg-white text-primary-600 rounded-lg border border-primary-600 hover:bg-primary-50 transition"
                        >
                            Login
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default HomePage
