# Linux Odyssey — Frontend Architecture

## Stack
- **Next.js 14** (App Router)
- **TypeScript** (strict mode)
- **TailwindCSS** (utility-first styling)
- **Framer Motion** (animations and transitions)
- **Zustand** (global state management)
- **Recharts** (analytics and skill charts)
- **shadcn/ui** (accessible UI primitives)

## Design System

### Theme: Cyber-Odyssey
A dark, immersive theme inspired by terminal aesthetics and sci-fi interfaces.

```css
:root {
  --background: 220 20% 4%;
  --foreground: 140 60% 85%;
  --primary: 142 70% 45%;
  --primary-foreground: 220 20% 4%;
  --secondary: 220 15% 15%;
  --accent: 280 60% 55%;
  --muted: 220 10% 25%;
  --border: 220 10% 20%;
  --ring: 142 70% 45%;
  --terminal-bg: 220 20% 6%;
  --terminal-green: 120 60% 50%;
  --terminal-red: 0 70% 55%;
  --terminal-yellow: 45 80% 55%;
  --terminal-blue: 210 70% 55%;
}
```

### Typography
- **Headings**: JetBrains Mono (monospace, technical feel)
- **Body**: Inter (clean readability)
- **Terminal**: JetBrains Mono

## App Router Structure

```
app/
├── layout.tsx              # Root: fonts, theme provider, global styles
├── page.tsx                # Landing: hero, value prop, start journey
├── globals.css             # Tailwind directives + CSS variables
├── (game)/                 # Game shell group
│   ├── layout.tsx          # Persistent sidebar + topbar + XP bar
│   ├── dashboard/page.tsx  # Overview: worlds, stats, daily review
│   ├── worlds/page.tsx     # World map (10 nodes)
│   ├── world/[id]/page.tsx # World hub: lessons, quests, labs
│   ├── lesson/[id]/page.tsx
│   ├── quest/[id]/page.tsx
│   ├── lab/[id]/page.tsx
│   ├── project/[id]/page.tsx
│   ├── skill-tree/page.tsx # Interactive D3/Canvas skill tree
│   ├── sandbox/page.tsx    # Free terminal with save/load
│   ├── review/page.tsx     # SRS session UI
│   └── analytics/page.tsx  # Personal analytics dashboard
```

## State Management (Zustand Stores)

### `userStore`
```typescript
interface UserState {
  user: User | null;
  profile: Profile | null;
  isAuthenticated: boolean;
  login: (token: string) => Promise<void>;
  logout: () => void;
  updateProfile: (patch: Partial<Profile>) => Promise<void>;
}
```

### `gameStore`
```typescript
interface GameState {
  xp: number;
  level: number;
  title: string;
  skills: Record<string, number>;
  achievements: string[];
  addXp: (amount: number) => void;
  unlockAchievement: (slug: string) => void;
}
```

### `terminalStore`
```typescript
interface TerminalState {
  history: TerminalLine[];
  cwd: string;
  env: Record<string, string>;
  filesystem: SimulatedFilesystem;
  processes: SimulatedProcess[];
  execute: (input: string) => TerminalLine[];
  setCwd: (path: string) => void;
  mutateFs: (path: string, operation: FsOperation) => void;
}
```

### `lessonStore`
```typescript
interface LessonState {
  activeLesson: Lesson | null;
  currentStep: number;
  objectives: ObjectiveState[];
  simulatorState: SimulatorState;
  setStep: (n: number) => void;
  completeObjective: (id: string) => void;
}
```

## Component Hierarchy

```
GameShell
├── Sidebar
│   ├── PlayerBadge (avatar, level, title)
│   ├── NavLinks (Dashboard, Worlds, Skill Tree, Sandbox, Review, Analytics)
│   └── DailyStreak
├── TopBar
│   ├── XPBar (animated progress)
│   ├── ReviewAlert (due count)
│   └── SettingsButton
└── MainContent (page-specific)
```

## Key Component Patterns

### Lesson Player (`components/lesson/LessonPlayer.tsx`)
A three-pane layout:
1. **Story/Visual Pane** (top-left, ~60% width): Renders story panels and interactive visualizations. Switches between `StoryPanel`, `VisualizationEngine`, and `GuidedPractice`.
2. **Terminal Pane** (bottom-left, ~40% height): Embedded `Terminal` component with lesson-preset filesystem.
3. **Objective Pane** (right, ~30% width): Checklist of lesson objectives with real-time validation indicators.

State machine:
```
intro -> story -> visual -> practice -> challenge -> quiz -> mastery -> complete
```

### Terminal Component (`components/terminal/Terminal.tsx`)
- Renders a scrollable history of `TerminalLine` items.
- Input line at bottom with blinking cursor.
- `CommandParser` tokenizes input; `Simulator` executes against in-memory filesystem.
- Supports ANSI color codes via `<span>` wrappers.
- Visual effects overlay (Framer Motion) for destructive commands (`rm`, `chmod`).

### Visualization Engine (`components/visualizations/VisualizationEngine.tsx`)
Data-driven renderer. Accepts a `VisualizationConfig` and mounts the correct component:
- `type: "filesystem-map"` → `FilesystemMap`
- `type: "process-world"` → `ProcessWorld`
- `type: "memory-city"` → `MemoryCity`
- `type: "network-roads"` → `NetworkRoads`
- etc.

All visualizations:
- Accept `onInteract` callbacks
- Emit `concept-understood` events
- Are fully responsive (canvas-based for performance)

### Skill Tree Canvas (`components/game/SkillTreeCanvas.tsx`)
- Uses HTML5 Canvas (not SVG) for thousands of potential nodes.
- Pan and zoom via mouse/touch.
- Nodes rendered as hexagons with progress arcs.
- Connection lines use quadratic curves.
- Locked nodes are dimmed; unlocked nodes pulse.

## Data Fetching
- **Server Components** for static lesson content, world lists, and skill tree metadata.
- **Client Components** with SWR or React Query for dynamic data (progress, mastery, reviews).
- **API Client** (`lib/api.ts`) is a thin typed wrapper around `fetch` with automatic JWT injection.

## Performance Strategy
- Code-split every world and visualization type using `dynamic()`.
- Simulator state persisted to `IndexedDB` for instant restoration.
- Images and sprites lazy-loaded with `next/image`.
- Animation budget enforced: max 3 concurrent Framer Motion animations.

## Accessibility
- Full keyboard navigation for terminal and skill tree.
- ARIA labels on all game UI.
- Reduced motion respected via `prefers-reduced-motion`.
- Minimum contrast ratio 4.5:1 for all text.
