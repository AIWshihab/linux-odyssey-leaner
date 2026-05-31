# Linux Odyssey — Lab System Architecture

## Purpose
Labs are open-ended troubleshooting environments. Unlike quests (which are narrative-guided), labs drop the learner into a broken system with minimal direction and expect independent diagnosis and repair.

## Lab Types
1. **Broken Server**: Service down, misconfiguration, dependency failure.
2. **Compromised System**: Unauthorized users, suspicious processes, backdoors.
3. **Performance Crisis**: High CPU, memory leak, disk full, runaway process.
4. **Security Audit**: Find and fix misconfigurations, weak permissions, open ports.
5. **Network Failure**: DNS broken, routing issue, firewall blocking.

## Lab Flow
```
Enter Lab → Observe Symptoms → Diagnose → Fix → Validate → Score
```

## Scenario Presets
Labs load a complete simulator preset that represents the broken state:
```json
{
  "title": "Disk Full Crisis",
  "symptoms": ["Cannot write files", "APT fails", "Services crashing"],
  "preset": {
    "filesystem": { /* large files in /var/log */ },
    "processes": [ /* normal */ ],
    "services": { "nginx": "failed", "mysql": "failed" }
  },
  "validation_rules": [
    { "type": "disk_usage", "path": "/", "max_percent": 80 },
    { "type": "service_running", "name": "nginx" },
    { "type": "service_running", "name": "mysql" }
  ],
  "scoring": {
    "base_xp": 200,
    "time_bonus": { "threshold": 600, "bonus": 50 },
    "hint_penalty": 25
  }
}
```

## Validation Rules
| Rule Type | Parameters | Description |
|-----------|-----------|-------------|
| `file_exists` | `path` | File must exist |
| `file_contains` | `path`, `substring` | File contains text |
| `service_running` | `name` | Service status is active |
| `service_enabled` | `name` | Service starts on boot |
| `disk_usage` | `path`, `max_percent` | Usage under threshold |
| `process_running` | `name` or `pid` | Process exists |
| `command_executed` | `pattern` | History contains command |
| `permission_mode` | `path`, `mode` | Exact octal match |
| `network_reachable` | `host` | Simulated ping succeeds |

## Hint System
Hints are explicitly requested by the learner. Each hint costs XP:
- Hint 1: 10% XP penalty
- Hint 2: 20% XP penalty
- Hint 3: 40% XP penalty
- Full solution: 100% XP penalty (marked as "assisted")

## Scoring
```python
score = base_xp
if completed_within(time_bonus_threshold):
    score += time_bonus
score -= sum(hint_penalties)
score *= mastery_multiplier  # Based on number of attempts
```

## Lab Engine
```python
def load_lab_scenario(db, lab_slug) -> LabScenario:
    # Returns preset + validation rules + hints

def validate_lab(db, user_id, lab_slug, simulator_state) -> ValidationResult:
    # Runs all validation rules against state
    # Returns which passed, which failed, and overall score
```
