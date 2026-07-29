import uuid
from sqlalchemy import Column, String, Float, Integer, Enum, Text, JSON
import enum
from app.db.base import Base, TimestampMixin


class DifficultyEnum(str, enum.Enum):
    easy = "easy"
    medium = "medium"
    hard = "hard"


class Problem(Base, TimestampMixin):
    __tablename__ = "problems"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    title = Column(String(255), nullable=False)
    slug = Column(String(255), unique=True, nullable=False, index=True)
    difficulty = Column(Enum(DifficultyEnum), nullable=False, index=True)
    description = Column(Text, nullable=False)
    constraints = Column(Text, nullable=True)
    examples = Column(JSON, nullable=False, default=list)  # List[{input, output, explanation}]
    tags = Column(JSON, nullable=False, default=list)       # List[{id, name, slug}]
    acceptance_rate = Column(Float, default=0.0, nullable=False)
    total_submissions = Column(Integer, default=0, nullable=False)
    is_published = Column(String, default=True, nullable=False)
