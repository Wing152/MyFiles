"use client";

import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { Glow } from "@/components/ui/Glow";
import { mentors } from "@/lib/mentors";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Send, Sparkles } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function ChatPage() {
  const { id } = useParams();
  const mentor = mentors.find((m) => m.id === id);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (mentor && messages.length === 0) {
      setMessages([
        {
          role: "assistant",
          content: `Greetings, seeker. I am ${mentor.name}. I sense your presence and your desire for ${mentor.role === 'Master Strategist' ? 'clarity' : 'growth'}. How may I serve your journey today?`,
        },
      ]);
    }
  }, [mentor]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = { role: "user" as const, content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMessage],
          mentorId: id,
        }),
      });

      const data = await response.json();
      if (data.message) {
        setMessages((prev) => [...prev, { role: "assistant", content: data.message }]);
      }
    } catch (error) {
      console.error("Chat failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!mentor) return <div>Mentor not found</div>;

  return (
    <main className="relative h-screen flex flex-col bg-valen-bg overflow-hidden">
      {/* Background themed glow */}
      <Glow color={mentor.id === 'marcus-aurelius' ? 'gold' : mentor.id === 'marie-curie' ? 'emerald' : 'cyan'} size="xl" className="opacity-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      {/* Header */}
      <header className="z-10 px-8 py-6 flex items-center justify-between border-b border-white/5 glass">
        <div className="flex items-center gap-6">
          <Link href="/mentors" className="text-valen-secondary hover:text-valen-text transition-colors">
            <ArrowLeft size={20} />
          </Link>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-valen-bg border border-valen-gold/30 flex items-center justify-center text-valen-gold font-serif">
              {mentor.name.charAt(0)}
            </div>
            <div>
              <h1 className="text-valen-text font-medium leading-none">{mentor.name}</h1>
              <span className="text-[10px] uppercase tracking-widest text-valen-gold/60">{mentor.role}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-valen-success/20 bg-valen-success/5">
          <div className="w-1.5 h-1.5 rounded-full bg-valen-success animate-pulse" />
          <span className="text-[10px] uppercase tracking-[0.2em] text-valen-success">Deep Presence</span>
        </div>
      </header>

      {/* Chat area */}
      <div className="flex-1 overflow-y-auto px-6 py-10 no-scrollbar">
        <div className="max-w-3xl mx-auto space-y-8">
          <AnimatePresence initial={false}>
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div className={`max-w-[80%] ${msg.role === "user" ? "text-right" : "text-left"}`}>
                  <div
                    className={`
                      inline-block px-6 py-4 rounded-[2rem] text-lg font-light leading-relaxed
                      ${msg.role === "user"
                        ? "bg-valen-primary/10 border border-valen-primary/20 text-valen-text"
                        : "glass text-valen-secondary"
                      }
                    `}
                  >
                    {msg.content}
                  </div>
                  <div className="mt-2 text-[10px] uppercase tracking-widest text-valen-secondary/30">
                    {msg.role === "user" ? "Your Reflection" : mentor.name}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-start"
            >
              <div className="glass px-6 py-4 rounded-[2rem] flex gap-1.5 items-center">
                <span className="w-1.5 h-1.5 bg-valen-gold/50 rounded-full animate-bounce [animation-delay:-0.3s]" />
                <span className="w-1.5 h-1.5 bg-valen-gold/50 rounded-full animate-bounce [animation-delay:-0.15s]" />
                <span className="w-1.5 h-1.5 bg-valen-gold/50 rounded-full animate-bounce" />
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input area */}
      <div className="p-8 z-10">
        <div className="max-w-3xl mx-auto relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Share your thoughts or ask for guidance..."
            className="w-full glass bg-valen-card/20 rounded-full py-6 pl-8 pr-20 text-valen-text focus:outline-none focus:border-valen-primary/30 transition-all placeholder:text-valen-secondary/40"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-valen-primary text-valen-bg flex items-center justify-center hover:scale-105 transition-transform disabled:opacity-50"
          >
            <Send size={20} />
          </button>
        </div>
        <div className="mt-4 flex justify-center gap-8">
           <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-valen-secondary/40">
             <Sparkles size={12} className="text-valen-gold/40" />
             Conversational Resonance
           </div>
           <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-valen-secondary/40">
             Focus Mode Active
           </div>
        </div>
      </div>
    </main>
  );
}
