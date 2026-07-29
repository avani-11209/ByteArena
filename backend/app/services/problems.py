import math
from typing import Optional

from fastapi import HTTPException, status
from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.problem import Problem, DifficultyEnum
from app.models.submission import Submission, SubmissionStatusEnum
from app.schemas.problem import ProblemOut, ProblemListItem
from app.schemas.common import PaginatedResponse
from app.cache.redis import cache_get, cache_set


async def list_problems(
    db: AsyncSession,
    user_id: Optional[str] = None,
    search: Optional[str] = None,
    difficulty: Optional[DifficultyEnum] = None,
    page: int = 1,
    page_size: int = 20,
) -> PaginatedResponse[ProblemListItem]:
    query = select(Problem).where(Problem.is_published == True)  # noqa: E712

    if difficulty:
        query = query.where(Problem.difficulty == difficulty)
    if search:
        query = query.where(Problem.title.ilike(f"%{search}%"))

    # Count
    count_result = await db.execute(select(func.count()).select_from(query.subquery()))
    total = count_result.scalar_one()

    # Paginate
    offset = (page - 1) * page_size
    result = await db.execute(query.offset(offset).limit(page_size).order_by(Problem.title))
    problems = result.scalars().all()

    # Check which problems the user has solved
    solved_ids: set[str] = set()
    if user_id:
        solved_result = await db.execute(
            select(Submission.problem_id)
            .where(
                Submission.user_id == user_id,
                Submission.status == SubmissionStatusEnum.accepted,
            )
            .distinct()
        )
        solved_ids = {row[0] for row in solved_result.fetchall()}

    items = []
    for p in problems:
        item = ProblemListItem(
            id=p.id,
            title=p.title,
            slug=p.slug,
            difficulty=p.difficulty,
            tags=p.tags or [],
            acceptance_rate=p.acceptance_rate,
            is_solved=p.id in solved_ids if user_id else None,
        )
        items.append(item)

    return PaginatedResponse(
        items=items,
        total=total,
        page=page,
        page_size=page_size,
        has_next=page * page_size < total,
        has_prev=page > 1,
    )


async def get_problem_by_slug(db: AsyncSession, slug: str) -> ProblemOut:
    cache_key = f"problem:{slug}"
    cached = await cache_get(cache_key)
    if cached:
        return ProblemOut(**cached)

    result = await db.execute(select(Problem).where(Problem.slug == slug))
    problem = result.scalar_one_or_none()

    if not problem:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Problem not found")

    out = ProblemOut(
        id=problem.id,
        title=problem.title,
        slug=problem.slug,
        difficulty=problem.difficulty,
        description=problem.description,
        constraints=problem.constraints,
        examples=problem.examples or [],
        tags=problem.tags or [],
        acceptance_rate=problem.acceptance_rate,
        total_submissions=problem.total_submissions,
        created_at=problem.created_at,
    )
    await cache_set(cache_key, out.model_dump(), ttl=600)
    return out
