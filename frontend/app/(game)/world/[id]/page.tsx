import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, Terminal, Trophy } from "lucide-react";
import { worlds } from "@/lib/content";

export default function WorldPage({ params }: { params: { id: string } }) {
  const world = worlds.find((item) => item.id === params.id);

  if (!world) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <Link href="/worlds" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
        <ArrowLeft size={16} />
        Worlds
      </Link>

      <section className="space-y-3">
        <div className="flex items-center gap-3">
          <div className="h-4 w-4 rounded-full" style={{ backgroundColor: world.color }} />
          <p className="text-sm font-mono text-muted-foreground">{world.id}</p>
        </div>
        <h1 className="text-3xl font-mono font-bold text-primary">{world.name}</h1>
        <p className="max-w-2xl text-muted-foreground">{world.desc}</p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <section className="lg:col-span-2 rounded-xl border border-border bg-secondary/30 p-6">
          <div className="flex items-center gap-2 mb-4">
            <BookOpen size={18} className="text-primary" />
            <h2 className="font-mono font-semibold">Lessons</h2>
          </div>
          <div className="space-y-3">
            {world.lessons.map((lesson, index) => (
              <Link
                key={lesson}
                href="/lesson"
                className="flex items-center justify-between rounded-lg border border-border p-4 hover:border-primary transition"
              >
                <div>
                  <div className="font-semibold">{lesson}</div>
                  <div className="text-sm text-muted-foreground">Module {index + 1}</div>
                </div>
                <span className="text-xs font-mono text-primary">Start</span>
              </Link>
            ))}
          </div>
        </section>

        <aside className="space-y-4">
          <Link href="/quest" className="block rounded-xl border border-border bg-secondary/30 p-5 hover:border-primary transition">
            <Trophy size={20} className="text-terminal-yellow" />
            <h2 className="mt-3 font-mono font-semibold">World Quest</h2>
            <p className="mt-1 text-sm text-muted-foreground">Apply this world in a scenario challenge.</p>
          </Link>
          <Link href="/sandbox" className="block rounded-xl border border-border bg-secondary/30 p-5 hover:border-primary transition">
            <Terminal size={20} className="text-primary" />
            <h2 className="mt-3 font-mono font-semibold">Practice Sandbox</h2>
            <p className="mt-1 text-sm text-muted-foreground">Try commands freely before starting.</p>
          </Link>
        </aside>
      </div>
    </div>
  );
}
