from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.deps import get_db, get_current_user_id
from app.schemas.user import UserCreate, UserLogin, UserOut
from app.schemas.token import Token, RefreshRequest
from app.services import auth as auth_service

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/register", response_model=UserOut, status_code=201)
async def register(data: UserCreate, db: AsyncSession = Depends(get_db)):
    """Register a new user account."""
    user = await auth_service.register_user(db, data)
    return user


@router.post("/login", response_model=Token)
async def login(data: UserLogin, db: AsyncSession = Depends(get_db)):
    """Authenticate with email + password, returns JWT token pair."""
    user = await auth_service.authenticate_user(db, data.email, data.password)
    return auth_service.create_tokens(user.id)


@router.post("/refresh", response_model=Token)
async def refresh(data: RefreshRequest, db: AsyncSession = Depends(get_db)):
    """Refresh the access token using a valid refresh token."""
    return await auth_service.refresh_tokens(db, data.refresh_token)


@router.get("/me", response_model=UserOut)
async def get_me(
    user_id: str = Depends(get_current_user_id),
    db: AsyncSession = Depends(get_db),
):
    """Get current authenticated user profile."""
    user = await auth_service.get_user_by_id(db, user_id)
    return user


@router.post("/logout", status_code=204)
async def logout(_: str = Depends(get_current_user_id)):
    """Logout (client should discard tokens; server is stateless)."""
    return None
