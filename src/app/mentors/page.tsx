"use client";

import { Glow } from "@/components/ui/Glow";
import { MentorCard } from "@/components/ui/MentorCard";
import { mentors } from "@/lib/mentors";
import { useStore } from "@/lib/store";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Brain, LayoutDashboard, Sparkles } from "lucide-react";

export default function MentorsPage() {
  const router = useRouter();
  const { recommendedMentors } = useStore();

  const displayedMentors = mentors.filter(m =>
    recommendedMentors.length > 0 ? recommendedMentors.includes(m.id) : true
  );

  return (
    <main className="relative min-h-screen py-20 px-6 overflow-x-hidden bg-valen-bg">
      <Glow color="cyan" size="xl" className="opacity-5 top-[-10%] right-[-10%]" />
      <Glow color="cyan" size="xl" className="opacity-5 bottom-[-10%] left-[-10%]" />

      <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-valen-border/50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold tracking-tight text-valen-primary flex items-center gap-3">
            <Image src="/logo.png" alt="Valen Logo" width={32} height={32} className="w-8 h-8 object-contain" />
            Valen
          </Link>
          <div className="flex items-center gap-6">
            <Link href="/wisdom" className="flex items-center gap-2 text-sm font-bold text-valen-secondary hover:text-valen-primary transition-colors">
              <LayoutDashboard size={18} />
              Wisdom Dashboard
            </Link>
            <div className="w-10 h-10 rounded-full bg-valen-bg-secondary border border-valen-border flex items-center justify-center text-valen-secondary">
              S
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto pt-20 z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-valen-gold/10 border border-valen-gold/20 text-valen-gold text-xs font-bold uppercase tracking-widest mb-6">
            <Sparkles size={14} />
            Your Personalized Council
          </div>
          <h1 className="text-5xl font-bold text-valen-text mb-6 tracking-tight">Voices of Wisdom</h1>
          <p className="text-valen-secondary text-xl max-w-2xl mx-auto font-light leading-relaxed">
            Based on your neural alignment, these legendary minds have been curated to guide your current evolution.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedMentors.map((mentor, index) => (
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

        {recommendedMentors.length > 0 && displayedMentors.length < mentors.length && (
          <div className="mt-20">
            <h2 className="text-2xl font-bold text-valen-text mb-8 flex items-center gap-3">
              <Brain className="text-valen-secondary" />
              Explore More Minds
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {mentors.filter(m => !recommendedMentors.includes(m.id)).map((mentor) => (
                <div
                  key={mentor.id}
                  onClick={() => router.push(`/chat/${mentor.id}`)}
                  className="bg-white border border-valen-border rounded-3xl p-6 cursor-pointer hover:border-valen-primary/30 hover:shadow-xl transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-valen-bg-secondary rounded-xl mb-4 flex items-center justify-center text-xl font-serif">
                    {mentor.name.charAt(0)}
                  </div>
                  <h4 className="font-bold text-valen-text">{mentor.name}</h4>
                  <p className="text-[10px] font-bold text-valen-secondary uppercase tracking-widest mt-1">{mentor.role}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="mt-32 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.5em] text-valen-secondary/40">
          The sanctuary is open. Begin your dialogue.
        </p>
      </div>
    </main>
  );
}
