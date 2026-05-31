import { create } from "zustand";
import type { TerminalLine, SimulatorState, SimulatedNode } from "@/types";

interface TerminalState {
  history: TerminalLine[];
  cwd: string;
  env: Record<string, string>;
  fs: SimulatedNode;
  processes: SimulatorState["processes"];
  addLines: (lines: TerminalLine[]) => void;
  setCwd: (path: string) => void;
  mutateFs: (mutator: (fs: SimulatedNode) => void) => void;
}

function createDefaultFs(): SimulatedNode {
  return {
    name: "/",
    type: "directory",
    mode: 0o755,
    owner: "root",
    group: "root",
    modifiedAt: Date.now(),
    size: 4096,
    children: {
      home: {
        name: "home",
        type: "directory",
        mode: 0o755,
        owner: "root",
        group: "root",
        modifiedAt: Date.now(),
        size: 4096,
        children: {
          novice: {
            name: "novice",
            type: "directory",
            mode: 0o755,
            owner: "novice",
            group: "novice",
            modifiedAt: Date.now(),
            size: 4096,
            children: {
              "welcome.txt": {
                name: "welcome.txt",
                type: "file",
                mode: 0o644,
                owner: "novice",
                group: "novice",
                content: "Welcome to Linux Odyssey!",
                modifiedAt: Date.now(),
                size: 25,
              },
            },
          },
        },
      },
      etc: {
        name: "etc",
        type: "directory",
        mode: 0o755,
        owner: "root",
        group: "root",
        modifiedAt: Date.now(),
        size: 4096,
        children: {
          passwd: {
            name: "passwd",
            type: "file",
            mode: 0o644,
            owner: "root",
            group: "root",
            content: "root:x:0:0:root:/root:/bin/bash\nnovice:x:1000:1000:novice:/home/novice:/bin/bash",
            modifiedAt: Date.now(),
            size: 80,
          },
        },
      },
      var: {
        name: "var",
        type: "directory",
        mode: 0o755,
        owner: "root",
        group: "root",
        modifiedAt: Date.now(),
        size: 4096,
        children: {
          log: {
            name: "log",
            type: "directory",
            mode: 0o755,
            owner: "root",
            group: "root",
            modifiedAt: Date.now(),
            size: 4096,
            children: {
              "syslog": {
                name: "syslog",
                type: "file",
                mode: 0o644,
                owner: "root",
                group: "root",
                content: "System logs initialized.",
                modifiedAt: Date.now(),
                size: 26,
              },
            },
          },
        },
      },
    },
  };
}

export const useTerminalStore = create<TerminalState>((set) => ({
  history: [
    {
      id: "init",
      type: "output",
      text: "Linux Odyssey Terminal v1.0\nType 'help' to get started.",
    },
  ],
  cwd: "/home/novice",
  env: { USER: "novice", HOME: "/home/novice", PATH: "/usr/bin" },
  fs: createDefaultFs(),
  processes: [
    { pid: 1, ppid: 0, user: "root", command: "init", cpu: 0, mem: 10, status: "running" },
    { pid: 100, ppid: 1, user: "novice", command: "bash", cpu: 0, mem: 5, status: "running" },
  ],
  addLines: (lines) => set((state) => ({ history: [...state.history, ...lines] })),
  setCwd: (path) => set({ cwd: path }),
  mutateFs: (mutator) =>
    set((state) => {
      const next = structuredClone(state.fs);
      mutator(next);
      return { fs: next };
    }),
}));
