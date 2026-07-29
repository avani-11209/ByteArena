import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { Trophy, CheckCircle2, Flame, TrendingUp } from 'lucide-react'
import { useAuthStore } from '@/store/authStore'
import { submissionsApi } from '@/api/submissions'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { PageSpinner } from '@/components/ui/Spinner'
import { formatRelative } from '@/utils/formatDate'

export default function DashboardPage() {
  const user = useAuthStore((s) => s.user)

  const { data: submissionsData, isLoading } = useQuery({
    queryKey: ['submissions', 'recent'],
    queryFn: () => submissionsApi.list({ page: 1, page_size: 5 }),
  })

  const stats = [
    {
      label: 'Problems Solved',
      value: user?.solved_count ?? 0,
      icon: CheckCircle2,
      color: 'text-emerald-400',
      bg: 'bg-emerald-400/10',
    },
    {
      label: 'Rating',
      value: user?.rating ?? 0,
      icon: TrendingUp,
      color: 'text-violet-400',
      bg: 'bg-violet-400/10',
    },
    {
      label: 'Submissions',
      value: user?.submission_count ?? 0,
      icon: Flame,
      color: 'text-amber-400',
      bg: 'bg-amber-400/10',
    },
    {
      label: 'Rank',
      value: user?.rank ? `#${user.rank}` : '—',
      icon: Trophy,
      color: 'text-cyan-400',
      bg: 'bg-cyan-400/10',
    },
  ]

  return (
    <div className="space-y-8 animate-slide-up">
      {/* Hero greeting */}
      <div>
        <h1 className="text-3xl font-bold text-slate-100">
          Welcome back,{' '}
          <span className="gradient-text">{user?.username ?? 'Coder'}</span> 👋
        </h1>
        <p className="mt-1 text-slate-400">Here's your performance overview.</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, color, bg }) => (
          <Card key={label} variant="elevated">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">{label}</p>
                <p className="mt-2 text-3xl font-bold text-slate-100">{value}</p>
              </div>
              <div className={`${bg} rounded-lg p-2.5`}>
                <Icon className={`h-5 w-5 ${color}`} />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Recent submissions */}
      <Card variant="elevated">
        <CardHeader>
          <CardTitle>Recent Submissions</CardTitle>
          <Link
            to="/submissions"
            className="text-xs text-violet-400 hover:text-violet-300 transition-colors font-medium"
          >
            View all →
          </Link>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <PageSpinner />
          ) : !submissionsData?.items.length ? (
            <div className="py-8 text-center text-slate-500">
              <p>No submissions yet.</p>
              <Link to="/problems" className="mt-2 inline-block text-violet-400 hover:text-violet-300 text-sm">
                Solve your first problem →
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[rgb(30_30_60)]">
              {submissionsData.items.map((sub) => (
                <li key={sub.id} className="flex items-center justify-between py-3 gap-4">
                  <Link
                    to={`/problems/${sub.problem_slug}`}
                    className="text-sm font-medium text-slate-200 hover:text-violet-300 transition-colors truncate"
                  >
                    {sub.problem_title}
                  </Link>
                  <div className="flex items-center gap-3 shrink-0">
                    <Badge variant="status" status={sub.status} />
                    <span className="text-xs text-slate-500 hidden sm:block">
                      {formatRelative(sub.created_at)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>

      {/* Quick actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link to="/problems">
          <Card
            variant="elevated"
            className="group hover:border-violet-500/40 cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-600/20 group-hover:bg-violet-600/30 transition-colors">
                <Flame className="h-6 w-6 text-violet-400" />
              </div>
              <div>
                <p className="font-semibold text-slate-100">Solve a Problem</p>
                <p className="text-xs text-slate-500 mt-0.5">Browse and solve challenges</p>
              </div>
            </div>
          </Card>
        </Link>
        <Link to="/leaderboard">
          <Card
            variant="elevated"
            className="group hover:border-amber-500/40 cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-600/20 group-hover:bg-amber-600/30 transition-colors">
                <Trophy className="h-6 w-6 text-amber-400" />
              </div>
              <div>
                <p className="font-semibold text-slate-100">Leaderboard</p>
                <p className="text-xs text-slate-500 mt-0.5">See where you stand</p>
              </div>
            </div>
          </Card>
        </Link>
      </div>
    </div>
  )
}
