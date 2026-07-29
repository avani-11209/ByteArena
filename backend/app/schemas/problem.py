from pydantic import BaseModel
from datetime import datetime
from typing import Optional, List
from app.models.problem import DifficultyEnum


class TagOut(BaseModel):
    id: str
    name: str
    slug: str


class ExampleOut(BaseModel):
    input: str
    output: str
    explanation: Optional[str] = None


class ProblemListItem(BaseModel):
    id: str
    title: str
    slug: str
    difficulty: DifficultyEnum
    tags: List[TagOut] = []
    acceptance_rate: float
    is_solved: Optional[bool] = None

    model_config = {"from_attributes": True}


class ProblemOut(ProblemListItem):
    description: str
    constraints: Optional[str] = None
    examples: List[ExampleOut] = []
    total_submissions: int
    created_at: datetime


class ProblemCreate(BaseModel):
    title: str
    slug: str
    difficulty: DifficultyEnum
    description: str
    constraints: Optional[str] = None
    examples: List[ExampleOut] = []
    tags: List[TagOut] = []
