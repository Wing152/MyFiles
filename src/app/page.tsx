"use client";

import { Button } from "@/components/ui/Button";
import { Glow } from "@/components/ui/Glow";
import { motion } from "framer-motion";
import Link from "next/link";

export default function LandingPage() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
      {/* Background elements */}
      <Glow color="cyan" size="xl" className="top-[-10%] left-[-10%]" />
      <Glow color="gold" size="lg" className="bottom-[-10%] right-[-10%]" />

      <nav className="absolute top-0 w-full py-10 px-10 flex justify-between items-center z-10">
        <div className="text-2xl font-light tracking-[0.3em] uppercase text-valen-text">
          Valen
        </div>
        <Link href="/login" className="text-valen-secondary hover:text-valen-text transition-colors text-sm uppercase tracking-widest">
          Login
        </Link>
      </nav>

      <div className="max-w-4xl text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <h1 className="text-5xl md:text-7xl font-light tracking-tight text-valen-text mb-8 leading-tight">
            Wisdom, <span className="text-valen-primary italic">made human.</span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1.5 }}
          className="text-xl md:text-2xl text-valen-secondary font-light mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          Enter a sanctuary of growth and purpose. Connect with the minds that shape your future.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="flex flex-col items-center gap-6"
        >
          <Link href="/onboarding">
            <Button className="text-lg px-12 py-5 group">
              Begin your journey
            </Button>
          </Link>

          <p className="text-xs uppercase tracking-[0.2em] text-valen-secondary/60">
            For seekers of truth, light, and soul.
          </p>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-10 flex gap-10 opacity-30 text-[10px] uppercase tracking-[0.3em] font-light">
        <span>Earth</span>
        <span>Peace</span>
        <span>Growth</span>
        <span>Soul</span>
      </div>
    </main>
  );
}
