import Link from "next/link";

export default function LabPage() {
  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-3xl font-mono font-bold text-primary">Lab</h1>
        <p className="mt-1 text-muted-foreground">Hands-on drills for commands, files, permissions, and services.</p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {["Filesystem drill", "Permissions drill", "Process drill", "Networking drill"].map((lab) => (
          <Link key={lab} href="/sandbox" className="rounded-xl border border-border bg-secondary/30 p-6 hover:border-primary transition">
            <h2 className="font-mono font-semibold">{lab}</h2>
            <p className="mt-2 text-sm text-muted-foreground">Open a guided terminal environment.</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
