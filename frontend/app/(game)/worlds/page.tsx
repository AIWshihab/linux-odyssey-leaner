"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { worlds } from "@/lib/content";

export default function WorldsPage() {
  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-mono font-bold text-primary">Worlds</h1>
        <p className="text-muted-foreground mt-1">Choose your path through the Linux realm.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {worlds.map((world, i) => (
          <motion.div
            key={world.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Link
              href={`/world/${world.id}`}
              className="block p-6 rounded-xl border border-border bg-secondary/30 hover:border-primary transition"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: world.color }} />
                <h2 className="font-mono font-semibold text-lg">{world.name}</h2>
              </div>
              <p className="text-sm text-muted-foreground">{world.desc}</p>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
