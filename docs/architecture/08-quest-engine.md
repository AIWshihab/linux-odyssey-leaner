# Linux Odyssey — Quest Engine Architecture

## Purpose
Quests are narrative-driven diagnostic and repair scenarios. They teach real-world troubleshooting skills by placing the learner in a "broken" simulated environment that they must fix.

## Quest Types
1. **Diagnostic**: Identify the root cause of a problem.
2. **Repair**: Fix a broken configuration or service.
3. **Investigate**: Analyze logs and processes to find anomalies.
4. **Deploy**: Set up a new service or configuration correctly.

## Quest State Machine
```
    ┌─────────┐
    │  IDLE   │
    └────┬────┘
         │ start
    ┌────▼────┐
    │ ACTIVE  │
    └────┬────┘
         │ investigate
    ┌────▼────┐
    │DIAGNOSE │
    └────┬────┘
         │ validate (correct)
    ┌────▼────┐     ┌─────────┐
    │  FIX    │◄────┤  HINT   │
    └────┬────┘     └─────────┘
         │ validate (fixed)
    ┌────▼────┐
    │COMPLETE │
    └─────────┘
```

## Scenario Configuration
```json
{
  "narrative": "The web server returns 502 Bad Gateway.",
  "initial_state": {
    "filesystem": { ... },
    "processes": [
      { "pid": 100, "name": "nginx", "status": "running" },
      { "pid": 101, "name": "php-fpm", "status": "stopped" }
    ],
    "services": {
      "nginx": "active",
      "php-fpm": "failed"
    },
    "logs": {
      "/var/log/nginx/error.log": ["connect() to unix:/run/php/php-fpm.sock failed"]
    }
  },
  "objectives": [
    { "id": "identify-cause", "description": "Identify why PHP-FPM is down", "validation": { ... } },
    { "id": "restart-service", "description": "Restart php-fpm", "validation": { ... } },
    { "id": "verify-fix", "description": "Confirm nginx can reach backend", "validation": { ... } }
  ],
  "hints": [
    { "trigger": "5_minutes", "text": "Check the nginx error log.", "xp_penalty": 10 },
    { "trigger": "objective_failed:identify-cause", "text": "Look for php-fpm process status.", "xp_penalty": 15 }
  ]
}
```

## Validation Engine
The quest engine evaluates simulator state against validation rules:

```python
class ValidationRule(BaseModel):
    target: str          # "filesystem", "process", "service", "command_history"
    condition: str       # "exists", "running", "contains", "executed"
    params: dict         # { "path": "/etc/nginx/nginx.conf", "content": "listen 80" }
```

Example rules:
- `target: "service"`, `condition: "running"`, `params: { "name": "php-fpm" }`
- `target: "command_history"`, `condition: "executed"`, `params: { "pattern": "systemctl restart php-fpm" }`
- `target: "filesystem"`, `condition: "contains"`, `params: { "path": "/etc/nginx/sites-enabled/default", "substring": "proxy_pass" }`

## Hint System
- Hints are tiered and optionally time- or failure-triggered.
- Each hint reduces the maximum XP reward.
- Learner can explicitly request a hint (with penalty) or wait for automatic trigger.

## Rewards
Upon completion:
- Base XP (scaled by difficulty and hint usage)
- Skill points in relevant skill tree nodes
- Potential item/avatar unlocks
- Achievement progress

## Quest Generator (Future)
Parametric quest generation will vary:
- Service names (nginx/apache, mysql/postgres)
- Error types (config syntax, permission, port conflict, disk full)
- File paths
This increases replayability without manual content creation.
