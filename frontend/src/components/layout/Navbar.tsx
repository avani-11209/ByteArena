import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Swords, LayoutDashboard, ListChecks, Trophy, FileText, LogOut, User, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useAuthStore } from '@/store/authStore'
import { Button } from '@/components/ui/Button'
import { cn } from '@/utils/cn'

const navLinks = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/problems', label: 'Problems', icon: ListChecks },
  { to: '/submissions', label: 'Submissions', icon: FileText },
  { to: '/leaderboard', label: 'Leaderboard', icon: Trophy },
]

export function Navbar() {
  const { user, isAuthenticated, logout } = useAuthStore()
  const [mobileOpen, setMobileOpen] = useState(false)
  const navigate = useNavigate()

  return (
    <header className="sticky top-0 z-50 border-b border-[rgb(30_30_60)] bg-[rgb(10_10_20)]/90 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2.5 font-bold text-xl tracking-tight group"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-600 shadow-lg shadow-violet-900/50 group-hover:shadow-violet-700/60 transition-shadow">
            <Swords className="h-4 w-4 text-white" />
          </div>
          <span className="gradient-text">ByteArena</span>
        </Link>

        {/* Desktop nav links */}
        {isAuthenticated && (
          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map(({ to, label, icon: Icon }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                      isActive
                        ? 'bg-violet-500/15 text-violet-300'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-white/5',
                    )
                  }
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        )}

        {/* Right side */}
        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <button
                onClick={() => navigate('/profile')}
                className="flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm text-slate-300 hover:bg-white/5 transition-colors"
              >
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-violet-600/30 border border-violet-500/30">
                  <User className="h-3.5 w-3.5 text-violet-300" />
                </div>
                <span className="hidden sm:block font-medium">{user?.username ?? 'Profile'}</span>
              </button>
              <Button
                variant="ghost"
                size="sm"
                onClick={logout}
                aria-label="Log out"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:block">Logout</span>
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" onClick={() => navigate('/login')}>
                Login
              </Button>
              <Button size="sm" onClick={() => navigate('/register')}>
                Sign Up
              </Button>
            </>
          )}

          {/* Mobile toggle */}
          <button
            className="md:hidden text-slate-400 hover:text-slate-200 ml-1"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && isAuthenticated && (
        <div className="md:hidden border-t border-[rgb(30_30_60)] bg-[rgb(10_10_20)] px-4 py-3 animate-fade-in">
          <ul className="flex flex-col gap-1">
            {navLinks.map(({ to, label, icon: Icon }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-violet-500/15 text-violet-300'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-white/5',
                    )
                  }
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
