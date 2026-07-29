from pydantic import BaseModel
from datetime import datetime
from typing import Optional
from app.models.submission import SubmissionStatusEnum, LanguageEnum


class SubmissionCreate(BaseModel):
    problem_id: str
    language: LanguageEnum
    code: str


class SubmissionOut(BaseModel):
    id: str
    user_id: str
    problem_id: str
    problem_title: str = ""
    problem_slug: str = ""
    language: LanguageEnum
    code: str
    status: SubmissionStatusEnum
    runtime_ms: Optional[int] = None
    memory_kb: Optional[int] = None
    created_at: datetime

    model_config = {"from_attributes": True}
