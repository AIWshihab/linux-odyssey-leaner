# Linux Odyssey — Project System Architecture

## Purpose
Projects are cumulative, multi-step assignments that require applying skills across multiple lessons. They provide the "project-based learning" component and result in tangible (simulated) outcomes.

## Project Examples
1. **Personal File Server**: Set up directories, permissions, and sharing.
2. **Backup Solution**: Write a backup script with `tar`, `cron`, and logging.
3. **Log Analyzer**: Parse logs with `grep`, `awk`, and generate a report.
4. **Monitoring Dashboard**: Create a script that checks disk, memory, and CPU.
5. **Docker Deployment**: Build, run, and expose a containerized app.
6. **Secure SSH Setup**: Configure keys, disable password auth, set firewall rules.
7. **Web Server Deployment**: Install nginx, configure virtual host, deploy static site.
8. **Linux Hardening Toolkit**: Apply security configurations across the system.

## Project Structure
```typescript
interface Project {
  id: string;
  name: string;
  description: string;
  worldId: string;
  prerequisites: string[];  // lesson/quest slugs
  estimatedHours: number;
  steps: ProjectStep[];
  deliverables: Deliverable[];
  rewards: Rewards;
}

interface ProjectStep {
  id: string;
  title: string;
  instructions: string;
  validation: ValidationRule[];
  hint: string;
}

interface Deliverable {
  id: string;
  name: string;
  validation: ValidationRule[];
}
```

## Step Validation
Each step is validated independently. Steps must be completed in order (waterfall), but the learner can reset to any previous step.

## Final Validation
After all steps, the project runs a comprehensive validation suite ensuring all deliverables exist and function together.

## Project Workspace
Projects have a dedicated terminal context with a persistent simulator state across sessions. The state is saved to the backend after each step completion.
