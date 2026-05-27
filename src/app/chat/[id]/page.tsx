"use client";

import { Glow } from "@/components/ui/Glow";
import { mentors } from "@/lib/mentors";
import { useStore } from "@/lib/store";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Send, Sparkles, LayoutDashboard, User, Brain } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { Button } from "@/components/ui/Button";

export default function ChatPage() {
  const params = useParams();
  const id = params?.id as string;
  const mentor = mentors.find((m) => m.id === id);
  const { chatHistory, addMessage, updateWisdomScore } = useStore();

  const [messages, setMessages] = useState(chatHistory[id] || []);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [streamingMessage, setStreamingMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (mentor && messages.length === 0) {
      const welcomeMsg = {
        role: "assistant" as const,
        content: `Greetings, seeker. I am ${mentor.name}. I sense your presence and your desire for ${mentor.role}. How may I serve your journey today?`,
      };

      const timeout = setTimeout(() => {
        setMessages([welcomeMsg]);
        addMessage(id, welcomeMsg);
      }, 0);
      return () => clearTimeout(timeout);
    }
  }, [mentor, id, messages.length, addMessage]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, streamingMessage]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = { role: "user" as const, content: input };
    setMessages((prev) => [...prev, userMessage]);
    addMessage(id, userMessage);
    setInput("");
    setIsLoading(true);
    setStreamingMessage("");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMessage],
          mentorId: id,
        }),
      });

      if (!response.body) return;

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let accumulatedResponse = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value);
        accumulatedResponse += chunk;
        setStreamingMessage(accumulatedResponse);
      }

      const assistantMsg = { role: "assistant" as const, content: accumulatedResponse };
      setMessages((prev) => [...prev, assistantMsg]);
      addMessage(id, assistantMsg);
      setStreamingMessage("");

      if (id === 'marcus-aurelius') updateWisdomScore('philosophy', 1);
      if (id === 'leonardo-da-vinci') updateWisdomScore('art', 1);
      if (id === 'marie-curie') updateWisdomScore('science', 1);
      if (id === 'sun-tzu') updateWisdomScore('strategy', 1);

    } catch (error) {
      console.error("Chat failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!mentor) return <div>Mentor not found</div>;

  return (
    <main className="relative h-screen flex flex-col bg-valen-bg overflow-hidden">
      <Glow color="cyan" size="xl" className="opacity-5 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      {/* Header */}
      <header className="z-50 px-8 py-4 flex items-center justify-between bg-white/80 backdrop-blur-md border-b border-valen-border/50">
        <div className="flex items-center gap-6">
          <Link href="/mentors" className="text-valen-secondary hover:text-valen-primary transition-colors">
            <ArrowLeft size={20} />
          </Link>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-valen-bg-secondary border border-valen-border flex items-center justify-center text-valen-text font-serif font-bold">
              {mentor.name.charAt(0)}
            </div>
            <div>
              <h1 className="text-valen-text font-bold leading-none">{mentor.name}</h1>
              <span className="text-[10px] uppercase tracking-[0.2em] text-valen-primary font-bold">{mentor.role}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
           <Link href="/wisdom">
              <Button variant="ghost" className="hidden md:flex gap-2 text-xs py-2 px-4">
                 <LayoutDashboard size={14} /> Dashboard
              </Button>
           </Link>
           <div className="px-4 py-1.5 rounded-full border border-valen-success/20 bg-valen-success/5 flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-valen-success animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-valen-success">Resonating</span>
          </div>
        </div>
      </header>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto px-6 py-12 no-scrollbar">
        <div className="max-w-4xl mx-auto space-y-10">
          <AnimatePresence initial={false}>
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-4 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}
              >
                <div className={`w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center border border-valen-border ${msg.role === 'user' ? 'bg-valen-primary text-white' : 'bg-white text-valen-text'}`}>
                  {msg.role === 'user' ? <User size={18} /> : <span>{mentor.name.charAt(0)}</span>}
                </div>
                <div className={`max-w-[75%] space-y-2 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                  <div className={`inline-block p-6 rounded-3xl text-lg font-light leading-relaxed shadow-sm border ${msg.role === 'user' ? 'bg-valen-primary text-white border-valen-primary' : 'bg-white text-valen-text border-valen-border'}`}>
                    <div className="prose prose-sm max-w-none prose-p:leading-relaxed prose-pre:bg-valen-bg-secondary prose-pre:text-valen-text">
                      <ReactMarkdown>
                        {msg.content}
                      </ReactMarkdown>
                    </div>
                  </div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-valen-secondary/40">
                    {msg.role === "user" ? "Your Inquiry" : mentor.name}
                  </div>
                </div>
              </motion.div>
            ))}

            {streamingMessage && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex gap-4 flex-row"
              >
                <div className="w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center border border-valen-border bg-white text-valen-text">
                  {mentor.name.charAt(0)}
                </div>
                <div className="max-w-[75%] space-y-2">
                  <div className="inline-block p-6 rounded-3xl text-lg font-light leading-relaxed bg-white text-valen-text border border-valen-border shadow-sm">
                    <div className="prose prose-sm max-w-none">
                      <ReactMarkdown>
                        {streamingMessage}
                      </ReactMarkdown>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {isLoading && !streamingMessage && (
            <div className="flex gap-4 items-center pl-14">
               <div className="flex gap-1.5">
                  <div className="w-2 h-2 bg-valen-primary/40 rounded-full animate-bounce [animation-delay:-0.3s]" />
                  <div className="w-2 h-2 bg-valen-primary/40 rounded-full animate-bounce [animation-delay:-0.15s]" />
                  <div className="w-2 h-2 bg-valen-primary/40 rounded-full animate-bounce" />
               </div>
               <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-valen-secondary/40 italic">Assembling wisdom...</span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="p-8 bg-gradient-to-t from-valen-bg via-valen-bg to-transparent">
        <div className="max-w-4xl mx-auto relative group">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Share your thoughts or ask for guidance..."
            className="w-full bg-white border border-valen-border rounded-[2rem] py-6 pl-8 pr-20 text-lg text-valen-text focus:outline-none focus:ring-4 focus:ring-valen-primary/10 transition-all placeholder:text-valen-secondary/40 shadow-xl resize-none h-[88px] no-scrollbar"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-14 h-14 rounded-[1.5rem] bg-valen-primary text-white flex items-center justify-center hover:scale-105 transition-all shadow-lg shadow-valen-primary/30 disabled:opacity-50 disabled:grayscale"
          >
            <Send size={24} />
          </button>
        </div>
        <div className="mt-6 flex justify-center gap-12">
           <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.3em] text-valen-secondary/50">
             <Sparkles size={12} className="text-valen-gold" />
             Streaming Wisdom
           </div>
           <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.3em] text-valen-secondary/50">
             <Brain size={12} className="text-valen-primary" />
             Neural Sync Active
           </div>
        </div>
      </div>
    </main>
  );
}
