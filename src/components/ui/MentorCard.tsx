"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";

interface MentorCardProps {
  name: string;
  role: string;
  recommendation: string;
  index: number;
  onClick: () => void;
}

export function MentorCard({ name, role, recommendation, index, onClick }: MentorCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -8 }}
      onClick={onClick}
      className="group cursor-pointer relative bg-white rounded-[2.5rem] p-8 border border-valen-border hover:border-valen-primary/30 transition-all duration-500 shadow-sm hover:shadow-2xl overflow-hidden"
    >
      <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="w-10 h-10 rounded-full bg-valen-primary/10 flex items-center justify-center text-valen-primary">
          <ArrowUpRight size={20} />
        </div>
      </div>

      <div className="mb-8 relative">
        <div className="w-20 h-20 rounded-2xl bg-valen-bg-secondary border border-valen-border flex items-center justify-center group-hover:bg-valen-primary/5 transition-colors duration-500">
          <span className="text-3xl font-serif text-valen-text group-hover:text-valen-primary transition-colors">{name.charAt(0)}</span>
        </div>
        <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-white border border-valen-border flex items-center justify-center text-valen-gold">
          <Sparkles size={14} />
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <h3 className="text-2xl font-semibold text-valen-text group-hover:text-valen-primary transition-colors duration-500">{name}</h3>
          <p className="text-xs uppercase tracking-[0.2em] text-valen-secondary font-medium mt-1">{role}</p>
        </div>

        <p className="text-sm text-valen-secondary leading-relaxed font-light">
          {recommendation}
        </p>

        <div className="pt-4 flex items-center gap-2 text-[10px] uppercase tracking-widest text-valen-primary font-bold opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0 duration-500">
          Begin Session
        </div>
      </div>
    </motion.div>
  );
}
