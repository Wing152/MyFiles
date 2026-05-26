"use client";

import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, ReactNode } from "react";
import { motion, HTMLMotionProps } from "framer-motion";

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "variant"> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
}

export function Button({ children, className, variant = "primary", ...props }: ButtonProps) {
  const variants = {
    primary: "bg-valen-primary text-valen-bg hover:bg-valen-primary/90 glow-cyan font-semibold",
    secondary: "glass text-valen-text hover:bg-white/10",
    ghost: "bg-transparent text-valen-secondary hover:text-valen-text",
  };

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      className={cn(
        "px-8 py-4 rounded-full transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:pointer-events-none",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}
