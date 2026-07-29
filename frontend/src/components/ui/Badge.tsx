import { cn } from '@/utils/cn'
import type { Difficulty, SubmissionStatus } from '@/types'

interface BadgeProps {
  children?: React.ReactNode
  variant?: 'difficulty' | 'status' | 'tag' | 'default'
  difficulty?: Difficulty
  status?: SubmissionStatus
  className?: string
}

const difficultyMap: Record<Difficulty, string> = {
  easy: 'badge-easy',
  medium: 'badge-medium',
  hard: 'badge-hard',
}

const statusMap: Record<SubmissionStatus, string> = {
  accepted: 'text-emerald-400 bg-emerald-400/10',
  wrong_answer: 'text-red-400 bg-red-400/10',
  time_limit_exceeded: 'text-amber-400 bg-amber-400/10',
  memory_limit_exceeded: 'text-orange-400 bg-orange-400/10',
  runtime_error: 'text-pink-400 bg-pink-400/10',
  compilation_error: 'text-rose-400 bg-rose-400/10',
  pending: 'text-slate-400 bg-slate-400/10',
  running: 'text-cyan-400 bg-cyan-400/10',
}

const statusLabels: Record<SubmissionStatus, string> = {
  accepted: 'Accepted',
  wrong_answer: 'Wrong Answer',
  time_limit_exceeded: 'TLE',
  memory_limit_exceeded: 'MLE',
  runtime_error: 'Runtime Error',
  compilation_error: 'Compile Error',
  pending: 'Pending',
  running: 'Running',
}

export function Badge({ children, variant = 'default', difficulty, status, className }: BadgeProps) {
  const base = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wide'

  if (variant === 'difficulty' && difficulty) {
    return <span className={cn(base, difficultyMap[difficulty], className)}>{difficulty}</span>
  }

  if (variant === 'status' && status) {
    return (
      <span className={cn(base, statusMap[status], className)}>
        {statusLabels[status]}
      </span>
    )
  }

  if (variant === 'tag') {
    return (
      <span
        className={cn(
          'inline-flex items-center px-2 py-0.5 rounded text-xs font-medium',
          'text-violet-300 bg-violet-500/10 border border-violet-500/20',
          className,
        )}
      >
        {children}
      </span>
    )
  }

  return (
    <span
      className={cn(base, 'text-slate-300 bg-slate-500/10 border border-slate-500/20', className)}
    >
      {children}
    </span>
  )
}
