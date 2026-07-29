# ByteArena — Local Development Setup

## Prerequisites

| Tool | Version |
|---|---|
| Node.js | 20+ |
| Python | 3.12+ |
| Docker | 24+ |
| Docker Compose | v2 |

---

## Option A: Docker Compose (Recommended)

```bash
# 1. Clone and enter
git clone https://github.com/avani-11209/ByteArena.git
cd ByteArena

# 2. Copy env files
cp backend/.env.example backend/.env

# 3. Start all services
docker compose up

# 4. Run database migrations (first time only)
docker compose exec backend alembic upgrade head
```

Services will be available at:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs

---

## Option B: Run Locally (without Docker)

### PostgreSQL + Redis

Make sure PostgreSQL and Redis are running locally, or run just the databases via Docker:

```bash
docker compose up db redis
```

### Backend

```bash
cd backend

# Create virtual environment
python3 -m venv venv
source venv/bin/activate   # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Copy and configure env
cp .env.example .env
# Edit .env with your local DB/Redis credentials

# Run migrations
alembic upgrade head

# Start dev server
uvicorn app.main:app --reload --port 8000
```

### Frontend

```bash
cd frontend

# Install dependencies
npm install

# Start dev server
npm run dev
```

---

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `DATABASE_URL` | `postgresql+asyncpg://...` | PostgreSQL connection URL |
| `REDIS_URL` | `redis://localhost:6379/0` | Redis connection URL |
| `SECRET_KEY` | _change me_ | JWT signing secret |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | `30` | Access token TTL |
| `REFRESH_TOKEN_EXPIRE_DAYS` | `7` | Refresh token TTL |
| `CORS_ORIGINS` | `http://localhost:5173` | Allowed CORS origins |

---

## Running Tests

```bash
cd backend
source venv/bin/activate

# Install test extra
pip install aiosqlite pytest-asyncio

# Run all tests
pytest tests/ -v --cov=app
```

---

## Database Migrations

```bash
# Generate a new migration from model changes
alembic revision --autogenerate -m "describe your change"

# Apply migrations
alembic upgrade head

# Rollback one step
alembic downgrade -1
```

---

## Useful Commands

```bash
# View API docs
open http://localhost:8000/docs

# Check backend logs
docker compose logs -f backend

# Access PostgreSQL shell
docker compose exec db psql -U bytearena bytearena

# Access Redis CLI
docker compose exec redis redis-cli -a redis_secret
```
