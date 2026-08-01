"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { motion } from "framer-motion";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Login failed");
      }

      setAuth(data.data.user, data.data.token);
      
      // Redirect based on role
      if (data.data.user.role === "OWNER") {
        router.push("/owner/overview");
      } else {
        router.push("/manager/overview");
      }
      
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-background">
      {/* Left: Cinematic Image */}
      <motion.div
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="hidden lg:flex lg:w-1/2 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-transparent z-10" />
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80')",
          }}
        />
        <div className="absolute bottom-12 left-12 z-20">
          <p className="text-cream/60 text-sm tracking-[0.3em] uppercase mb-2">
            Fine Dining Excellence
          </p>
          <h2 className="font-serif text-5xl text-cream font-light italic leading-tight">
            Where every detail<br />matters
          </h2>
        </div>
      </motion.div>

      {/* Right: Login Form */}
      <div className="flex-1 flex items-center justify-center p-8 lg:p-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="w-full max-w-md"
        >
          {/* Brand */}
          <div className="mb-12">
            <h1 className="font-serif text-5xl font-light text-cream leading-none mb-2">
              Velo<em className="text-gold-light italic">ra</em>
            </h1>
            <p className="text-[9px] tracking-[0.3em] text-muted uppercase">
              Management Platform
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-8">
            {error && (
              <div className="bg-danger/10 border border-danger/30 text-danger text-sm p-4 rounded">
                {error}
              </div>
            )}

            <div>
              <label className="block text-[10px] tracking-[0.2em] text-muted uppercase mb-3">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-transparent border-b border-border text-cream text-lg font-light py-3 px-0 focus:outline-none focus:border-gold transition-colors placeholder:text-muted/40"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.2em] text-muted uppercase mb-3">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-transparent border-b border-border text-cream text-lg font-light py-3 px-0 focus:outline-none focus:border-gold transition-colors placeholder:text-muted/40"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gold text-background py-4 text-sm tracking-[0.2em] uppercase font-medium hover:bg-gold-light transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-12"
            >
              {loading ? "Authenticating..." : "Sign In"}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-12 pt-8 border-t border-border/30">
            <p className="text-xs text-muted text-center">
              Default credentials: owner@velora.com / owner123
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
