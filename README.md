# ⚔️ ByteArena

> **A production-ready competitive coding platform** — solve problems, submit code, climb the leaderboard.

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-DC382D?style=flat-square&logo=redis&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)

---

## 🚀 Quickstart

```bash
git clone https://github.com/avani-11209/ByteArena.git
cd ByteArena
cp backend/.env.example backend/.env
docker compose up
```

- **Frontend**: http://localhost:5173
- **API Docs**: http://localhost:8000/docs

First time? Run migrations:
```bash
docker compose exec backend alembic upgrade head
```

---

## 🏗️ Tech Stack

### Frontend
| | |
|---|---|
| Framework | React 18 + TypeScript |
| Build | Vite |
| Styling | Tailwind CSS v4 |
| Routing | React Router v6 |
| Data Fetching | TanStack Query v5 |
| State | Zustand |
| HTTP | Axios (with JWT interceptors) |
| Code Editor | Monaco Editor |

### Backend
| | |
|---|---|
| Framework | FastAPI |
| Database | PostgreSQL 16 (async via asyncpg) |
| ORM | SQLAlchemy 2.0 (async) |
| Migrations | Alembic |
| Cache | Redis 7 |
| Auth | JWT (HS256, access + refresh tokens) |
| Validation | Pydantic v2 |

---

## 📁 Project Structure

```
ByteArena/
├── frontend/          # React + Vite app
│   └── src/
│       ├── api/       # Axios API clients
│       ├── components/ # Shared UI + layout components
│       ├── hooks/     # Custom React hooks
│       ├── pages/     # Route-level pages
│       ├── routes/    # React Router config
│       ├── store/     # Zustand global state
│       ├── types/     # TypeScript interfaces
│       └── utils/     # Utility functions
│
├── backend/           # FastAPI app
│   └── app/
│       ├── api/v1/    # Route handlers
│       ├── core/      # Config, security, deps
│       ├── db/        # DB engine + session
│       ├── models/    # SQLAlchemy models
│       ├── schemas/   # Pydantic schemas
│       ├── services/  # Business logic
│       └── cache/     # Redis helpers
│
├── docs/              # Architecture, API, setup docs
└── docker-compose.yml
```

---

## 📄 Documentation

- [Setup Guide](docs/setup.md)
- [Architecture](docs/architecture.md)
- [API Reference](docs/api.md)

---

## ✨ Features

- 🔐 **JWT Auth** — register, login, refresh token rotation
- 📋 **Problem Browser** — search, filter by difficulty, tag badges
- 💻 **Code Editor** — Monaco Editor with multi-language support
- 📊 **Submissions** — history with status, runtime, memory
- 🏆 **Leaderboard** — real-time rankings with podium visualization
- 📱 **Responsive** — mobile-friendly dark theme
- ⚡ **Redis Cache** — problem detail + leaderboard caching
- 🐳 **Docker Compose** — one-command local dev

---

## 🧪 Testing

```bash
cd backend
source venv/bin/activate
pip install aiosqlite
pytest tests/ -v --cov=app
```

---

## 📜 License

MIT © ByteArena
