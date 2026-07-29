import { Link } from 'react-router-dom'
import { Swords, Home } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[rgb(10_10_20)] px-4">
      <div className="text-center animate-slide-up">
        <div className="inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-violet-600/10 border border-violet-500/20 mb-6">
          <Swords className="h-10 w-10 text-violet-500" />
        </div>
        <h1 className="text-8xl font-black gradient-text mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-slate-200 mb-2">Page Not Found</h2>
        <p className="text-slate-400 mb-8 max-w-sm mx-auto">
          Looks like this path doesn&apos;t exist in the arena. Head back to safety.
        </p>
        <Link to="/dashboard">
          <Button size="lg">
            <Home className="h-4 w-4" />
            Back to Dashboard
          </Button>
        </Link>
      </div>
    </div>
  )
}
