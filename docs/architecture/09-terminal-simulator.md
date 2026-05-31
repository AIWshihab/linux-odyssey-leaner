# Linux Odyssey — Terminal Simulator Architecture

## Purpose
A fully client-side Linux terminal simulator that models a POSIX-like filesystem, process table, environment variables, and network configuration. It must feel real while being completely safe and deterministic.

## Design Principles
1. **Deterministic**: Same input + same state = same output.
2. **Observable**: All state changes are inspectable for mastery evaluation.
3. **Visual**: Commands emit not just text but structured events for visualizations.
4. **Teachable**: Every mistake is caught and explained.

## Core Data Structures

```typescript
interface SimulatedNode {
  name: string;
  type: "file" | "directory" | "link";
  mode: number;          // Octal permissions (e.g., 0o755)
  owner: string;
  group: string;
  content?: string;      // For files
  target?: string;       // For symlinks
  children?: Record<string, SimulatedNode>;
  modifiedAt: number;
  size: number;
}

interface SimulatedProcess {
  pid: number;
  ppid: number;
  user: string;
  command: string;
  cpu: number;
  mem: number;
  status: "running" | "sleeping" | "zombie" | "stopped";
  startTime: number;
}

interface SimulatedService {
  name: string;
  status: "active" | "inactive" | "failed" | "activating";
  enabled: boolean;
  lastLog: string[];
}

interface SimulatorState {
  cwd: string;
  env: Record<string, string>;
  fs: SimulatedNode;
  processes: SimulatedProcess[];
  services: Record<string, SimulatedService>;
  network: {
    interfaces: SimulatedInterface[];
    routes: SimulatedRoute[];
    dns: string[];
    hosts: Record<string, string>;
  };
  history: string[];
}
```

## Command Architecture

### Parser
```typescript
function parseCommand(input: string): ParsedCommand {
  // Tokenizes, handles quoting, pipes, redirections
  // Returns: { command, args, flags, redirects, pipes }
}
```

### Dispatcher
```typescript
const commandRegistry: Record<string, CommandHandler> = {
  pwd, ls, cd, mkdir, rmdir, touch, cp, mv, rm,
  cat, less, head, tail, grep, find,
  chmod, chown, ps, top, kill, pkill,
  tar, gzip, ssh, scp, curl, wget,
  systemctl, journalctl, apt,
  echo, clear, env, export, source,
};
```

### Handler Signature
```typescript
type CommandHandler = (
  args: string[],
  flags: Record<string, boolean | string>,
  state: SimulatorState,
  context: LessonContext | null,
) => CommandResult;

interface CommandResult {
  stdout: string;
  stderr: string;
  exitCode: number;
  stateChanges: StateChange[];
  visualEvent?: VisualEvent;
  explanation?: string;  // Pedagogical note on mistake
}
```

## Supported Commands (v1)

### Navigation & Files
- `pwd` → Prints cwd
- `ls [-laR]` → Lists directory contents with permission rendering
- `cd [path]` → Changes cwd; handles `~`, `.`, `..`, `-`
- `mkdir [-p]` → Creates directories
- `rmdir` → Removes empty directories
- `touch` → Creates empty file or updates timestamp
- `cp [-r]` → Copies files/directories
- `mv` → Moves/renames
- `rm [-rf]` → Deletes; `-r` required for directories; `-f` suppresses confirm
- `cat` → Concatenates/prints files
- `less` → Paged file viewer (simplified)
- `head [-n]` → First N lines
- `tail [-n]` → Last N lines
- `grep [-i]` → Pattern search in files or stdin
- `find` → Directory tree search with `-name`, `-type`

### Permissions
- `chmod [mode] [file]` → Octal or symbolic modes
- `chown [user][:group] [file]` → Ownership change

### Processes
- `ps [aux]` → Process snapshot
- `top` → Dynamic process list (simplified, refresh on input)
- `kill [-9] [pid]` → Signal processes
- `pkill [name]` → Kill by name

### System & Services
- `systemctl [start|stop|restart|status|enable|disable] [service]` → Service management
- `journalctl [-u] [-f]` → Log viewing

### Package Management
- `apt [update|upgrade|install|remove|search] [package]` → Simulated package DB

### Network
- `ip [a|route]` → Interface and route display
- `ping [host]` → Simulated ICMP with realistic latency
- `traceroute [host]` → Hop simulation
- `netstat [-tlnp]` → Socket listing
- `ss [options]` → Socket statistics
- `curl [url]` → Simulated HTTP response
- `wget [url]` → Simulated download
- `ssh [user@host]` → Simulated SSH session (context-dependent)
- `scp` → Simulated secure copy

### Utilities
- `echo [-n]` → Print arguments
- `clear` → Clear terminal screen
- `env` / `export` → Environment management
- `tar` / `gzip` → Archive simulation

## Permission Model
- Full POSIX-style `rwx` for owner, group, others.
- Special bits (setuid, setgid, sticky) supported for advanced lessons.
- Root user (`uid=0`) bypasses permission checks.
- Real user simulation: learner can `sudo` in certain contexts.

## Process Simulation
- Processes are created on command execution.
- `ps` and `top` return realistic-looking process tables.
- `kill` removes processes; services can auto-restart based on config.
- Zombie processes appear if parent doesn't `wait()`.

## Network Simulation
- `localhost` and `127.0.0.1` always resolve.
- Configurable external hosts resolve to simulated IPs.
- `curl`/`wget` return pre-configured responses based on URL patterns.
- SSH connects to simulated remote hosts with distinct filesystems.

## Mistake Detection & Explanation
The simulator maintains a `mistakeCatalog`:

```typescript
interface MistakePattern {
  pattern: RegExp;
  condition: (state: SimulatorState, args: string[]) => boolean;
  explanation: string;
  concept: string;  // Links to review item
}
```

Examples:
- `rm -rf /` → "Whoa! That would delete everything. In Linux, `/` is the root of all files. Use `rm` with caution and always double-check your path."
- `chmod 000 /etc` → "Locking `/etc` would prevent the system from reading critical configuration files. Permissions should be minimal but functional."
- `kill 1` → "PID 1 is the init system. Killing it would crash the system."

## State Persistence
- Simulator state is serialized to JSON and synced to the backend via `POST /terminal/sync`.
- Sandbox mode state is persisted to `IndexedDB` for instant restoration.
- Lesson/quest/lab states are checkpointed on objective completion.

## Visualization Events
Certain commands emit `VisualEvent` objects consumed by the visualization layer:

```typescript
interface VisualEvent {
  type: "file_deleted" | "permission_changed" | "process_killed" | "service_restarted" | "network_request";
  payload: Record<string, unknown>;
}
```

Example: `rm important.txt` emits `{ type: "file_deleted", payload: { path: "/home/novice/important.txt", icon: "document" } }`.
