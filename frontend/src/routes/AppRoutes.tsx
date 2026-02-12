import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from '@/store/auth.store'
import { ROUTES } from '@/constants/app'
import MainLayout from '@/layouts/MainLayout'
import HomePage from '@/pages/HomePage'
import LoginPage from '@/pages/LoginPage'
import RegisterPage from '@/pages/RegisterPage'
import DashboardPage from '@/pages/DashboardPage'
import JobsPage from '@/pages/JobsPage'
import JobDetailPage from '@/pages/JobDetailPage'
import ApplicationsPage from '@/pages/ApplicationsPage'
import ResumePage from '@/pages/ResumePage'
import ReadinessPage from '@/pages/ReadinessPage'
import NotificationsPage from '@/pages/NotificationsPage'
import ProfilePage from '@/pages/ProfilePage'

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
    const { isAuthenticated } = useAuthStore()
    return isAuthenticated ? <>{children}</> : <Navigate to={ROUTES.LOGIN} replace />
}

const AppRoutes = () => {
    return (
        <Routes>
            <Route path={ROUTES.HOME} element={<HomePage />} />
            <Route path={ROUTES.LOGIN} element={<LoginPage />} />
            <Route path={ROUTES.REGISTER} element={<RegisterPage />} />

            <Route element={<MainLayout />}>
                <Route
                    path={ROUTES.DASHBOARD}
                    element={
                        <ProtectedRoute>
                            <DashboardPage />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path={ROUTES.JOBS}
                    element={
                        <ProtectedRoute>
                            <JobsPage />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path={ROUTES.JOB_DETAIL}
                    element={
                        <ProtectedRoute>
                            <JobDetailPage />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path={ROUTES.APPLICATIONS}
                    element={
                        <ProtectedRoute>
                            <ApplicationsPage />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path={ROUTES.RESUME}
                    element={
                        <ProtectedRoute>
                            <ResumePage />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path={ROUTES.READINESS}
                    element={
                        <ProtectedRoute>
                            <ReadinessPage />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path={ROUTES.NOTIFICATIONS}
                    element={
                        <ProtectedRoute>
                            <NotificationsPage />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path={ROUTES.PROFILE}
                    element={
                        <ProtectedRoute>
                            <ProfilePage />
                        </ProtectedRoute>
                    }
                />
            </Route>
        </Routes>
    )
}

export default AppRoutes
