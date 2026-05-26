"use client";

import { motion } from "framer-motion";
import { GlassCard } from "./GlassCard";
import { Glow } from "./Glow";

interface MentorCardProps {
  name: string;
  role: string;
  recommendation: string;
  image?: string;
  onClick?: () => void;
  index?: number;
}

export function MentorCard({ name, role, recommendation, image, onClick, index = 0 }: MentorCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.2, duration: 0.8, ease: "easeOut" }}
      className="relative group cursor-pointer"
      onClick={onClick}
    >
      <Glow color="gold" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity duration-700 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />

      <GlassCard className="h-full border-white/5 group-hover:border-valen-gold/30 group-hover:glow-gold flex flex-col items-center text-center">
        <div className="w-32 h-32 rounded-full bg-valen-bg border-2 border-valen-gold/20 overflow-hidden mb-6 group-hover:border-valen-gold/50 transition-colors">
          <div className="w-full h-full bg-gradient-to-br from-valen-gold/10 to-valen-bg flex items-center justify-center text-3xl font-serif text-valen-gold">
            {name.charAt(0)}
          </div>
        </div>

        <h3 className="text-xl font-medium text-valen-text mb-1">{name}</h3>
        <p className="text-sm text-valen-gold/80 font-medium mb-4 tracking-wide uppercase">{role}</p>
        <p className="text-valen-secondary text-sm leading-relaxed italic">
          "{recommendation}"
        </p>
      </GlassCard>
    </motion.div>
  );
}
