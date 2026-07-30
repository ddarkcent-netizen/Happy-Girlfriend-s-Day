"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import FloatingHearts from "./FloatingHearts";
import { ending } from "@/data/content";

type Star = { id: number; left: number; top: number; size: number; delay: number };

export default function Ending() {
  const [stars, setStars] = useState<Star[]>([]);

  useEffect(() => {
    setStars(
      Array.from({ length: 40 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 1 + Math.random() * 1.6,
        delay: Math.random() * 5,
      }))
    );
  }, []);

  return (
    <section
      id="ending"
      className="relative flex min-h-[90vh] w-full items-center justify-center overflow-hidden bg-plum-900"
    >
      <div className="absolute inset-0 bg-romance-glow opacity-60" />

      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {stars.map((s) => (
          <motion.span
            key={s.id}
            className="absolute rounded-full bg-white"
            style={{ left: `${s.left}%`, top: `${s.top}%`, width: s.size, height: s.size }}
            animate={{ opacity: [0.1, 1, 0.1] }}
            transition={{
              duration: 3 + Math.random() * 3,
              delay: s.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <FloatingHearts count={10} />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1 }}
        className="relative z-10 flex flex-col items-center px-6 text-center"
      >
        <motion.h2
          animate={{ scale: [1, 1.03, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="font-display text-5xl font-semibold text-gradient drop-shadow-[0_0_50px_rgba(255,143,187,0.35)] sm:text-7xl"
        >
          {ending.headline} <span aria-hidden>❤️</span>
        </motion.h2>
        <p className="mt-6 max-w-md font-body text-blush-100/70 sm:text-lg">
          {ending.subtext}
        </p>
      </motion.div>
    </section>
  );
}
