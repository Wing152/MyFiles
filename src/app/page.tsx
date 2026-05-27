"use client";

import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { Glow } from "@/components/ui/Glow";
import { motion } from "framer-motion";
import { ArrowRight, Brain, Globe, Sparkles, Zap, Shield, ChevronRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function LandingPage() {
  return (
    <main className="relative min-h-screen bg-valen-bg overflow-x-hidden">
      {/* Sticky Navbar */}
      <nav className="sticky top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-valen-border/50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold tracking-tight text-valen-primary flex items-center gap-3">
            <Image src="/logo.png" alt="Valen Logo" width={32} height={32} className="w-8 h-8 object-contain" />
            Valen
          </Link>
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-valen-secondary">
            <a href="#features" className="hover:text-valen-primary transition-colors">Features</a>
            <a href="#mentors" className="hover:text-valen-primary transition-colors">Mentors</a>
            <a href="#about" className="hover:text-valen-primary transition-colors">About</a>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-semibold text-valen-secondary hover:text-valen-primary transition-colors">
              Login
            </Link>
            <Link href="/signup">
              <Button className="px-6 py-2.5 text-xs">Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6">
        <Glow color="cyan" size="xl" className="top-[-10%] left-[-10%] opacity-10" />
        <Glow color="cyan" size="lg" className="bottom-[10%] right-[-5%] opacity-10" />

        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-valen-primary/5 border border-valen-primary/10 text-valen-primary text-xs font-bold uppercase tracking-widest mb-8"
          >
            <Sparkles size={14} />
            The Future of Mentorship
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-6xl md:text-8xl font-bold tracking-tight text-valen-text mb-8 leading-[1.1]"
          >
            Talk with the <br />
            <span className="text-valen-primary italic">greatest minds</span> in history.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-valen-secondary max-w-3xl mx-auto mb-12 font-light leading-relaxed"
          >
            Connect with AI-powered versions of legendary founders, philosophers, and visionaries. Your personal council of wisdom, available 24/7.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/signup">
              <Button className="text-lg px-10 py-6">
                Start Your Journey <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
            <Link href="#features">
              <Button variant="secondary" className="text-lg px-10 py-6">
                Explore Features
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Feature Section */}
      <section id="features" className="py-32 bg-valen-bg-secondary/50 border-y border-valen-border/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold text-valen-text mb-4">Production-Grade Intelligence</h2>
            <p className="text-valen-secondary text-lg max-w-2xl mx-auto">
              Valen combines state-of-the-art LLMs with deep personality modeling to deliver an immersive experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <GlassCard className="p-10">
              <div className="w-12 h-12 bg-valen-primary/10 rounded-2xl flex items-center justify-center text-valen-primary mb-6">
                <Brain size={24} />
              </div>
              <h3 className="text-xl font-bold text-valen-text mb-3">Personality DNA</h3>
              <p className="text-valen-secondary leading-relaxed">
                Every mentor is crafted with unique worldviews, vocabularies, and emotional behaviors based on historical data.
              </p>
            </GlassCard>

            <GlassCard className="p-10">
              <div className="w-12 h-12 bg-valen-secondary-accent/10 rounded-2xl flex items-center justify-center text-valen-secondary-accent mb-6">
                <Zap size={24} />
              </div>
              <h3 className="text-xl font-bold text-valen-text mb-3">Real-time Evolution</h3>
              <p className="text-valen-secondary leading-relaxed">
                Our Wisdom Score system tracks your progress in Philosophy, Strategy, Art, and Science as you interact.
              </p>
            </GlassCard>

            <GlassCard className="p-10">
              <div className="w-12 h-12 bg-valen-success/10 rounded-2xl flex items-center justify-center text-valen-success mb-6">
                <Shield size={24} />
              </div>
              <h3 className="text-xl font-bold text-valen-text mb-3">Private Sanctuary</h3>
              <p className="text-valen-secondary leading-relaxed">
                Your conversations are yours alone. We prioritize data sovereignty and intellectual growth.
              </p>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Mentor Showcase */}
      <section id="mentors" className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-bold text-valen-text mb-4">Meet Your Council</h2>
              <p className="text-valen-secondary text-lg">
                From the Stoics of Rome to the visionaries of the Renaissance, choose the mind that matches your current challenge.
              </p>
            </div>
            <Link href="/signup">
              <Button variant="ghost" className="group">
                View all mentors <ChevronRight className="ml-1 group-hover:translate-x-1 transition-transform" size={18} />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Marcus Aurelius", role: "Stoic Emperor", desc: "The art of inner peace and leadership." },
              { name: "Leonardo da Vinci", role: "Universal Visionary", desc: "The intersection of art and engineering." },
              { name: "Marie Curie", role: "Pioneer Scientist", desc: "Persistence and the search for truth." },
              { name: "Sun Tzu", role: "Master Strategist", desc: "The science of victory and strategy." }
            ].map((mentor, i) => (
              <GlassCard key={i} className="group hover:border-valen-primary/30">
                <div className="w-16 h-16 bg-valen-bg-secondary rounded-xl mb-6 flex items-center justify-center text-2xl font-serif">
                  {mentor.name.charAt(0)}
                </div>
                <h4 className="text-lg font-bold text-valen-text mb-1">{mentor.name}</h4>
                <p className="text-xs font-bold text-valen-primary uppercase tracking-widest mb-4">{mentor.role}</p>
                <p className="text-sm text-valen-secondary leading-relaxed">{mentor.desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-valen-border/50 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-1 md:col-span-2">
              <div className="text-2xl font-bold tracking-tight text-valen-primary mb-6 flex items-center gap-3">
                <Image src="/logo.png" alt="Valen Logo" width={32} height={32} className="w-8 h-8 object-contain" />
                Valen
              </div>
              <p className="text-valen-secondary max-w-sm mb-8">
                The world&apos;s first AI mentorship platform dedicated to preserving and transmitting the wisdom of history&apos;s greatest minds.
              </p>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-valen-bg-secondary flex items-center justify-center text-valen-secondary hover:text-valen-primary transition-colors cursor-pointer">
                   <Globe size={18} />
                </div>
              </div>
            </div>
            <div>
              <h5 className="font-bold text-valen-text mb-6">Platform</h5>
              <ul className="space-y-4 text-sm text-valen-secondary">
                <li className="hover:text-valen-primary cursor-pointer transition-colors">Mentors</li>
                <li className="hover:text-valen-primary cursor-pointer transition-colors">Wisdom Scores</li>
                <li className="hover:text-valen-primary cursor-pointer transition-colors">Case Studies</li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-valen-text mb-6">Company</h5>
              <ul className="space-y-4 text-sm text-valen-secondary">
                <li className="hover:text-valen-primary cursor-pointer transition-colors">About Us</li>
                <li className="hover:text-valen-primary cursor-pointer transition-colors">Privacy</li>
                <li className="hover:text-valen-primary cursor-pointer transition-colors">Contact</li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-valen-border/30 gap-6">
            <p className="text-xs text-valen-secondary/60 uppercase tracking-[0.2em] font-medium">
              © 2024 Valen AI. All Rights Reserved.
            </p>
            <div className="flex gap-8 text-[10px] uppercase tracking-[0.3em] font-bold text-valen-secondary/40">
               <span>Wisdom</span>
               <span>Integrity</span>
               <span>Evolution</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
