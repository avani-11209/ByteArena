import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { Search, Filter, CheckCircle2 } from 'lucide-react'
import { problemsApi } from '@/api/problems'
import { Badge } from '@/components/ui/Badge'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { Pagination } from '@/components/ui/Pagination'
import { PageSpinner } from '@/components/ui/Spinner'
import { useDebounce } from '@/hooks/useDebounce'
import { formatAcceptanceRate } from '@/utils/formatDate'
import type { Difficulty } from '@/types'

const DIFFICULTIES: Array<{ label: string; value: Difficulty | '' }> = [
  { label: 'All', value: '' },
  { label: 'Easy', value: 'easy' },
  { label: 'Medium', value: 'medium' },
  { label: 'Hard', value: 'hard' },
]

export default function ProblemsPage() {
  const [search, setSearch] = useState('')
  const [difficulty, setDifficulty] = useState<Difficulty | ''>('')
  const [page, setPage] = useState(1)
  const PAGE_SIZE = 20

  const debouncedSearch = useDebounce(search, 400)

  const { data, isLoading } = useQuery({
    queryKey: ['problems', { search: debouncedSearch, difficulty, page }],
    queryFn: () =>
      problemsApi.list({
        search: debouncedSearch || undefined,
        difficulty: difficulty || undefined,
        page,
        page_size: PAGE_SIZE,
      }),
    placeholderData: (prev) => prev,
  })

  const totalPages = data ? Math.ceil(data.total / PAGE_SIZE) : 1

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-100">Problems</h1>
        <p className="mt-1 text-slate-400">
          {data ? `${data.total} challenges` : 'Browse all challenges'}
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Input
          id="problems-search"
          placeholder="Search problems..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1) }}
          leftIcon={<Search className="h-4 w-4" />}
          className="sm:max-w-sm"
        />
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-slate-500" />
          {DIFFICULTIES.map(({ label, value }) => (
            <button
              key={label}
              onClick={() => { setDifficulty(value); setPage(1) }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
                difficulty === value
                  ? 'bg-violet-600 text-white'
                  : 'text-slate-400 hover:text-slate-200 bg-[rgb(20_20_40)] border border-[rgb(40_40_80)] hover:border-violet-500/40'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="rounded-xl border border-[rgb(30_30_60)] overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[rgb(30_30_60)] bg-[rgb(15_15_30)]">
              <th className="px-5 py-3 text-left font-medium text-slate-500 w-12">#</th>
              <th className="px-5 py-3 text-left font-medium text-slate-500">Title</th>
              <th className="px-5 py-3 text-left font-medium text-slate-500 hidden md:table-cell">Tags</th>
              <th className="px-5 py-3 text-left font-medium text-slate-500">Difficulty</th>
              <th className="px-5 py-3 text-left font-medium text-slate-500 hidden sm:table-cell">Acceptance</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={5} className="py-16">
                  <PageSpinner />
                </td>
              </tr>
            ) : !data?.items.length ? (
              <tr>
                <td colSpan={5} className="py-16 text-center text-slate-500">
                  No problems found matching your filters.
                </td>
              </tr>
            ) : (
              data.items.map((problem, idx) => (
                <tr
                  key={problem.id}
                  className="border-b border-[rgb(30_30_60)] last:border-0 bg-[rgb(10_10_20)] hover:bg-[rgb(20_20_40)] transition-colors group"
                >
                  <td className="px-5 py-4 text-slate-500 tabular-nums">
                    {(page - 1) * PAGE_SIZE + idx + 1}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      {problem.is_solved && (
                        <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                      )}
                      <Link
                        to={`/problems/${problem.slug}`}
                        className="font-medium text-slate-200 group-hover:text-violet-300 transition-colors"
                      >
                        {problem.title}
                      </Link>
                    </div>
                  </td>
                  <td className="px-5 py-4 hidden md:table-cell">
                    <div className="flex flex-wrap gap-1">
                      {problem.tags.slice(0, 3).map((tag) => (
                        <Badge key={tag.id} variant="tag">{tag.name}</Badge>
                      ))}
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <Badge variant="difficulty" difficulty={problem.difficulty} />
                  </td>
                  <td className="px-5 py-4 text-slate-400 hidden sm:table-cell tabular-nums">
                    {formatAcceptanceRate(problem.acceptance_rate)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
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
