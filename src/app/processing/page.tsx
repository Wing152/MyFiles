"use client";

import { Glow } from "@/components/ui/Glow";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const subtexts = [
  "Understanding your journey...",
  "Searching through wisdom...",
  "Aligning minds and purpose...",
  "Finding voices that match your soul...",
  "Building your circle of guidance...",
];

export default function ProcessingPage() {
  const [index, setIndex] = useState(0);
  const router = useRouter();

  useEffect(() => {
    const textInterval = setInterval(() => {
      setIndex((prev) => (prev + 1) % subtexts.length);
    }, 2000);

    const redirectTimeout = setTimeout(() => {
      router.push("/mentors");
    }, 8000);

    return () => {
      clearInterval(textInterval);
      clearTimeout(redirectTimeout);
    };
  }, [router]);

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden bg-valen-bg">
      <Glow color="cyan" size="xl" className="opacity-30" />

      <div className="relative w-48 h-48 mb-12">
        {/* Neural constellation animation */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-valen-primary rounded-full"
            initial={{
              x: Math.cos(i * 60 * Math.PI / 180) * 80,
              y: Math.sin(i * 60 * Math.PI / 180) * 80,
              opacity: 0.2
            }}
            animate={{
              x: [
                Math.cos(i * 60 * Math.PI / 180) * 80,
                Math.cos(i * 60 * Math.PI / 180) * 100,
                Math.cos(i * 60 * Math.PI / 180) * 80
              ],
              opacity: [0.2, 0.8, 0.2]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: i * 0.5,
              ease: "easeInOut"
            }}
          />
        ))}

        <motion.div
          className="absolute inset-0 border border-valen-primary/30 rounded-full"
          animate={{ rotate: 360, scale: [1, 1.05, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        />

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-1 bg-valen-primary h-12 rounded-full glow-cyan animate-pulse" />
        </div>
      </div>

      <div className="text-center space-y-6">
        <h1 className="text-2xl font-light text-valen-text tracking-widest uppercase">
          Finding the best role models for you
        </h1>

        <div className="h-6">
          <AnimatePresence mode="wait">
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.8 }}
              className="text-valen-secondary font-light italic"
            >
              {subtexts[index]}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      <div className="absolute bottom-20 w-64 h-px bg-white/5 overflow-hidden">
        <motion.div
          className="h-full bg-valen-primary glow-cyan"
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          transition={{ duration: 8, ease: "easeInOut" }}
        />
      </div>
    </main>
  );
}
