"use client";

import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { Glow } from "@/components/ui/Glow";
import { mentors } from "@/lib/mentors";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Send, Sparkles, Mic, MicOff, Volume2, VolumeX } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

interface Message {
  role: "user" | "assistant" | "tool";
  content: string;
  tool_call_id?: string;
  name?: string;
}

export default function ChatPage() {
  const { id } = useParams();
  const mentor = mentors.find((m) => m.id === id);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.continuous = false;
        recognitionRef.current.interimResults = false;
        recognitionRef.current.lang = "en-US";

        recognitionRef.current.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          setInput(transcript);
          setIsListening(false);
        };

        recognitionRef.current.onerror = (event: any) => {
          console.error("Speech recognition error:", event.error);
          setIsListening(false);
        };

        recognitionRef.current.onend = () => {
          setIsListening(false);
        };
      }
    }
  }, []);

  useEffect(() => {
    if (mentor && messages.length === 0) {
      const isStartup = new URLSearchParams(window.location.search).get("startup") === "true";
      const greeting = isStartup
        ? `Welcome back. Valen OS is now online and ready to assist you. What shall we accomplish today?`
        : `Greetings, seeker. I am ${mentor.name}. I sense your presence and your desire for ${mentor.role === 'Master Strategist' ? 'clarity' : 'growth'}. How may I serve your journey today?`;

      setMessages([
        {
          role: "assistant",
          content: greeting,
        },
      ]);

      if (isStartup) {
        setIsVoiceEnabled(true);
      }
    }
  }, [mentor]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });

    // Speak the last assistant message if voice is enabled
    const lastMessage = messages[messages.length - 1];
    if (isVoiceEnabled && lastMessage?.role === "assistant") {
      speak(lastMessage.content);
    }
  }, [messages, isVoiceEnabled]);

  const speak = (text: string) => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      // Cancel any ongoing speech
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      utterance.pitch = 1;
      window.speechSynthesis.speak(utterance);
    }
  };

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      try {
        recognitionRef.current?.start();
        setIsListening(true);
      } catch (error) {
        console.error("Failed to start speech recognition:", error);
      }
    }
  };

  const handleSend = async (customInput?: string) => {
    const textToSend = customInput || input;
    if (!textToSend.trim() || isLoading) return;

    const userMessage = { role: "user" as const, content: textToSend };
    if (!customInput) {
      setMessages((prev) => [...prev, userMessage]);
      setInput("");
    }
    setIsLoading(true);

    try {
      const currentMessages = customInput ? messages : [...messages, userMessage];
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: currentMessages,
          mentorId: id,
        }),
      });

      const data = await response.json();

      if (data.tool_calls && data.tool_calls.length > 0) {
        // Handle tool calls
        let updatedMessages = [...currentMessages];

        for (const toolCall of data.tool_calls) {
          if (toolCall.function.name === "execute_command") {
            const args = JSON.parse(toolCall.function.arguments);

            const assistantToolCallMessage = {
              role: "assistant" as const,
              content: `Executing system command: ${args.command}`,
              tool_calls: [toolCall]
            };

            setMessages(prev => [...prev, assistantToolCallMessage]);
            updatedMessages.push(assistantToolCallMessage as any);

            const execResponse = await fetch("/api/execute", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ command: args.command }),
            });
            const execData = await execResponse.json();

            const toolResultMessage: Message = {
              role: "tool",
              tool_call_id: toolCall.id,
              name: "execute_command",
              content: execData.output || execData.error || "Command executed successfully.",
            };

            setMessages(prev => [...prev, toolResultMessage]);
            updatedMessages.push(toolResultMessage);

            // Recursively call chat to process tool result
            const nextResponse = await fetch("/api/chat", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                messages: updatedMessages,
                mentorId: id,
              }),
            });
            const nextData = await nextResponse.json();
            if (nextData.message) {
              const finalAssistantMessage = { role: "assistant" as const, content: nextData.message };
              setMessages((prev) => [...prev, finalAssistantMessage]);
            }
          }
        }
      } else if (data.message) {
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
              msg.role !== "tool" && (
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
                          : msg.content?.startsWith("Executing system command")
                            ? "bg-valen-gold/10 border border-valen-gold/20 text-valen-gold text-sm font-mono"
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
              )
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
          <div className="flex gap-2">
            <div className="relative flex-1">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Share your thoughts or ask for guidance..."
                className="w-full glass bg-valen-card/20 rounded-full py-6 pl-8 pr-20 text-valen-text focus:outline-none focus:border-valen-primary/30 transition-all placeholder:text-valen-secondary/40"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-2">
                <button
                  onClick={toggleListening}
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${isListening ? "bg-valen-primary text-valen-bg animate-pulse" : "text-valen-secondary hover:text-valen-text"}`}
                >
                  {isListening ? <Mic size={20} /> : <MicOff size={20} />}
                </button>
                <button
                  onClick={() => handleSend()}
                  disabled={!input.trim() || isLoading}
                  className="w-10 h-10 rounded-full bg-valen-primary text-valen-bg flex items-center justify-center hover:scale-105 transition-transform disabled:opacity-50"
                >
                  <Send size={20} />
                </button>
              </div>
            </div>
            <button
              onClick={() => {
                setIsVoiceEnabled(!isVoiceEnabled);
                if (isVoiceEnabled) window.speechSynthesis.cancel();
              }}
              className={`w-14 h-14 rounded-full glass flex items-center justify-center transition-all ${isVoiceEnabled ? "text-valen-gold border-valen-gold/50" : "text-valen-secondary/40"}`}
            >
              {isVoiceEnabled ? <Volume2 size={24} /> : <VolumeX size={24} />}
            </button>
          </div>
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
