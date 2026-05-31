from app.engines.mastery_engine import evaluate_mastery, ObjectiveResult


def test_perfect_mastery():
    results = [
        ObjectiveResult(objective_id="o1", passed=True, evidence={}),
        ObjectiveResult(objective_id="o2", passed=True, evidence={}),
    ]
    result = evaluate_mastery(results, quiz_score=1.0, time_seconds=300, estimated_minutes=10, mistake_count=0)
    assert result.passed is True
    assert result.score >= 0.95


def test_failed_mastery():
    results = [
        ObjectiveResult(objective_id="o1", passed=False, evidence={}),
        ObjectiveResult(objective_id="o2", passed=False, evidence={}),
    ]
    result = evaluate_mastery(results, quiz_score=0.5, time_seconds=300, estimated_minutes=10, mistake_count=5)
    assert result.passed is False
    assert len(result.weak_objectives) == 2
