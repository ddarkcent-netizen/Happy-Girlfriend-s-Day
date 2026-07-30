"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

type FloatItem = {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  drift: number;
};

/**
 * Ambient, low-cost floating hearts. Capped count, CSS-driven transforms,
 * and reduced-motion aware so it never taxes performance.
 */
export default function FloatingHearts({
  count = 10,
  className = "",
}: {
  count?: number;
  className?: string;
}) {
  const [items, setItems] = useState<FloatItem[]>([]);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
    const generated: FloatItem[] = Array.from({ length: count }).map(
      (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 12 + Math.random() * 22,
        duration: 10 + Math.random() * 10,
        delay: Math.random() * 10,
        opacity: 0.15 + Math.random() * 0.35,
        drift: Math.random() > 0.5 ? 1 : -1,
      })
    );
    setItems(generated);
  }, [count]);

  if (reduced) return null;

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {items.map((item) => (
        <motion.div
          key={item.id}
          className="absolute bottom-[-10%] text-blush-300"
          style={{ left: `${item.left}%`, opacity: item.opacity }}
          initial={{ y: 0, x: 0, rotate: 0 }}
          animate={{
            y: ["0%", "-130%"],
            x: [0, item.drift * 30, 0],
            rotate: [0, item.drift * 20, 0],
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <Heart width={item.size} height={item.size} fill="currentColor" />
        </motion.div>
      ))}
    </div>
  );
}
