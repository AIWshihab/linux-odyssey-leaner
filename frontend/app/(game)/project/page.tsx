import Link from "next/link";

export default function ProjectPage() {
  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-3xl font-mono font-bold text-primary">Projects</h1>
        <p className="mt-1 text-muted-foreground">Build small Linux workflows from the skills you unlock.</p>
      </section>

      <section className="rounded-xl border border-border bg-secondary/30 p-6">
        <h2 className="font-mono text-xl font-semibold">Personal Dotfiles Audit</h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Explore configuration files, document what each one controls, and practice making reversible changes.
        </p>
        <Link href="/sandbox" className="mt-5 inline-block rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
          Open Sandbox
        </Link>
      </section>
    </div>
  );
}
