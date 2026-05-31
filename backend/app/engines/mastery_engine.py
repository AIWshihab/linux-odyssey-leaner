from typing import List
from pydantic import BaseModel


class ObjectiveResult(BaseModel):
    objective_id: str
    passed: bool
    evidence: dict


class MasteryResult(BaseModel):
    score: float
    passed: bool
    weak_objectives: List[str]
    time_penalty: float
    mistake_penalty: float


def evaluate_mastery(
    objective_results: List[ObjectiveResult],
    quiz_score: float,
    time_seconds: int,
    estimated_minutes: int,
    mistake_count: int,
    threshold: float = 0.85,
) -> MasteryResult:
    if not objective_results:
        objective_score = 0.0
    else:
        objective_score = sum(1 for r in objective_results if r.passed) / len(objective_results)

    time_ratio = min(time_seconds / (estimated_minutes * 60 * 2), 1.0)
    time_penalty = max(0.0, (time_ratio - 0.5) * 0.2)
    mistake_penalty = min(mistake_count * 0.02, 0.1)

    score = (
        objective_score * 0.60
        + quiz_score * 0.25
        + (1.0 - time_penalty) * 0.10
        + (1.0 - mistake_penalty) * 0.05
    )

    passed = score >= threshold and objective_score >= 0.8
    weak_objectives = [r.objective_id for r in objective_results if not r.passed]

    return MasteryResult(
        score=round(score, 2),
        passed=passed,
        weak_objectives=weak_objectives,
        time_penalty=round(time_penalty, 2),
        mistake_penalty=round(mistake_penalty, 2),
    )
