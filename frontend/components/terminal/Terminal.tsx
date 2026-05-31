"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useTerminalStore } from "@/stores/terminalStore";
import { useGameStore } from "@/stores/gameStore";
import { executeCommand, resolvePath, getNode } from "./Simulator";
import type { TerminalLine } from "@/types";

export default function Terminal() {
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const history = useTerminalStore((s) => s.history);
  const cwd = useTerminalStore((s) => s.cwd);
  const fs = useTerminalStore((s) => s.fs);
  const env = useTerminalStore((s) => s.env);
  const processes = useTerminalStore((s) => s.processes);
  const addLines = useTerminalStore((s) => s.addLines);
  const setCwd = useTerminalStore((s) => s.setCwd);
  const mutateFs = useTerminalStore((s) => s.mutateFs);
  const addXp = useGameStore((s) => s.addXp);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!input.trim()) return;

      const prompt = `${env.USER}@odyssey:${cwd}$`;
      const inputLine: TerminalLine = { id: crypto.randomUUID(), type: "input", text: input, prompt };

      const state = { cwd, fs, env, processes, history: [] };
      const result = executeCommand(input, state);

      if (result.stdout === "__CLEAR__") {
        addLines([inputLine]);
        setInput("");
        return;
      }

      const outputLines: TerminalLine[] = [];
      if (result.stdout) {
        outputLines.push({ id: crypto.randomUUID(), type: "output", text: result.stdout });
      }
      if (result.stderr) {
        outputLines.push({ id: crypto.randomUUID(), type: "error", text: result.stderr });
      }
      if (result.explanation) {
        outputLines.push({ id: crypto.randomUUID(), type: "output", text: `[i] ${result.explanation}` });
      }

      addLines([inputLine, ...outputLines]);

      if (result.exitCode === 0 && input.startsWith("cd ")) {
        const target = input.slice(3).trim();
        const newPath = resolvePath(cwd, target || env.HOME || "/");
        const node = getNode(fs, newPath);
        if (node && node.type === "directory") {
          setCwd(newPath);
        }
      }

      if (result.exitCode === 0 && (input.startsWith("mkdir ") || input.startsWith("touch ") || input.startsWith("rm "))) {
        mutateFs(() => {
          const newState = { cwd, fs, env, processes, history: [] };
          const r = executeCommand(input, newState);
        });
        addXp(5);
      } else if (result.exitCode === 0) {
        addXp(1);
      }

      setInput("");
    },
    [input, cwd, fs, env, processes, addLines, setCwd, mutateFs, addXp]
  );

  return (
    <div
      className="flex flex-col h-full rounded-lg border border-border bg-terminal-bg font-mono text-sm"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="flex items-center gap-2 px-4 py-2 border-b border-border bg-secondary/30">
        <div className="w-3 h-3 rounded-full bg-terminal-red" />
        <div className="w-3 h-3 rounded-full bg-terminal-yellow" />
        <div className="w-3 h-3 rounded-full bg-terminal-green" />
        <span className="ml-2 text-xs text-muted-foreground">bash — odyssey</span>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-1">
        {history.map((line) => (
          <div key={line.id}>
            {line.type === "input" && (
              <div className="flex">
                <span className="text-terminal-green mr-2">{line.prompt}</span>
                <span className="text-foreground">{line.text}</span>
              </div>
            )}
            {line.type === "output" && (
              <div className="text-foreground whitespace-pre-wrap">{line.text}</div>
            )}
            {line.type === "error" && (
              <div className="text-terminal-red whitespace-pre-wrap">{line.text}</div>
            )}
          </div>
        ))}
        <form onSubmit={handleSubmit} className="flex items-center">
          <span className="text-terminal-green mr-2">{`${env.USER}@odyssey:${cwd}$`}</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 bg-transparent outline-none text-foreground"
            autoFocus
            spellCheck={false}
            autoComplete="off"
          />
        </form>
      </div>
    </div>
  );
}
