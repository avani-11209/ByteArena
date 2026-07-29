import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { ArrowLeft, Play, ChevronDown } from 'lucide-react'
import Editor from '@monaco-editor/react'
import { problemsApi } from '@/api/problems'
import { submissionsApi } from '@/api/submissions'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { PageSpinner } from '@/components/ui/Spinner'
import type { Language } from '@/types'
import toast from 'react-hot-toast'

const LANGUAGES: Language[] = ['python', 'javascript', 'typescript', 'cpp', 'java', 'go', 'rust']

const STARTER_CODE: Record<Language, string> = {
  python: '# Write your solution here\ndef solution():\n    pass\n',
  javascript: '// Write your solution here\nfunction solution() {\n    \n}\n',
  typescript: '// Write your solution here\nfunction solution(): void {\n    \n}\n',
  cpp: '#include <bits/stdc++.h>\nusing namespace std;\n\n// Write your solution here\nvoid solution() {\n    \n}\n',
  java: 'class Solution {\n    // Write your solution here\n    public void solution() {\n        \n    }\n}\n',
  go: 'package main\n\n// Write your solution here\nfunc solution() {\n    \n}\n',
  rust: '// Write your solution here\nfn solution() {\n    \n}\n',
}

export default function ProblemDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const [language, setLanguage] = useState<Language>('python')
  const [code, setCode] = useState(STARTER_CODE.python)
  const [langOpen, setLangOpen] = useState(false)
  const queryClient = useQueryClient()

  const { data: problem, isLoading } = useQuery({
    queryKey: ['problem', slug],
    queryFn: () => problemsApi.getBySlug(slug!),
    enabled: !!slug,
  })

  const submitMutation = useMutation({
    mutationFn: () =>
      submissionsApi.submit({ problem_id: problem!.id, language, code }),
    onSuccess: (submission) => {
      toast.success(`Submitted! Status: ${submission.status.replace('_', ' ')}`)
      queryClient.invalidateQueries({ queryKey: ['submissions'] })
    },
    onError: () => toast.error('Submission failed. Please try again.'),
  })

  function handleLanguageChange(lang: Language) {
    setLanguage(lang)
    setCode(STARTER_CODE[lang])
    setLangOpen(false)
  }

  if (isLoading) return <PageSpinner />
  if (!problem) return (
    <div className="text-center py-20 text-slate-500">
      Problem not found.{' '}
      <Link to="/problems" className="text-violet-400 hover:underline">Back to problems</Link>
    </div>
  )

  return (
    <div className="animate-slide-up">
      {/* Back link */}
      <Link
        to="/problems"
        className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-slate-200 transition-colors mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        All Problems
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100vh-14rem)]">
        {/* Left panel — Problem description */}
        <div className="flex flex-col gap-4 overflow-y-auto pr-1">
          <div>
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-2xl font-bold text-slate-100">{problem.title}</h1>
              <Badge variant="difficulty" difficulty={problem.difficulty} />
            </div>
            <div className="flex flex-wrap gap-2 mt-3">
              {problem.tags.map((tag) => (
                <Badge key={tag.id} variant="tag">{tag.name}</Badge>
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="rounded-xl border border-[rgb(30_30_60)] bg-[rgb(15_15_30)] p-5">
            <div
              className="prose prose-invert prose-sm max-w-none text-slate-300 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: problem.description }}
            />
          </div>

          {/* Examples */}
          {problem.examples.map((ex, i) => (
            <div key={i} className="rounded-xl border border-[rgb(30_30_60)] bg-[rgb(15_15_30)] p-5">
              <h3 className="text-sm font-semibold text-slate-300 mb-3">Example {i + 1}</h3>
              <div className="space-y-2 text-sm font-mono">
                <div>
                  <span className="text-slate-500">Input: </span>
                  <code className="text-slate-200">{ex.input}</code>
                </div>
                <div>
                  <span className="text-slate-500">Output: </span>
                  <code className="text-slate-200">{ex.output}</code>
                </div>
                {ex.explanation && (
                  <div>
                    <span className="text-slate-500">Explanation: </span>
                    <span className="text-slate-300">{ex.explanation}</span>
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Constraints */}
          {problem.constraints && (
            <div className="rounded-xl border border-[rgb(30_30_60)] bg-[rgb(15_15_30)] p-5">
              <h3 className="text-sm font-semibold text-slate-300 mb-2">Constraints</h3>
              <p className="text-sm text-slate-400 font-mono">{problem.constraints}</p>
            </div>
          )}
        </div>

        {/* Right panel — Code editor */}
        <div className="flex flex-col gap-3">
          {/* Editor header */}
          <div className="flex items-center justify-between">
            {/* Language selector */}
            <div className="relative">
              <button
                onClick={() => setLangOpen((o) => !o)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[rgb(20_20_40)] border border-[rgb(40_40_80)] text-sm text-slate-200 hover:border-violet-500/40 transition-colors"
              >
                {language}
                <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
              </button>
              {langOpen && (
                <div className="absolute top-full left-0 mt-1 z-20 w-36 rounded-lg border border-[rgb(40_40_80)] bg-[rgb(20_20_40)] shadow-xl overflow-hidden">
                  {LANGUAGES.map((lang) => (
                    <button
                      key={lang}
                      onClick={() => handleLanguageChange(lang)}
                      className={`w-full px-4 py-2 text-left text-sm transition-colors ${
                        lang === language
                          ? 'bg-violet-600/20 text-violet-300'
                          : 'text-slate-300 hover:bg-white/5'
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Button
              onClick={() => submitMutation.mutate()}
              isLoading={submitMutation.isPending}
              size="sm"
            >
              <Play className="h-3.5 w-3.5" />
              Submit
            </Button>
          </div>

          {/* Monaco editor */}
          <div className="flex-1 rounded-xl overflow-hidden border border-[rgb(30_30_60)]">
            <Editor
              height="100%"
              language={language === 'cpp' ? 'cpp' : language}
              value={code}
              onChange={(v) => setCode(v ?? '')}
              theme="vs-dark"
              options={{
                fontSize: 14,
                fontFamily: "'JetBrains Mono', 'Fira Code', Consolas, monospace",
                minimap: { enabled: false },
                scrollBeyondLastLine: false,
                padding: { top: 16, bottom: 16 },
                lineNumbers: 'on',
                renderLineHighlight: 'gutter',
                tabSize: 4,
                wordWrap: 'on',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
