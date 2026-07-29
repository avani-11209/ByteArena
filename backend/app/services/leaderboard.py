from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.user import User
from app.models.submission import Submission, SubmissionStatusEnum
from app.schemas.common import PaginatedResponse
from app.cache.redis import cache_get, cache_set
from pydantic import BaseModel
from typing import Optional


class LeaderboardUserOut(BaseModel):
    id: str
    username: str
    avatar_url: Optional[str] = None
    rating: int


class LeaderboardEntryOut(BaseModel):
    rank: int
    user: LeaderboardUserOut
    solved_count: int
    submission_count: int
    acceptance_rate: float


async def get_leaderboard(
    db: AsyncSession,
    page: int = 1,
    page_size: int = 25,
) -> PaginatedResponse[LeaderboardEntryOut]:
    cache_key = f"leaderboard:page:{page}:size:{page_size}"
    cached = await cache_get(cache_key)
    if cached:
        return PaginatedResponse[LeaderboardEntryOut](**cached)

    # Count total active users
    count_result = await db.execute(
        select(func.count()).where(User.is_active == True)  # noqa: E712
    )
    total = count_result.scalar_one()

    # Fetch ranked users
    offset = (page - 1) * page_size
    result = await db.execute(
        select(User)
        .where(User.is_active == True)  # noqa: E712
        .order_by(User.rating.desc(), User.solved_count.desc())
        .offset(offset)
        .limit(page_size)
    )
    users = result.scalars().all()

    items = []
    for i, user in enumerate(users):
        rank = offset + i + 1
        acc_rate = (
            user.solved_count / user.submission_count
            if user.submission_count > 0
            else 0.0
        )
        entry = LeaderboardEntryOut(
            rank=rank,
            user=LeaderboardUserOut(
                id=user.id,
                username=user.username,
                avatar_url=user.avatar_url,
                rating=user.rating,
            ),
            solved_count=user.solved_count,
            submission_count=user.submission_count,
            acceptance_rate=acc_rate,
        )
        items.append(entry)

    response = PaginatedResponse(
        items=items,
        total=total,
        page=page,
        page_size=page_size,
        has_next=page * page_size < total,
        has_prev=page > 1,
    )

    # Cache for 60 seconds
    await cache_set(cache_key, response.model_dump(), ttl=60)
    return response
