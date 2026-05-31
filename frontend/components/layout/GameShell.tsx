"use client";

import Link from "next/link";
import { useGameStore } from "@/stores/gameStore";
import { Terminal, TreePine, LayoutDashboard, Beaker, BookOpen, Trophy, BarChart3 } from "lucide-react";

export default function GameShell({ children }: { children: React.ReactNode }) {
  const { level, title, xp } = useGameStore();
  const xpIntoLevel = xp % 1000;
  const xpPercent = (xpIntoLevel / 1000) * 100;

  return (
    <div className="flex h-screen bg-background text-foreground">
      <aside className="w-64 border-r border-border bg-secondary/30 flex flex-col">
        <div className="p-4 border-b border-border">
          <div className="font-mono font-bold text-primary text-lg">LINUX ODYSSEY</div>
          <div className="mt-2 text-xs text-muted-foreground">{title}</div>
          <div className="mt-1 w-full bg-muted rounded-full h-2">
            <div className="bg-primary h-2 rounded-full transition-all" style={{ width: `${xpPercent}%` }} />
          </div>
          <div className="text-xs text-right mt-1 text-muted-foreground">Lv. {level}</div>
        </div>

        <nav className="flex-1 p-2 space-y-1">
          <NavLink href="/dashboard" icon={<LayoutDashboard size={18} />}>Dashboard</NavLink>
          <NavLink href="/worlds" icon={<TreePine size={18} />}>Worlds</NavLink>
          <NavLink href="/skill-tree" icon={<BookOpen size={18} />}>Skill Tree</NavLink>
          <NavLink href="/sandbox" icon={<Terminal size={18} />}>Sandbox</NavLink>
          <NavLink href="/review" icon={<Beaker size={18} />}>Review</NavLink>
          <NavLink href="/analytics" icon={<BarChart3 size={18} />}>Analytics</NavLink>
        </nav>

        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-2">
            <Trophy size={16} className="text-terminal-yellow" />
            <span className="text-xs text-muted-foreground">0 achievements</span>
          </div>
        </div>
      </aside>

      <main className="flex-1 overflow-auto p-6">{children}</main>
    </div>
  );
}

function NavLink({ href, icon, children }: { href: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 px-3 py-2 rounded-md text-sm hover:bg-secondary transition"
    >
      {icon}
      {children}
    </Link>
  );
}
