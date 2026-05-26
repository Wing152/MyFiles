"use client";

import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { Glow } from "@/components/ui/Glow";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");

  return (
    <main className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      <Glow color="cyan" size="lg" className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-30" />

      <Link href="/" className="absolute top-10 left-10 text-xs uppercase tracking-[0.3em] text-valen-secondary hover:text-valen-text transition-colors">
        Back
      </Link>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-md z-10"
      >
        <GlassCard className="p-10 border-white/5 glow-cyan/10">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-light text-valen-text mb-3">Welcome Home</h1>
            <p className="text-valen-secondary text-sm">Enter your sanctuary to continue your evolution.</p>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] text-valen-secondary px-1">Presence Identifier</label>
              <input
                type="email"
                placeholder="email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-valen-bg/50 border border-white/10 rounded-2xl px-5 py-4 text-valen-text focus:outline-none focus:border-valen-primary/50 transition-colors placeholder:text-valen-secondary/30"
              />
            </div>

            <Button className="w-full py-5" disabled={!email}>
              Continue with Light
            </Button>

            <div className="relative flex items-center gap-4 py-2">
              <div className="h-[1px] flex-1 bg-white/5"></div>
              <span className="text-[10px] uppercase tracking-widest text-valen-secondary/40">or</span>
              <div className="h-[1px] flex-1 bg-white/5"></div>
            </div>

            <Button variant="secondary" className="w-full py-4 text-sm">
              Connect Identity
            </Button>
          </div>

          <p className="mt-10 text-center text-[10px] uppercase tracking-[0.2em] text-valen-secondary/40 leading-relaxed">
            By entering, you align with our <br /> terms of growth and soul privacy.
          </p>
        </GlassCard>
      </motion.div>

      <div className="absolute bottom-10 text-[10px] uppercase tracking-[0.4em] text-valen-secondary/20 font-light">
        Sacred Intelligence System
      </div>
    </main>
  );
}
