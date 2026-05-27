"use client";

import { Button } from "@/components/ui/Button";
import { Glow } from "@/components/ui/Glow";
import { useStore } from "@/lib/store";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ChevronRight, ArrowLeft } from "lucide-react";

const steps = [
  {
    id: "goals",
    question: "What is your primary focus right now?",
    options: ["Building a Legacy", "Finding Inner Peace", "Scientific Discovery", "Strategic Mastery", "Artistic Expression", "Financial Wisdom"],
    multi: true
  },
  {
    id: "interests",
    question: "Which areas of life fascinate you most?",
    options: ["Philosophy", "Physics", "Military History", "Renaissance Art", "Macroeconomics", "Stoicism"],
    multi: true
  },
  {
    id: "ambitions",
    question: "Describe your greatest ambition in one sentence.",
    type: "text",
    placeholder: "I want to build something that outlasts me..."
  }
];

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [textInput, setTextInput] = useState("");
  const { setOnboarding } = useStore();
  const router = useRouter();

  const step = steps[currentStep];

  const handleNext = () => {
    if (step.type === "text") {
      setOnboarding({ ambitions: textInput });
    } else {
      if (step.id === "goals") setOnboarding({ goals: selectedOptions });
      if (step.id === "interests") setOnboarding({ interests: selectedOptions });
    }

    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
      setSelectedOptions([]);
    } else {
      setOnboarding({ completed: true });
      router.push("/processing");
    }
  };

  const toggleOption = (option: string) => {
    if (selectedOptions.includes(option)) {
      setSelectedOptions(selectedOptions.filter(o => o !== option));
    } else {
      setSelectedOptions([...selectedOptions, option]);
    }
  };

  return (
    <main className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden bg-valen-bg">
      <Glow color="cyan" size="xl" className="opacity-10 top-[-20%] left-[-10%]" />

      <div className="w-full max-w-3xl z-10">
        <div className="mb-12 flex justify-between items-center">
          <div className="flex gap-2">
            {steps.map((_, i) => (
              <div
                key={i}
                className={`h-1.5 w-16 rounded-full transition-all duration-500 ${i <= currentStep ? "bg-valen-primary" : "bg-valen-border"}`}
              />
            ))}
          </div>
          <span className="text-xs font-bold text-valen-secondary uppercase tracking-widest">
            Step {currentStep + 1} of {steps.length}
          </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <h2 className="text-4xl font-bold text-valen-text mb-12 leading-tight">
              {step.question}
            </h2>

            {step.type === "text" ? (
              <div className="space-y-8">
                <textarea
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  placeholder={step.placeholder}
                  className="w-full h-40 bg-white border border-valen-border rounded-3xl p-8 text-xl text-valen-text focus:outline-none focus:ring-4 focus:ring-valen-primary/10 transition-all placeholder:text-valen-secondary/30 resize-none shadow-sm"
                />
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {step.options?.map((option) => (
                  <button
                    key={option}
                    onClick={() => toggleOption(option)}
                    className={`
                      px-8 py-6 rounded-2xl border text-left transition-all duration-300
                      ${selectedOptions.includes(option)
                        ? "bg-valen-primary border-valen-primary text-white shadow-lg shadow-valen-primary/20"
                        : "bg-white border-valen-border text-valen-secondary hover:border-valen-primary/50 hover:text-valen-text shadow-sm"
                      }
                    `}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-semibold">{option}</span>
                      {selectedOptions.includes(option) && <ChevronRight size={20} />}
                    </div>
                  </button>
                ))}
              </div>
            )}

            <div className="mt-12 flex justify-between items-center">
              <button
                onClick={() => currentStep > 0 && setCurrentStep(currentStep - 1)}
                className={`flex items-center gap-2 text-sm font-bold text-valen-secondary hover:text-valen-text transition-colors ${currentStep === 0 ? "invisible" : ""}`}
              >
                <ArrowLeft size={16} /> Back
              </button>

              <Button
                onClick={handleNext}
                disabled={step.type === "text" ? !textInput.trim() : selectedOptions.length === 0}
                className="px-10 py-5"
              >
                {currentStep === steps.length - 1 ? "Complete Alignment" : "Continue"}
              </Button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.4em] text-valen-secondary/40 font-bold">
        Neural Architecture Synchronization
      </div>
    </main>
  );
}
