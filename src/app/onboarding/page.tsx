"use client";

import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { Glow } from "@/components/ui/Glow";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState } from "react";

const steps = [
  {
    question: "What do you seek most right now?",
    options: ["Wisdom", "Peace", "Purpose", "Growth", "Clarity", "Power"],
    key: "seek"
  },
  {
    question: "What kind of life are you trying to build?",
    options: ["Legacy", "Impact", "Freedom", "Balance", "Discovery"],
    key: "life"
  },
  {
    question: "Choose what matters most.",
    options: ["Truth", "Soul", "Creation", "Service", "Excellence"],
    key: "matters"
  },
  {
    question: "What pulls your heart lately?",
    options: ["Ambition", "Curiosity", "Silence", "Humanity", "Future"],
    key: "pull"
  }
];

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [selections, setSelections] = useState<Record<string, string>>({});
  const router = useRouter();

  const handleSelect = (option: string) => {
    const key = steps[currentStep].key;
    setSelections(prev => ({ ...prev, [key]: option }));

    if (currentStep < steps.length - 1) {
      setTimeout(() => setCurrentStep(currentStep + 1), 400);
    } else {
      localStorage.setItem("valen_onboarding", JSON.stringify({ ...selections, [key]: option }));
      setTimeout(() => router.push("/processing"), 600);
    }
  };

  return (
    <main className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      <Glow color="cyan" size="xl" className="opacity-20 top-[-20%] left-[-10%]" />
      <Glow color="gold" size="xl" className="opacity-10 bottom-[-20%] right-[-10%]" />

      <div className="w-full max-w-2xl z-10">
        <div className="mb-12 flex justify-center gap-2">
          {steps.map((_, i) => (
            <div
              key={i}
              className={`h-1 w-12 rounded-full transition-all duration-700 ${i <= currentStep ? "bg-valen-primary glow-cyan" : "bg-white/10"}`}
            />
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-light text-valen-text mb-12">
              {steps[currentStep].question}
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {steps[currentStep].options.map((option) => (
                <button
                  key={option}
                  onClick={() => handleSelect(option)}
                  className={`
                    px-6 py-8 rounded-3xl border transition-all duration-300 text-lg font-light
                    ${selections[steps[currentStep].key] === option
                      ? "bg-valen-primary/20 border-valen-primary text-valen-primary glow-cyan"
                      : "bg-valen-card/30 border-white/5 text-valen-secondary hover:bg-valen-card/50 hover:border-white/20 hover:text-valen-text"
                    }
                  `}
                >
                  {option}
                </button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="absolute bottom-10 text-[10px] uppercase tracking-[0.4em] text-valen-secondary/30">
        The Ritual of Alignment
      </div>
    </main>
  );
}
