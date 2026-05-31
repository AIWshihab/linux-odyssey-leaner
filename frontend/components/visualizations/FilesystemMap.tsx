"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { SimulatedNode } from "@/types";

interface FilesystemMapProps {
  fs: SimulatedNode;
  onNavigate?: (path: string) => void;
}

export default function FilesystemMap({ fs, onNavigate }: FilesystemMapProps) {
  const [expanded, setExpanded] = useState<Set<string>>(new Set(["/"]));

  function toggle(path: string) {
    const next = new Set(expanded);
    if (next.has(path)) next.delete(path);
    else next.add(path);
    setExpanded(next);
  }

  function renderNode(node: SimulatedNode, path: string, depth: number): React.ReactNode {
    const isDir = node.type === "directory";
    const isExpanded = expanded.has(path);
    const hasChildren = isDir && node.children && Object.keys(node.children).length > 0;

    return (
      <div key={path} style={{ marginLeft: depth * 20 }}>
        <motion.div
          className="flex items-center gap-2 py-1 cursor-pointer hover:text-primary transition"
          onClick={() => {
            if (isDir && hasChildren) toggle(path);
            onNavigate?.(path);
          }}
          whileHover={{ x: 4 }}
        >
          <span className="text-muted-foreground text-xs">
            {isDir ? (isExpanded ? "▼" : "▶") : "•"}
          </span>
          <span className={isDir ? "font-semibold text-terminal-blue" : "text-foreground"}>
            {node.name}
          </span>
          {node.type === "file" && (
            <span className="text-xs text-muted-foreground">{node.size}b</span>
          )}
        </motion.div>

        {isDir && isExpanded && hasChildren && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}>
            {Object.entries(node.children!).map(([name, child]) =>
              renderNode(child, `${path === "/" ? "" : path}/${name}`, depth + 1)
            )}
          </motion.div>
        )}
      </div>
    );
  }

  return (
    <div className="p-4 rounded-xl border border-border bg-terminal-bg font-mono text-sm overflow-auto max-h-[500px]">
      <div className="text-xs text-muted-foreground mb-2">Filesystem Map</div>
      {renderNode(fs, "/", 0)}
    </div>
  );
}
