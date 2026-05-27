"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { Glow } from "@/components/ui/Glow";
import { useStore } from "@/lib/store";
import { motion } from "framer-motion";
import { ArrowLeft, Brain, TrendingUp, Sparkles, BookOpen, Microscope, Briefcase, Calculator, Palette } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function WisdomPage() {
  const { wisdomScores } = useStore();
  const [dots, setDots] = useState<{left: string, top: string, delay: string}[]>([]);

  useEffect(() => {
    const newDots = [...Array(12)].map(() => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: `${Math.random() * 2}s`
    }));

    const timeout = setTimeout(() => {
      setDots(newDots);
    }, 0);
    return () => clearTimeout(timeout);
  }, []);

  const categories = [
    { name: "Philosophy", score: wisdomScores.philosophy, color: "#F59E0B", icon: <BookOpen size={20} /> },
    { name: "Science", score: wisdomScores.science, color: "#06B6D4", icon: <Microscope size={20} /> },
    { name: "Strategy", score: wisdomScores.strategy, color: "#10B981", icon: <Briefcase size={20} /> },
    { name: "Art", score: wisdomScores.art, color: "#EC4899", icon: <Palette size={20} /> },
    { name: "Finance", score: wisdomScores.finance, color: "#8B5CF6", icon: <Calculator size={20} /> },
  ];

  const totalWisdom = Object.values(wisdomScores).reduce((a, b) => a + b, 0);
  const maxWisdom = categories.length * 10;
  const wisdomPercentage = (totalWisdom / maxWisdom) * 100;

  return (
    <main className="relative min-h-screen py-20 px-6 overflow-x-hidden bg-valen-bg">
      <Glow color="cyan" size="xl" className="opacity-5 top-0 left-0" />
      <Glow color="gold" size="xl" className="opacity-5 bottom-0 right-0" />

      <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-valen-border/50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center">
          <Link href="/mentors" className="text-valen-secondary hover:text-valen-primary transition-colors flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
            <ArrowLeft size={16} />
            Back to Sanctuary
          </Link>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto pt-16 z-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          <div className="lg:col-span-1 space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-valen-primary/20 bg-valen-primary/5 text-valen-primary text-[10px] font-bold uppercase tracking-[0.3em] mb-6">
                <Brain size={12} />
                Cognitive Profile
              </div>
              <h1 className="text-5xl font-bold text-valen-text mb-6">Your Evolution</h1>
              <p className="text-valen-secondary text-lg font-light leading-relaxed">
                A dynamic map of your intellectual and spiritual growth across the five pillars of wisdom.
              </p>
            </div>

            <GlassCard className="p-8 bg-valen-primary text-white border-none shadow-2xl shadow-valen-primary/20 overflow-hidden relative">
              <div className="relative z-10">
                <p className="text-xs font-bold uppercase tracking-[0.2em] opacity-80 mb-2">Total Wisdom Resonance</p>
                <div className="text-6xl font-bold mb-6">{totalWisdom} <span className="text-2xl opacity-60">/ {maxWisdom}</span></div>
                <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
                   <motion.div
                     initial={{ width: 0 }}
                     animate={{ width: `${wisdomPercentage}%` }}
                     transition={{ duration: 1.5, ease: "easeOut" }}
                     className="h-full bg-white shadow-[0_0_15px_rgba(255,255,255,0.5)]"
                   />
                </div>
              </div>
              <Sparkles className="absolute -bottom-4 -right-4 text-white/10 w-32 h-32" />
            </GlassCard>
          </div>

          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <GlassCard className="p-8 hover:border-valen-primary/30 transition-all">
                  <div className="flex justify-between items-start mb-8">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg"
                      style={{ backgroundColor: cat.color }}
                    >
                      {cat.icon}
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-valen-text">{cat.score}</div>
                      <div className="text-[10px] text-valen-secondary font-bold uppercase tracking-widest">/ 10 Points</div>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-valen-text mb-4">{cat.name}</h3>

                  <div className="w-full h-1.5 bg-valen-bg-secondary rounded-full overflow-hidden mb-4">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${cat.score * 10}%` }}
                      transition={{ duration: 1.2, delay: 0.5 + i * 0.1 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: cat.color }}
                    />
                  </div>

                  <div className="flex items-center gap-1 text-valen-success text-[10px] font-bold uppercase tracking-widest">
                    <TrendingUp size={12} />
                    Synchronizing
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Dynamic Analytics Visual */}
        <div className="mt-16">
          <GlassCard className="p-12 border-valen-border/40">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-3xl font-bold text-valen-text mb-6">Neural Insights</h2>
                  <div className="space-y-6">
                    <div className="p-4 bg-valen-bg-secondary rounded-2xl border border-valen-border/50">
                      <p className="text-sm text-valen-secondary leading-relaxed">
                        <span className="font-bold text-valen-text">Dominant Path:</span> {categories.sort((a,b) => b.score - a.score)[0].name}. Your recent dialogues show a strong alignment with first-principles thinking and objective analysis.
                      </p>
                    </div>
                    <div className="p-4 bg-valen-bg-secondary rounded-2xl border border-valen-border/50">
                      <p className="text-sm text-valen-secondary leading-relaxed">
                        <span className="font-bold text-valen-text">Opportunity:</span> {categories.sort((a,b) => a.score - b.score)[0].name}. Engaging more with mentors in this field will help balance your intellectual resonance.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="h-64 flex items-center justify-center relative">
                   <div className="absolute inset-0 bg-valen-primary/5 rounded-[3rem] animate-pulse" />
                   <div className="relative z-10 flex flex-col items-center">
                     <Brain size={64} className="text-valen-primary mb-4 opacity-40" />
                     <p className="text-xs font-bold text-valen-secondary uppercase tracking-[0.3em]">Processing Neural Patterns</p>
                   </div>
                   <div className="absolute inset-0 overflow-hidden opacity-30">
                     {dots.map((dot, i) => (
                       <div
                        key={i}
                        className="absolute w-1 h-1 bg-valen-primary rounded-full animate-pulse"
                        style={{
                          left: dot.left,
                          top: dot.top,
                          animationDelay: dot.delay
                        }}
                       />
                     ))}
                   </div>
                </div>
             </div>
          </GlassCard>
        </div>
      </div>
    </main>
  );
}
