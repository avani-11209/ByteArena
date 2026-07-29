// ─── User Types ────────────────────────────────────────────────────
export interface User {
  id: string
  username: string
  email: string
  rating: number
  avatar_url?: string
  bio?: string
  solved_count: number
  submission_count: number
  rank?: number
  created_at: string
}

export interface UserProfile extends User {
  recent_submissions: Submission[]
  solved_by_difficulty: {
    easy: number
    medium: number
    hard: number
  }
}

// ─── Problem Types ─────────────────────────────────────────────────
export type Difficulty = 'easy' | 'medium' | 'hard'

export interface Tag {
  id: string
  name: string
  slug: string
}

export interface Example {
  input: string
  output: string
  explanation?: string
}

export interface Problem {
  id: string
  title: string
  slug: string
  difficulty: Difficulty
  description: string
  constraints: string
  examples: Example[]
  tags: Tag[]
  acceptance_rate: number
  total_submissions: number
  is_solved?: boolean
}

export interface ProblemListItem {
  id: string
  title: string
  slug: string
  difficulty: Difficulty
  tags: Tag[]
  acceptance_rate: number
  is_solved?: boolean
}

// ─── Submission Types ──────────────────────────────────────────────
export type SubmissionStatus =
  | 'accepted'
  | 'wrong_answer'
  | 'time_limit_exceeded'
  | 'memory_limit_exceeded'
  | 'runtime_error'
  | 'compilation_error'
  | 'pending'
  | 'running'

export type Language = 'python' | 'javascript' | 'typescript' | 'cpp' | 'java' | 'go' | 'rust'

export interface Submission {
  id: string
  user_id: string
  problem_id: string
  problem_title: string
  problem_slug: string
  language: Language
  code: string
  status: SubmissionStatus
  runtime_ms?: number
  memory_kb?: number
  created_at: string
}

// ─── Leaderboard Types ─────────────────────────────────────────────
export interface LeaderboardEntry {
  rank: number
  user: Pick<User, 'id' | 'username' | 'avatar_url' | 'rating'>
  solved_count: number
  submission_count: number
  acceptance_rate: number
}

// ─── Auth Types ────────────────────────────────────────────────────
export interface TokenPair {
  access_token: string
  refresh_token: string
  token_type: string
}

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  username: string
  email: string
  password: string
}

// ─── API Response Wrappers ─────────────────────────────────────────
export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  page_size: number
  has_next: boolean
  has_prev: boolean
}

export interface ApiError {
  detail: string
  status_code?: number
}

// ─── Filter / Query Types ──────────────────────────────────────────
export interface ProblemFilters {
  difficulty?: Difficulty
  tag?: string
  search?: string
  page?: number
  page_size?: number
}

export interface SubmissionFilters {
  problem_id?: string
  status?: SubmissionStatus
  language?: Language
  page?: number
  page_size?: number
}

export interface LeaderboardFilters {
  page?: number
  page_size?: number
}
