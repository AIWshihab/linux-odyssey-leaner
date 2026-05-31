"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-3xl"
      >
        <h1 className="text-6xl font-mono font-bold text-primary mb-4">LINUX ODYSSEY</h1>
        <p className="text-xl text-muted-foreground mb-8">
          From Absolute Beginner to Linux Master
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/dashboard"
            className="px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition"
          >
            Start Journey
          </Link>
          <Link
            href="/sandbox"
            className="px-6 py-3 rounded-lg border border-border hover:bg-secondary transition"
          >
            Open Terminal
          </Link>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 1 }}
        className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl w-full"
      >
        {[
          { title: "Interactive Terminal", desc: "A full Linux simulator in your browser." },
          { title: "Visual Learning", desc: "See processes, memory, and networking come alive." },
          { title: "Mastery Engine", desc: "Evidence-based learning that ensures retention." },
        ].map((feature) => (
          <div key={feature.title} className="p-6 rounded-xl border border-border bg-secondary/50">
            <h3 className="font-mono font-semibold text-primary mb-2">{feature.title}</h3>
            <p className="text-sm text-muted-foreground">{feature.desc}</p>
          </div>
        ))}
      </motion.div>
    </main>
  );
}
