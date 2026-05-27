"use client";

import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { Glow } from "@/components/ui/Glow";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.ok) {
        router.push("/onboarding");
      } else {
        alert("Invalid credentials");
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden bg-valen-bg">
      <Glow color="cyan" size="lg" className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10" />

      <Link href="/" className="absolute top-10 left-10 text-xs font-semibold uppercase tracking-[0.3em] text-valen-secondary hover:text-valen-primary transition-colors">
        Back to Sanctuary
      </Link>

      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-md z-10"
      >
        <GlassCard className="p-10">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-semibold text-valen-text mb-3">Welcome Back</h1>
            <p className="text-valen-secondary text-sm">Continue your journey with the world&apos;s greatest minds.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-valen-secondary px-1">Email Address</label>
              <input
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-valen-bg-secondary border border-valen-border rounded-xl px-5 py-4 text-valen-text focus:outline-none focus:ring-2 focus:ring-valen-primary/20 transition-all placeholder:text-valen-secondary/50"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wider text-valen-secondary px-1">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-valen-bg-secondary border border-valen-border rounded-xl px-5 py-4 text-valen-text focus:outline-none focus:ring-2 focus:ring-valen-primary/20 transition-all placeholder:text-valen-secondary/50"
              />
            </div>

            <Button type="submit" className="w-full py-5" disabled={isLoading}>
              {isLoading ? "Authenticating..." : "Sign In"}
            </Button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-valen-secondary">
              Don&apos;t have an account?{" "}
              <Link href="/signup" className="text-valen-primary font-semibold hover:underline">
                Create one
              </Link>
            </p>
          </div>

          <p className="mt-10 text-center text-[10px] uppercase tracking-[0.2em] text-valen-secondary/50 leading-relaxed">
            By entering, you align with our <br /> terms of growth and soul privacy.
          </p>
        </GlassCard>
      </motion.div>

      <div className="absolute bottom-10 text-[10px] uppercase tracking-[0.4em] text-valen-secondary/30 font-semibold">
        Valen Intelligence System
      </div>
    </main>
  );
}
