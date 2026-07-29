import { Link } from 'react-router-dom'
import { Swords, Code2, Globe } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-[rgb(30_30_60)] bg-[rgb(10_10_20)] mt-auto">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Swords className="h-4 w-4 text-violet-500" />
            <span className="font-semibold text-slate-400">ByteArena</span>
            <span>&copy; {new Date().getFullYear()}</span>
          </div>

          <div className="flex items-center gap-6 text-sm text-slate-500">
            <Link to="/problems" className="hover:text-slate-300 transition-colors">
              Problems
            </Link>
            <Link to="/leaderboard" className="hover:text-slate-300 transition-colors">
              Leaderboard
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-slate-300 transition-colors"
              aria-label="GitHub"
            >
              <Code2 className="h-5 w-5" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-slate-300 transition-colors"
              aria-label="Website"
            >
              <Globe className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
