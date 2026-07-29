# ByteArena — Architecture

## Overview

ByteArena is a competitive coding platform following a clean **3-tier architecture**:

```
Browser ──► Frontend (Vite/React) ──► Backend (FastAPI) ──► PostgreSQL
                                              │
                                              └──► Redis (cache + sessions)
```

---

## System Diagram

```
┌─────────────────────────────────────────────────────────┐
│                    Client (Browser)                      │
│  React + TypeScript + Vite                              │
│  • React Router v6 (client-side routing)                │
│  • TanStack Query v5 (server state + caching)           │
│  • Zustand (auth state + localStorage persistence)      │
│  • Axios (HTTP client with JWT interceptors)            │
│  • Monaco Editor (code editor)                          │
└─────────────────────┬───────────────────────────────────┘
                      │ HTTPS / REST JSON
                      ▼
┌─────────────────────────────────────────────────────────┐
│                    FastAPI Backend                       │
│  • Async Python (asyncio)                               │
│  • JWT auth (access + refresh tokens)                   │
│  • SQLAlchemy async ORM                                 │
│  • Pydantic v2 (request/response validation)            │
│  • Alembic (database migrations)                        │
│                                                         │
│  API Layers:                                            │
│    Routes ──► Services ──► Models / Cache               │
└────────┬─────────────────────────┬──────────────────────┘
         │                         │
         ▼                         ▼
┌─────────────────┐    ┌──────────────────────┐
│   PostgreSQL 16  │    │     Redis 7           │
│   (primary DB)   │    │   • Problem cache     │
│   • users        │    │   • Leaderboard cache │
│   • problems     │    │   • 60–600s TTL       │
│   • submissions  │    └──────────────────────┘
└─────────────────┘
```

---

## Key Design Decisions

| Decision | Choice | Rationale |
|---|---|---|
| Frontend framework | React + Vite | Fast HMR, small bundle, ecosystem |
| State management | TanStack Query + Zustand | Server state vs client state separation |
| Backend framework | FastAPI | Async-first, auto OpenAPI docs, type safety |
| ORM | SQLAlchemy (async) | Battle-tested, supports async with asyncpg |
| Auth | JWT (HS256) | Stateless, scalable, refresh token rotation |
| Cache | Redis | Sub-millisecond reads, TTL support, pub/sub ready |
| Code editor | Monaco Editor | VS Code's engine, multi-language support |

---

## Auth Flow

```
1. Client → POST /api/v1/auth/login
2. Server validates email + bcrypt password
3. Server returns { access_token (30min), refresh_token (7days) }
4. Client stores tokens in Zustand (persisted to localStorage)
5. Axios interceptor injects Bearer token on every request
6. On 401: Axios interceptor auto-refreshes via /api/v1/auth/refresh
7. On refresh failure: User is logged out, redirected to /login
```

---

## Data Models

### User
- `id` (UUID), `username`, `email`, `hashed_password`
- `rating` (default 1200), `solved_count`, `submission_count`
- `is_active`, `is_superuser`

### Problem
- `id`, `title`, `slug` (unique), `difficulty` (easy/medium/hard)
- `description`, `constraints`, `examples` (JSON), `tags` (JSON)
- `acceptance_rate`, `total_submissions`

### Submission
- `id`, `user_id` (FK), `problem_id` (FK)
- `language`, `code`, `status` (enum)
- `runtime_ms`, `memory_kb`

---

## Caching Strategy

| Resource | Cache Key | TTL |
|---|---|---|
| Problem detail | `problem:{slug}` | 600s (10 min) |
| Leaderboard page | `leaderboard:page:{n}:size:{s}` | 60s (1 min) |

Cache is invalidated on problem updates or leaderboard changes.
