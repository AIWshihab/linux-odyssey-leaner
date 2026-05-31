"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useGameStore } from "@/stores/gameStore";

export default function DashboardPage() {
  const { level, title, xp } = useGameStore();

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-mono font-bold text-primary">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Welcome back, {title}. Continue your journey.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard label="Level" value={level.toString()} />
        <StatCard label="Total XP" value={xp.toString()} />
        <StatCard label="Current Rank" value={title} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-xl border border-border bg-secondary/30">
          <h2 className="font-mono font-semibold text-lg mb-4">Continue Learning</h2>
          <div className="space-y-3">
            <Link href="/worlds" className="block p-4 rounded-lg border border-border hover:border-primary transition">
              <div className="font-semibold">World 1: Survival</div>
              <div className="text-sm text-muted-foreground">Master the terminal basics</div>
            </Link>
          </div>
        </div>

        <div className="p-6 rounded-xl border border-border bg-secondary/30">
          <h2 className="font-mono font-semibold text-lg mb-4">Daily Review</h2>
          <p className="text-sm text-muted-foreground mb-4">Spaced repetition keeps your skills sharp.</p>
          <Link
            href="/review"
            className="inline-block px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition"
          >
            Start Review Session
          </Link>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-6 rounded-xl border border-border bg-secondary/30">
      <div className="text-sm text-muted-foreground">{label}</div>
      <div className="text-2xl font-mono font-bold text-primary mt-1">{value}</div>
    </div>
  );
}
