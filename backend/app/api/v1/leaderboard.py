from fastapi import APIRouter, Depends, Query
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.deps import get_db, get_current_user_id
from app.schemas.common import PaginatedResponse
from app.services.leaderboard import LeaderboardEntryOut, get_leaderboard

router = APIRouter(prefix="/leaderboard", tags=["leaderboard"])


@router.get("", response_model=PaginatedResponse[LeaderboardEntryOut])
async def leaderboard(
    page: int = Query(1, ge=1),
    page_size: int = Query(25, ge=1, le=100),
    _: str = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db),
):
    """Get paginated leaderboard (cached 60s in Redis)."""
    return await get_leaderboard(db, page=page, page_size=page_size)
