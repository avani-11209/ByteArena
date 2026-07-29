from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.deps import get_db, get_current_user_id
from app.schemas.submission import SubmissionCreate, SubmissionOut
from app.schemas.common import PaginatedResponse
from app.services import submissions as submissions_service

router = APIRouter(prefix="/submissions", tags=["submissions"])


@router.post("", response_model=SubmissionOut, status_code=201)
async def submit(
    data: SubmissionCreate,
    user_id: str = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db),
):
    """Submit a solution for a problem."""
    return await submissions_service.create_submission(db, user_id, data)


@router.get("", response_model=PaginatedResponse[SubmissionOut])
async def list_submissions(
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
    user_id: str = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db),
):
    """Get current user's submission history."""
    return await submissions_service.list_submissions(db, user_id, page=page, page_size=page_size)
