from fastapi import APIRouter
from app.api.v1 import auth, problems, submissions, leaderboard

api_router = APIRouter()

api_router.include_router(auth.router)
api_router.include_router(problems.router)
api_router.include_router(submissions.router)
api_router.include_router(leaderboard.router)
