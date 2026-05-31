"use client";

import Terminal from "@/components/terminal/Terminal";

export default function SandboxPage() {
  return (
    <div className="h-full flex flex-col">
      <div className="mb-4">
        <h1 className="text-2xl font-mono font-bold text-primary">Sandbox</h1>
        <p className="text-sm text-muted-foreground">Free-play terminal. Experiment without consequences.</p>
      </div>
      <div className="flex-1 min-h-0">
        <Terminal />
      </div>
    </div>
  );
}
