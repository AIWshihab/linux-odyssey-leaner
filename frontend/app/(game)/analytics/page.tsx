export default function AnalyticsPage() {
  const rows = [
    ["Terminal fluency", "18 commands", "Growing"],
    ["Filesystem", "7 lessons", "Stable"],
    ["Networking", "0 lessons", "Locked"],
  ];

  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-3xl font-mono font-bold text-primary">Analytics</h1>
        <p className="mt-1 text-muted-foreground">Track learning velocity, weak spots, and progress.</p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Metric label="XP earned" value="240" />
        <Metric label="Commands used" value="37" />
        <Metric label="Labs cleared" value="2" />
      </div>

      <section className="rounded-xl border border-border bg-secondary/30 p-6">
        <h2 className="font-mono font-semibold">Skill Health</h2>
        <div className="mt-4 overflow-hidden rounded-lg border border-border">
          {rows.map(([name, volume, status]) => (
            <div key={name} className="grid grid-cols-3 gap-4 border-b border-border p-4 last:border-b-0">
              <span>{name}</span>
              <span className="text-muted-foreground">{volume}</span>
              <span className="font-mono text-primary">{status}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border bg-secondary/30 p-6">
      <div className="text-sm text-muted-foreground">{label}</div>
      <div className="mt-1 text-3xl font-mono font-bold text-primary">{value}</div>
    </div>
  );
}
