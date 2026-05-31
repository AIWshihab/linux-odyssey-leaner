import Link from "next/link";
import { currentWorld, worlds } from "@/lib/content";

export default function SkillTreePage() {
  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-3xl font-mono font-bold text-primary">Skill Tree</h1>
        <p className="mt-1 text-muted-foreground">See the path from shell basics to system administration.</p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {worlds.map((world, index) => (
          <Link
            key={world.id}
            href={`/world/${world.id}`}
            className="rounded-xl border border-border bg-secondary/30 p-5 hover:border-primary transition"
          >
            <div className="h-3 w-3 rounded-full" style={{ backgroundColor: world.color }} />
            <div className="mt-4 text-xs font-mono text-muted-foreground">Tier {index + 1}</div>
            <h2 className="mt-1 font-mono font-semibold">{world.name.replace(/^World \d+: /, "")}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{world.desc}</p>
          </Link>
        ))}
      </div>

      <section className="rounded-xl border border-border bg-secondary/30 p-6">
        <h2 className="font-mono font-semibold">Current Focus</h2>
        <p className="mt-2 text-muted-foreground">{currentWorld.desc}</p>
      </section>
    </div>
  );
}
