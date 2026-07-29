import random
from typing import Optional

from fastapi import HTTPException, status
from sqlalchemy import select, func, update
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.submission import Submission, SubmissionStatusEnum
from app.models.problem import Problem
from app.models.user import User
from app.schemas.submission import SubmissionCreate, SubmissionOut
from app.schemas.common import PaginatedResponse


async def create_submission(
    db: AsyncSession,
    user_id: str,
    data: SubmissionCreate,
) -> SubmissionOut:
    # Verify problem exists
    problem_result = await db.execute(select(Problem).where(Problem.id == data.problem_id))
    problem = problem_result.scalar_one_or_none()
    if not problem:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Problem not found")

    # Create submission
    submission = Submission(
        user_id=user_id,
        problem_id=data.problem_id,
        language=data.language,
        code=data.code,
        status=SubmissionStatusEnum.pending,
    )
    db.add(submission)
    await db.flush()

    # ── Simulate judge result ───────────────────────────────────────
    # In production, this would dispatch to a code execution service.
    simulated_status = random.choices(
        [
            SubmissionStatusEnum.accepted,
            SubmissionStatusEnum.wrong_answer,
            SubmissionStatusEnum.time_limit_exceeded,
            SubmissionStatusEnum.runtime_error,
        ],
        weights=[0.6, 0.25, 0.1, 0.05],
    )[0]
    runtime_ms = random.randint(10, 500) if simulated_status == SubmissionStatusEnum.accepted else None
    memory_kb = random.randint(4000, 32000) if simulated_status == SubmissionStatusEnum.accepted else None

    submission.status = simulated_status
    submission.runtime_ms = runtime_ms
    submission.memory_kb = memory_kb

    # Update problem stats
    await db.execute(
        update(Problem)
        .where(Problem.id == data.problem_id)
        .values(total_submissions=Problem.total_submissions + 1)
    )

    # Update user counters
    await db.execute(
        update(User)
        .where(User.id == user_id)
        .values(submission_count=User.submission_count + 1)
    )

    if simulated_status == SubmissionStatusEnum.accepted:
        # Check if first acceptance
        prev_accepted = await db.execute(
            select(func.count()).where(
                Submission.user_id == user_id,
                Submission.problem_id == data.problem_id,
                Submission.status == SubmissionStatusEnum.accepted,
                Submission.id != submission.id,
            )
        )
        if prev_accepted.scalar_one() == 0:
            await db.execute(
                update(User)
                .where(User.id == user_id)
                .values(solved_count=User.solved_count + 1)
            )

    await db.commit()
    await db.refresh(submission)

    return SubmissionOut(
        id=submission.id,
        user_id=submission.user_id,
        problem_id=submission.problem_id,
        problem_title=problem.title,
        problem_slug=problem.slug,
        language=submission.language,
        code=submission.code,
        status=submission.status,
        runtime_ms=submission.runtime_ms,
        memory_kb=submission.memory_kb,
        created_at=submission.created_at,
    )


async def list_submissions(
    db: AsyncSession,
    user_id: str,
    page: int = 1,
    page_size: int = 20,
) -> PaginatedResponse[SubmissionOut]:
    base_query = (
        select(Submission, Problem.title, Problem.slug)
        .join(Problem, Problem.id == Submission.problem_id)
        .where(Submission.user_id == user_id)
    )

    count_result = await db.execute(select(func.count()).select_from(
        select(Submission).where(Submission.user_id == user_id).subquery()
    ))
    total = count_result.scalar_one()

    offset = (page - 1) * page_size
    result = await db.execute(
        base_query
        .offset(offset)
        .limit(page_size)
        .order_by(Submission.created_at.desc())
    )
    rows = result.all()

    items = [
        SubmissionOut(
            id=sub.id,
            user_id=sub.user_id,
            problem_id=sub.problem_id,
            problem_title=title,
            problem_slug=slug,
            language=sub.language,
            code=sub.code,
            status=sub.status,
            runtime_ms=sub.runtime_ms,
            memory_kb=sub.memory_kb,
            created_at=sub.created_at,
        )
        for sub, title, slug in rows
    ]

    return PaginatedResponse(
        items=items,
        total=total,
        page=page,
        page_size=page_size,
        has_next=page * page_size < total,
        has_prev=page > 1,
    )
