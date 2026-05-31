from typing import List, Dict, Any
from pydantic import BaseModel


class ValidationRule(BaseModel):
    target: str
    condition: str
    params: Dict[str, Any]


class ValidationResult(BaseModel):
    passed: bool
    details: List[Dict[str, Any]]


def validate_quest_state(
    validation_rules: List[ValidationRule],
    simulator_state: Dict[str, Any],
) -> ValidationResult:
    details = []
    all_passed = True

    for rule in validation_rules:
        passed = False
        if rule.target == "filesystem":
            fs = simulator_state.get("filesystem", {})
            if rule.condition == "exists":
                passed = _fs_exists(fs, rule.params.get("path", ""))
            elif rule.condition == "contains":
                passed = _fs_contains(fs, rule.params.get("path", ""), rule.params.get("substring", ""))
        elif rule.target == "service":
            services = simulator_state.get("services", {})
            svc = services.get(rule.params.get("name"), {})
            if rule.condition == "running":
                passed = svc.get("status") == "active"
        elif rule.target == "command_history":
            history = simulator_state.get("history", [])
            pattern = rule.params.get("pattern", "")
            passed = any(pattern in cmd for cmd in history)

        details.append({"rule": rule.dict(), "passed": passed})
        if not passed:
            all_passed = False

    return ValidationResult(passed=all_passed, details=details)


def _fs_exists(fs: Dict[str, Any], path: str) -> bool:
    parts = [p for p in path.strip("/").split("/") if p]
    node = fs
    for part in parts:
        children = node.get("children", {})
        if part not in children:
            return False
        node = children[part]
    return True


def _fs_contains(fs: Dict[str, Any], path: str, substring: str) -> bool:
    parts = [p for p in path.strip("/").split("/") if p]
    node = fs
    for part in parts:
        children = node.get("children", {})
        if part not in children:
            return False
        node = children[part]
    content = node.get("content", "")
    return substring in content
