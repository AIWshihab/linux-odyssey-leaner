export interface User {
  id: number;
  username: string;
  created_at: string;
}

export interface Profile {
  current_level: number;
  total_xp: number;
  title: string;
  streak_days: number;
}

export interface World {
  id: number;
  slug: string;
  name: string;
  description: string;
  order_index: number;
  is_locked: boolean;
}

export interface Lesson {
  id: number;
  slug: string;
  name: string;
  description: string;
  world_slug: string;
  mastery_threshold: number;
  estimated_minutes: number;
}

export interface TerminalLine {
  id: string;
  type: "input" | "output" | "error";
  text: string;
  prompt?: string;
}

export interface SimulatorState {
  cwd: string;
  env: Record<string, string>;
  fs: SimulatedNode;
  processes: SimulatedProcess[];
  history: string[];
}

export interface SimulatedNode {
  name: string;
  type: "file" | "directory" | "link";
  mode: number;
  owner: string;
  group: string;
  content?: string;
  target?: string;
  children?: Record<string, SimulatedNode>;
  modifiedAt: number;
  size: number;
}

export interface SimulatedProcess {
  pid: number;
  ppid: number;
  user: string;
  command: string;
  cpu: number;
  mem: number;
  status: "running" | "sleeping" | "zombie" | "stopped";
}
