"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Gift } from "lucide-react";
import confetti from "canvas-confetti";
import { secretSurprise } from "@/data/content";
import { SectionHeading } from "./Gallery";

type BurstHeart = { id: number; x: number; rotate: number; delay: number };

export default function SecretSurprise() {
  const [opened, setOpened] = useState(false);
  const [hearts, setHearts] = useState<BurstHeart[]>([]);

  const handleOpen = () => {
    setOpened(true);
    setHearts(
      Array.from({ length: 18 }).map((_, i) => ({
        id: i,
        x: (Math.random() - 0.5) * 320,
        rotate: (Math.random() - 0.5) * 180,
        delay: Math.random() * 0.3,
      }))
    );

    const colors = ["#ff8fbb", "#e8bfb8", "#cdb9f0", "#ffd9e7"];
    confetti({
      particleCount: 120,
      spread: 90,
      origin: { y: 0.6 },
      colors,
      scalar: 0.9,
    });
    window.setTimeout(() => {
      confetti({
        particleCount: 60,
        angle: 60,
        spread: 70,
        origin: { x: 0, y: 0.7 },
        colors,
      });
      confetti({
        particleCount: 60,
        angle: 120,
        spread: 70,
        origin: { x: 1, y: 0.7 },
        colors,
      });
    }, 250);
  };

  return (
    <section
      id="secret"
      className="relative mx-auto max-w-3xl px-6 py-28 text-center sm:py-36"
    >
      <SectionHeading eyebrow="One Last Thing" title="A Secret, Just For You" />

      <div className="relative flex min-h-[220px] items-center justify-center">
        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.button
              key="button"
              onClick={handleOpen}
              data-cursor-hover
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="glass-strong glow-ring flex items-center gap-3 rounded-full px-8 py-5 font-ui text-sm uppercase tracking-[0.2em] text-cream"
            >
              <Gift size={20} />
              {secretSurprise.buttonLabel} <span aria-hidden>❤️</span>
            </motion.button>
          ) : (
            <motion.div
              key="message"
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="glass-strong relative rounded-[2rem] p-8 shadow-glass sm:p-10"
            >
              <Heart
                className="mx-auto mb-4 text-blush-300"
                size={36}
                fill="currentColor"
              />
              <p className="font-display text-lg leading-relaxed text-blush-50 sm:text-xl">
                {secretSurprise.message}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-visible">
          {hearts.map((h) => (
            <motion.span
              key={h.id}
              className="absolute text-blush-300"
              initial={{ opacity: 1, x: 0, y: 0, scale: 0.4, rotate: 0 }}
              animate={{
                opacity: 0,
                x: h.x,
                y: -160 - Math.random() * 80,
                scale: 1,
                rotate: h.rotate,
              }}
              transition={{ duration: 1.4, delay: h.delay, ease: "easeOut" }}
            >
              <Heart size={20} fill="currentColor" />
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
