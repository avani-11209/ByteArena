import uuid
import enum
from sqlalchemy import Column, String, Integer, Enum, Text, ForeignKey, Index
from app.db.base import Base, TimestampMixin


class SubmissionStatusEnum(str, enum.Enum):
    accepted = "accepted"
    wrong_answer = "wrong_answer"
    time_limit_exceeded = "time_limit_exceeded"
    memory_limit_exceeded = "memory_limit_exceeded"
    runtime_error = "runtime_error"
    compilation_error = "compilation_error"
    pending = "pending"
    running = "running"


class LanguageEnum(str, enum.Enum):
    python = "python"
    javascript = "javascript"
    typescript = "typescript"
    cpp = "cpp"
    java = "java"
    go = "go"
    rust = "rust"


class Submission(Base, TimestampMixin):
    __tablename__ = "submissions"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id = Column(String, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    problem_id = Column(String, ForeignKey("problems.id", ondelete="CASCADE"), nullable=False, index=True)
    language = Column(Enum(LanguageEnum), nullable=False)
    code = Column(Text, nullable=False)
    status = Column(
        Enum(SubmissionStatusEnum),
        nullable=False,
        default=SubmissionStatusEnum.pending,
        index=True,
    )
    runtime_ms = Column(Integer, nullable=True)
    memory_kb = Column(Integer, nullable=True)

    __table_args__ = (
        Index("ix_submissions_user_problem", "user_id", "problem_id"),
        Index("ix_submissions_status_created", "status", "created_at"),
    )
