import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { submissionsApi } from '@/api/submissions'
import { Badge } from '@/components/ui/Badge'
import { Pagination } from '@/components/ui/Pagination'
import { PageSpinner } from '@/components/ui/Spinner'
import { formatRelative, formatRuntime, formatMemory } from '@/utils/formatDate'

export default function SubmissionsPage() {
  const [page, setPage] = useState(1)
  const PAGE_SIZE = 20

  const { data, isLoading } = useQuery({
    queryKey: ['submissions', { page }],
    queryFn: () => submissionsApi.list({ page, page_size: PAGE_SIZE }),
    placeholderData: (prev) => prev,
  })

  const totalPages = data ? Math.ceil(data.total / PAGE_SIZE) : 1

  return (
    <div className="space-y-6 animate-slide-up">
      <div>
        <h1 className="text-3xl font-bold text-slate-100">My Submissions</h1>
        <p className="mt-1 text-slate-400">
          {data ? `${data.total} submissions` : 'Your submission history'}
        </p>
      </div>

      <div className="rounded-xl border border-[rgb(30_30_60)] overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[rgb(30_30_60)] bg-[rgb(15_15_30)]">
              <th className="px-5 py-3 text-left font-medium text-slate-500">Problem</th>
              <th className="px-5 py-3 text-left font-medium text-slate-500">Status</th>
              <th className="px-5 py-3 text-left font-medium text-slate-500 hidden sm:table-cell">Language</th>
              <th className="px-5 py-3 text-left font-medium text-slate-500 hidden md:table-cell">Runtime</th>
              <th className="px-5 py-3 text-left font-medium text-slate-500 hidden md:table-cell">Memory</th>
              <th className="px-5 py-3 text-left font-medium text-slate-500 hidden lg:table-cell">Submitted</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr><td colSpan={6} className="py-16"><PageSpinner /></td></tr>
            ) : !data?.items.length ? (
              <tr>
                <td colSpan={6} className="py-16 text-center text-slate-500">
                  No submissions yet.{' '}
                  <Link to="/problems" className="text-violet-400 hover:underline">Start solving</Link>
                </td>
              </tr>
            ) : (
              data.items.map((sub) => (
                <tr
                  key={sub.id}
                  className="border-b border-[rgb(30_30_60)] last:border-0 bg-[rgb(10_10_20)] hover:bg-[rgb(20_20_40)] transition-colors"
                >
                  <td className="px-5 py-3.5">
                    <Link
                      to={`/problems/${sub.problem_slug}`}
                      className="font-medium text-slate-200 hover:text-violet-300 transition-colors"
                    >
                      {sub.problem_title}
                    </Link>
                  </td>
                  <td className="px-5 py-3.5">
                    <Badge variant="status" status={sub.status} />
                  </td>
                  <td className="px-5 py-3.5 hidden sm:table-cell">
                    <code className="text-xs px-2 py-0.5 rounded bg-[rgb(20_20_40)] border border-[rgb(40_40_80)] text-slate-300">
                      {sub.language}
                    </code>
                  </td>
                  <td className="px-5 py-3.5 hidden md:table-cell text-slate-400 tabular-nums text-xs">
                    {formatRuntime(sub.runtime_ms)}
                  </td>
                  <td className="px-5 py-3.5 hidden md:table-cell text-slate-400 tabular-nums text-xs">
                    {formatMemory(sub.memory_kb)}
                  </td>
                  <td className="px-5 py-3.5 hidden lg:table-cell text-slate-500 text-xs">
                    {formatRelative(sub.created_at)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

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
