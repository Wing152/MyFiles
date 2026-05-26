"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { Glow } from "@/components/ui/Glow";
import { motion } from "framer-motion";
import { ArrowLeft, Brain, TrendingUp, Sparkles } from "lucide-react";
import Link from "next/link";

const categories = [
  { name: "Philosophy", score: 8, color: "var(--color-valen-gold)" },
  { name: "Science", score: 4, color: "var(--color-valen-primary)" },
  { name: "Art", score: 6, color: "#EC4899" }, // Pinkish
  { name: "Strategy", score: 7, color: "var(--color-valen-success)" },
  { name: "Finance", score: 3, color: "#8B5CF6" }, // Violet
];

export default function WisdomPage() {
  return (
    <main className="relative min-h-screen py-20 px-6 overflow-x-hidden bg-valen-bg">
      <Glow color="cyan" size="xl" className="opacity-10 top-0 left-0" />
      <Glow color="gold" size="xl" className="opacity-10 bottom-0 right-0" />

      <nav className="absolute top-0 w-full py-10 px-10 flex items-center z-10">
        <Link href="/mentors" className="text-valen-secondary hover:text-valen-text transition-colors flex items-center gap-2 text-xs uppercase tracking-widest">
          <ArrowLeft size={16} />
          Back to Sanctuary
        </Link>
      </nav>

      <div className="max-w-5xl mx-auto z-10 relative">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-valen-gold/30 bg-valen-gold/5 text-valen-gold text-[10px] uppercase tracking-[0.3em] mb-6"
          >
            <Brain size={12} />
            Intellectual Resonance
          </motion.div>
          <h1 className="text-5xl font-light text-valen-text mb-4">Your Wisdom Evolution</h1>
          <p className="text-valen-secondary max-w-xl mx-auto font-light">
            A reflection of your growth, curiosity, and the depth of your conversations within the sanctuary.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <GlassCard className="flex flex-col items-center text-center p-10 hover:border-white/20">
                <div className="relative w-32 h-32 mb-8">
                  <svg className="w-full h-full -rotate-90">
                    <circle
                      cx="64"
                      cy="64"
                      r="58"
                      className="fill-none stroke-white/5 stroke-[4]"
                    />
                    <motion.circle
                      cx="64"
                      cy="64"
                      r="58"
                      className="fill-none stroke-[4] rounded-full"
                      stroke={cat.color}
                      strokeDasharray={364}
                      initial={{ strokeDashoffset: 364 }}
                      animate={{ strokeDashoffset: 364 - (364 * cat.score) / 10 }}
                      transition={{ duration: 2, ease: "easeOut", delay: 0.5 + i * 0.1 }}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-light text-valen-text">{cat.score}</span>
                    <span className="text-[10px] text-valen-secondary uppercase tracking-widest">/ 10</span>
                  </div>
                </div>
                <h3 className="text-xl font-light text-valen-text mb-2">{cat.name}</h3>
                <div className="flex items-center gap-1 text-valen-success text-[10px] uppercase tracking-widest">
                  <TrendingUp size={10} />
                  Ascending
                </div>
              </GlassCard>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="lg:col-span-1"
          >
            <GlassCard className="h-full flex flex-col justify-center items-center text-center p-10 bg-valen-primary/5 border-valen-primary/20">
              <Sparkles className="text-valen-primary mb-6" size={32} />
              <h3 className="text-xl font-light text-valen-text mb-2">Soul Maturity</h3>
              <p className="text-valen-secondary text-sm font-light leading-relaxed">
                Your presence in the sanctuary is deepening. Continue your dialogues to reveal new dimensions.
              </p>
            </GlassCard>
          </motion.div>
        </div>

        {/* Growth visualization */}
        <div className="mt-20">
           <GlassCard className="p-12 relative overflow-hidden">
             <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
               <div>
                 <h2 className="text-2xl font-light text-valen-text mb-4">The Neural Constellation</h2>
                 <p className="text-valen-secondary font-light leading-relaxed">
                   Each point of light represents a meaningful exchange. Your wisdom is not just a score—it is a network of understanding that expands with every question asked and every truth embraced.
                 </p>
               </div>
               <div className="h-40 flex items-center justify-center relative">
                 <div className="absolute w-full h-full flex items-center justify-center opacity-30">
                   {[...Array(12)].map((_, i) => (
                     <div
                      key={i}
                      className="absolute w-1 h-1 bg-valen-primary rounded-full animate-pulse"
                      style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        animationDelay: `${Math.random() * 2}s`
                      }}
                     />
                   ))}
                 </div>
                 <div className="text-[10px] uppercase tracking-[0.5em] text-valen-primary/60">
                   Synchronizing...
                 </div>
               </div>
             </div>
           </GlassCard>
        </div>
      </div>
    </main>
  );
}
