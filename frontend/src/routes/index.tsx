import { createBrowserRouter, Navigate } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import { PageWrapper } from '@/components/layout/PageWrapper'
import { ProtectedRoute, PublicRoute } from './ProtectedRoute'
import { PageSpinner } from '@/components/ui/Spinner'

const wrap = (Component: React.LazyExoticComponent<() => React.ReactElement>) => (
  <Suspense fallback={<PageSpinner />}>
    <Component />
  </Suspense>
)

// Lazy-loaded pages
const LoginPage        = lazy(() => import('@/pages/LoginPage'))
const RegisterPage     = lazy(() => import('@/pages/RegisterPage'))
const DashboardPage    = lazy(() => import('@/pages/DashboardPage'))
const ProblemsPage     = lazy(() => import('@/pages/ProblemsPage'))
const ProblemDetailPage = lazy(() => import('@/pages/ProblemDetailPage'))
const SubmissionsPage  = lazy(() => import('@/pages/SubmissionsPage'))
const LeaderboardPage  = lazy(() => import('@/pages/LeaderboardPage'))
const NotFoundPage     = lazy(() => import('@/pages/NotFoundPage'))

export const router = createBrowserRouter([
  // Public routes (redirect to dashboard if logged in)
  {
    element: <PublicRoute />,
    children: [
      { path: '/login',    element: wrap(LoginPage) },
      { path: '/register', element: wrap(RegisterPage) },
    ],
  },

  // Protected routes (redirect to login if not logged in)
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <PageWrapper />,
        children: [
          { path: '/',              element: <Navigate to="/dashboard" replace /> },
          { path: '/dashboard',     element: wrap(DashboardPage) },
          { path: '/problems',      element: wrap(ProblemsPage) },
          { path: '/problems/:slug', element: wrap(ProblemDetailPage) },
          { path: '/submissions',   element: wrap(SubmissionsPage) },
          { path: '/leaderboard',   element: wrap(LeaderboardPage) },
        ],
      },
    ],
  },

  { path: '*', element: wrap(NotFoundPage) },
])
