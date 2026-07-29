import { cn } from '@/utils/cn'

interface CardProps {
  children: React.ReactNode
  className?: string
  variant?: 'default' | 'glass' | 'elevated'
  onClick?: () => void
}

export function Card({ children, className, variant = 'default', onClick }: CardProps) {
  const variants = {
    default: 'bg-[rgb(20_20_40)] border border-[rgb(30_30_60)]',
    glass: 'glass',
    elevated: 'bg-[rgb(26_26_52)] border border-[rgb(40_40_80)] shadow-xl shadow-black/30',
  }

  return (
    <div
      className={cn(
        'rounded-xl p-5 transition-all duration-200',
        variants[variant],
        onClick && 'cursor-pointer hover:border-violet-500/40 hover:shadow-lg hover:shadow-violet-900/20',
        className,
      )}
      onClick={onClick}
    >
      {children}
    </div>
  )
}

export function CardHeader({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('mb-4 flex items-center justify-between', className)}>{children}</div>
}

export function CardTitle({ children, className }: { children: React.ReactNode; className?: string }) {
  return <h3 className={cn('text-base font-semibold text-slate-100', className)}>{children}</h3>
}

export function CardContent({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('text-sm text-slate-300', className)}>{children}</div>
}
