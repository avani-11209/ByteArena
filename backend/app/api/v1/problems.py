from typing import Optional

from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.deps import get_db, get_current_user_id
from app.models.problem import DifficultyEnum
from app.schemas.problem import ProblemOut, ProblemListItem
from app.schemas.common import PaginatedResponse
from app.services import problems as problems_service

router = APIRouter(prefix="/problems", tags=["problems"])


@router.get("", response_model=PaginatedResponse[ProblemListItem])
async def list_problems(
    search: Optional[str] = Query(None, description="Search by title"),
    difficulty: Optional[DifficultyEnum] = Query(None),
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    user_id: str = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db),
):
    """Get paginated list of problems with optional filters."""
    return await problems_service.list_problems(
        db, user_id=user_id, search=search, difficulty=difficulty,
        page=page, page_size=page_size,
    )


@router.get("/{slug}", response_model=ProblemOut)
async def get_problem(
    slug: str,
    _: str = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db),
):
    """Get full problem details by slug (cached in Redis)."""
    return await problems_service.get_problem_by_slug(db, slug)
