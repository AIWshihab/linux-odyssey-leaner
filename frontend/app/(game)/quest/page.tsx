import Link from "next/link";
import { Trophy } from "lucide-react";

export default function QuestPage() {
  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-3xl font-mono font-bold text-primary">Quest</h1>
        <p className="mt-1 text-muted-foreground">A scenario-driven challenge that checks whether the commands stick.</p>
      </section>

      <section className="rounded-xl border border-border bg-secondary/30 p-6">
        <Trophy className="text-terminal-yellow" />
        <h2 className="mt-4 font-mono text-xl font-semibold">Repair the Training Server</h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Inspect directories, read logs, and prove you can move through a Linux system with confidence.
        </p>
        <Link href="/lesson" className="mt-5 inline-block rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
          Begin Quest
        </Link>
      </section>
    </div>
  );
}
