import { create } from "zustand";

interface GameState {
  xp: number;
  level: number;
  title: string;
  achievements: string[];
  addXp: (amount: number) => void;
  unlockAchievement: (slug: string) => void;
  setPlayer: (xp: number, level: number, title: string) => void;
}

const XP_PER_LEVEL = 1000;

function computeLevel(xp: number): number {
  return Math.floor(xp / XP_PER_LEVEL) + 1;
}

function computeTitle(level: number): string {
  const titles = [
    "Terminal Novice",
    "Explorer",
    "Operator",
    "Administrator",
    "Engineer",
    "Architect",
    "Linux Master",
  ];
  return titles[Math.min(level - 1, titles.length - 1)];
}

export const useGameStore = create<GameState>((set) => ({
  xp: 0,
  level: 1,
  title: "Terminal Novice",
  achievements: [],
  addXp: (amount) =>
    set((state) => {
      const newXp = state.xp + amount;
      const newLevel = computeLevel(newXp);
      const newTitle = computeTitle(newLevel);
      return { xp: newXp, level: newLevel, title: newTitle };
    }),
  unlockAchievement: (slug) =>
    set((state) => ({
      achievements: state.achievements.includes(slug)
        ? state.achievements
        : [...state.achievements, slug],
    })),
  setPlayer: (xp, level, title) => set({ xp, level, title }),
}));
