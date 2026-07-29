import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Trophy, Medal } from 'lucide-react'
import { leaderboardApi } from '@/api/leaderboard'
import { useAuthStore } from '@/store/authStore'
import { Card } from '@/components/ui/Card'
import { Pagination } from '@/components/ui/Pagination'
import { PageSpinner } from '@/components/ui/Spinner'
import { cn } from '@/utils/cn'

const rankBadge = (rank: number) => {
  if (rank === 1) return <Trophy className="h-5 w-5 text-amber-400" />
  if (rank === 2) return <Medal className="h-5 w-5 text-slate-300" />
  if (rank === 3) return <Medal className="h-5 w-5 text-amber-700" />
  return <span className="text-slate-500 tabular-nums text-sm font-medium">#{rank}</span>
}

export default function LeaderboardPage() {
  const [page, setPage] = useState(1)
  const currentUser = useAuthStore((s) => s.user)
  const PAGE_SIZE = 25

  const { data, isLoading } = useQuery({
    queryKey: ['leaderboard', { page }],
    queryFn: () => leaderboardApi.list({ page, page_size: PAGE_SIZE }),
    placeholderData: (prev) => prev,
    staleTime: 60_000,
  })

  const totalPages = data ? Math.ceil(data.total / PAGE_SIZE) : 1

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Header */}
      <div className="text-center">
        <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-500/10 border border-amber-500/20 mb-4">
          <Trophy className="h-8 w-8 text-amber-400" />
        </div>
        <h1 className="text-3xl font-bold text-slate-100">Leaderboard</h1>
        <p className="mt-1 text-slate-400">The best coders in the arena</p>
      </div>

      {/* Top 3 podium (page 1 only) */}
      {!isLoading && data && page === 1 && data.items.length >= 3 && (
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[data.items[1], data.items[0], data.items[2]].map((entry, podiumIdx) => {
            if (!entry) return null
            const positions = ['2nd', '1st', '3rd']
            const sizes = ['h-24', 'h-32', 'h-20']
            const colors = [
              'border-slate-400/30 bg-slate-400/5',
              'border-amber-400/40 bg-amber-400/5 glow-amber',
              'border-amber-700/30 bg-amber-700/5',
            ]
            return (
              <div key={entry.user.id} className={cn('flex flex-col items-center gap-2', podiumIdx === 1 && 'order-first sm:order-none')}>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-violet-600/20 border border-violet-500/30 text-sm font-bold text-violet-300">
                  {entry.user.username.charAt(0).toUpperCase()}
                </div>
                <p className="text-sm font-semibold text-slate-200 truncate max-w-full">{entry.user.username}</p>
                <p className="text-xs text-slate-500">{entry.solved_count} solved</p>
                <div className={cn('w-full rounded-t-xl border flex items-end justify-center pb-2', sizes[podiumIdx], colors[podiumIdx])}>
                  <span className="text-lg font-bold text-slate-300">{positions[podiumIdx]}</span>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Full table */}
      <Card variant="elevated" className="p-0 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[rgb(30_30_60)] bg-[rgb(15_15_30)]">
              <th className="px-5 py-3 text-left font-medium text-slate-500 w-16">Rank</th>
              <th className="px-5 py-3 text-left font-medium text-slate-500">Coder</th>
              <th className="px-5 py-3 text-left font-medium text-slate-500">Rating</th>
              <th className="px-5 py-3 text-left font-medium text-slate-500 hidden sm:table-cell">Solved</th>
              <th className="px-5 py-3 text-left font-medium text-slate-500 hidden md:table-cell">Acceptance</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr><td colSpan={5} className="py-16"><PageSpinner /></td></tr>
            ) : !data?.items.length ? (
              <tr><td colSpan={5} className="py-16 text-center text-slate-500">No data yet.</td></tr>
            ) : (
              data.items.map((entry) => {
                const isMe = entry.user.id === currentUser?.id
                return (
                  <tr
                    key={entry.user.id}
                    className={cn(
                      'border-b border-[rgb(30_30_60)] last:border-0 transition-colors',
                      isMe
                        ? 'bg-violet-600/10 border-violet-500/20'
                        : 'bg-[rgb(10_10_20)] hover:bg-[rgb(20_20_40)]',
                    )}
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-center w-8">
                        {rankBadge(entry.rank)}
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-600/20 border border-violet-500/20 text-xs font-bold text-violet-300 shrink-0">
                          {entry.user.username.charAt(0).toUpperCase()}
                        </div>
                        <span className={cn('font-medium', isMe ? 'text-violet-300' : 'text-slate-200')}>
                          {entry.user.username}
                          {isMe && <span className="ml-2 text-xs text-violet-400">(you)</span>}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 font-bold text-violet-400 tabular-nums">
                      {entry.user.rating}
                    </td>
                    <td className="px-5 py-3.5 text-slate-300 tabular-nums hidden sm:table-cell">
                      {entry.solved_count}
                    </td>
                    <td className="px-5 py-3.5 text-slate-400 tabular-nums hidden md:table-cell">
                      {(entry.acceptance_rate * 100).toFixed(1)}%
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </Card>

      {data && data.total > PAGE_SIZE && (
        <Pagination
          page={page}
          totalPages={totalPages}
          hasNext={data.has_next}
          hasPrev={data.has_prev}
          onNext={() => setPage((p) => p + 1)}
          onPrev={() => setPage((p) => p - 1)}
        />
      )}
    </div>
  )
}
