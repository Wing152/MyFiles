"use client";

import { Glow } from "@/components/ui/Glow";
import { MentorCard } from "@/components/ui/MentorCard";
import { mentors } from "@/lib/mentors";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function MentorsPage() {
  const router = useRouter();

  return (
    <main className="relative min-h-screen py-20 px-6 overflow-x-hidden">
      <Glow color="gold" size="xl" className="opacity-10 top-[-10%] right-[-10%]" />
      <Glow color="cyan" size="xl" className="opacity-10 bottom-[-10%] left-[-10%]" />

      <nav className="absolute top-0 w-full py-10 px-10 flex justify-between items-center z-10">
        <Link href="/" className="text-2xl font-light tracking-[0.3em] uppercase text-valen-text">
          Valen
        </Link>
        <Link href="/wisdom" className="text-valen-secondary hover:text-valen-text transition-colors text-xs uppercase tracking-widest">
          Wisdom Score
        </Link>
      </nav>

      <div className="max-w-6xl mx-auto z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <h1 className="text-4xl font-light text-valen-text mb-4 tracking-tight">Your Council of Wisdom</h1>
          <p className="text-valen-secondary text-lg max-w-2xl mx-auto font-light">
            Based on your journey's resonance, these legendary minds have been called to guide your path.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {mentors.map((mentor, index) => (
            <MentorCard
              key={mentor.id}
              name={mentor.name}
              role={mentor.role}
              recommendation={mentor.recommendation}
              index={index}
              onClick={() => router.push(`/chat/${mentor.id}`)}
            />
          ))}
        </div>
      </div>

      <div className="mt-24 text-center">
        <p className="text-[10px] uppercase tracking-[0.5em] text-valen-secondary/40">
          The sanctuary is open. Choose a mind to begin.
        </p>
      </div>
    </main>
  );
}
