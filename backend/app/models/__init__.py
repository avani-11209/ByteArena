# Import all models here so Alembic can discover them for autogenerate
from app.db.base import Base  # noqa: F401
from app.models.user import User  # noqa: F401
from app.models.problem import Problem  # noqa: F401
from app.models.submission import Submission  # noqa: F401
