"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, Sparkles } from "lucide-react";
import FloatingHearts from "./FloatingHearts";
import { hero } from "@/data/content";

type Particle = { id: number; left: number; top: number; size: number; delay: number };

export default function Hero() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    setParticles(
      Array.from({ length: 26 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 1 + Math.random() * 2,
        delay: Math.random() * 6,
      }))
    );
  }, []);

  const scrollToNext = () => {
    document
      .getElementById("gallery")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-plum-700"
    >
      {/* Animated gradient background */}
      <motion.div
        className="absolute inset-0 bg-romance-glow"
        animate={{ opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-plum-700/40 to-plum-700" />

      {/* Soft particles */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {particles.map((p) => (
          <motion.span
            key={p.id}
            className="absolute rounded-full bg-blush-200"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: p.size,
              height: p.size,
            }}
            animate={{ opacity: [0.1, 0.8, 0.1] }}
            transition={{
              duration: 4 + Math.random() * 3,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Floating hearts */}
      <FloatingHearts count={12} />

      {/* Floating sparkles accents */}
      <motion.div
        className="absolute left-[12%] top-[22%] text-lavender-300/70"
        animate={{ y: [0, -14, 0], rotate: [0, 15, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <Sparkles size={28} />
      </motion.div>
      <motion.div
        className="absolute right-[15%] top-[32%] text-blush-300/70"
        animate={{ y: [0, 16, 0], rotate: [0, -12, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <Sparkles size={20} />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-6 text-center">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-ui text-xs uppercase tracking-[0.35em] text-blush-200/80"
        >
          For the one who has my whole heart
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          className="mt-6 font-display text-5xl font-semibold leading-tight text-gradient drop-shadow-[0_0_40px_rgba(255,143,187,0.25)] sm:text-6xl md:text-7xl"
        >
          {hero.headline} <span aria-hidden>❤️</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7 }}
          className="mt-6 max-w-xl font-body text-base text-blush-100/80 sm:text-lg"
        >
          {hero.subtitle}
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          onClick={scrollToNext}
          data-cursor-hover
          className="glass-strong glow-ring mt-12 rounded-full px-8 py-4 font-ui text-sm uppercase tracking-[0.2em] text-cream transition-colors hover:bg-blush-400/20"
        >
          {hero.ctaLabel}
        </motion.button>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{
            opacity: { duration: 1, delay: 1.6 },
            y: { duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1.6 },
          }}
          className="absolute -bottom-24 text-blush-200/60"
        >
          <ChevronDown size={26} />
        </motion.div>
      </div>
    </section>
  );
}
