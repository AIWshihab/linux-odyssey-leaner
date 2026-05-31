import Link from "next/link";
import { Beaker, CheckCircle2 } from "lucide-react";

export default function ReviewPage() {
  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-3xl font-mono font-bold text-primary">Daily Review</h1>
        <p className="mt-1 text-muted-foreground">Refresh yesterday's commands before learning something new.</p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-xl border border-border bg-secondary/30 p-6">
          <div className="text-sm text-muted-foreground">Due today</div>
          <div className="mt-1 text-3xl font-mono font-bold text-primary">4</div>
        </div>
        <div className="rounded-xl border border-border bg-secondary/30 p-6">
          <div className="text-sm text-muted-foreground">Streak</div>
          <div className="mt-1 text-3xl font-mono font-bold text-primary">1</div>
        </div>
        <div className="rounded-xl border border-border bg-secondary/30 p-6">
          <div className="text-sm text-muted-foreground">Mastery</div>
          <div className="mt-1 text-3xl font-mono font-bold text-primary">12%</div>
        </div>
      </div>

      <section className="rounded-xl border border-border bg-secondary/30 p-6">
        <div className="flex items-center gap-2">
          <Beaker size={18} className="text-primary" />
          <h2 className="font-mono font-semibold">Review Queue</h2>
        </div>
        <div className="mt-4 space-y-3">
          {["pwd", "ls -la", "cd /etc", "cat"].map((command) => (
            <div key={command} className="flex items-center justify-between rounded-lg border border-border p-4">
              <span className="font-mono">{command}</span>
              <CheckCircle2 size={18} className="text-muted-foreground" />
            </div>
          ))}
        </div>
        <Link href="/lesson" className="mt-5 inline-block rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
          Start Review
        </Link>
      </section>
    </div>
  );
}
