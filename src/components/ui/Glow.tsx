"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlowProps {
  color?: "cyan" | "gold" | "emerald";
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

export function Glow({ color = "cyan", className, size = "md" }: GlowProps) {
  const sizes = {
    sm: "w-32 h-32 blur-2xl",
    md: "w-64 h-64 blur-3xl",
    lg: "w-96 h-96 blur-[80px]",
    xl: "w-[500px] h-[500px] blur-[120px]",
  };

  const colors = {
    cyan: "bg-valen-primary/20",
    gold: "bg-valen-gold/15",
    emerald: "bg-valen-success/15",
  };

  return (
    <motion.div
      animate={{
        scale: [1, 1.1, 1],
        opacity: [0.5, 0.8, 0.5],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className={cn(
        "absolute rounded-full pointer-events-none -z-10",
        sizes[size],
        colors[color],
        className
      )}
    />
  );
}
