"use client";

import { useState } from "react";
import Terminal from "@/components/terminal/Terminal";
import FilesystemMap from "@/components/visualizations/FilesystemMap";
import { useTerminalStore } from "@/stores/terminalStore";

export default function LessonPage() {
  const [step, setStep] = useState(0);
  const fs = useTerminalStore((s) => s.fs);

  const steps = [
    { title: "Story", content: "You wake up in a digital realm. A cursor blinks before you. Welcome to Linux." },
    { title: "Visual", content: "Explore the filesystem map below." },
    { title: "Practice", content: "Use the terminal to navigate and list files." },
    { title: "Challenge", content: "Find the hidden file in /etc." },
  ];

  return (
    <div className="flex flex-col h-full gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-mono font-bold text-primary">Lesson: Terminal Basics</h1>
        <div className="text-sm text-muted-foreground">
          Step {step + 1} of {steps.length}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 min-h-0">
        <div className="flex flex-col gap-4">
          <div className="p-6 rounded-xl border border-border bg-secondary/30">
            <h2 className="font-mono font-semibold text-lg mb-2">{steps[step].title}</h2>
            <p className="text-muted-foreground">{steps[step].content}</p>
          </div>

          {step === 1 && <FilesystemMap fs={fs} />}

          <div className="flex gap-2 mt-auto">
            <button
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
              className="px-4 py-2 rounded-lg border border-border hover:bg-secondary transition disabled:opacity-50"
            >
              Previous
            </button>
            <button
              onClick={() => setStep((s) => Math.min(steps.length - 1, s + 1))}
              disabled={step === steps.length - 1}
              className="px-4 py-2 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>

        <div className="min-h-0">
          <Terminal />
        </div>
      </div>
    </div>
  );
}
