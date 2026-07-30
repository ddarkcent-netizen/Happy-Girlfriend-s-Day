"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type Sparkle = { id: number; x: number; y: number };

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  const idRef = useRef(0);
  const lastSpawn = useRef(0);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { damping: 25, stiffness: 300, mass: 0.4 });
  const springY = useSpring(y, { damping: 25, stiffness: 300, mass: 0.4 });

  useEffect(() => {
    const isFine = window.matchMedia("(pointer: fine)").matches;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!isFine || reduceMotion) return;
    setEnabled(true);
    document.body.classList.add("custom-cursor-active");

    const handleMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);

      const now = Date.now();
      if (now - lastSpawn.current > 60) {
        lastSpawn.current = now;
        const id = idRef.current++;
        setSparkles((prev) => [
          ...prev.slice(-14),
          { id, x: e.clientX, y: e.clientY },
        ]);
        window.setTimeout(() => {
          setSparkles((prev) => prev.filter((s) => s.id !== id));
        }, 650);
      }

      const target = e.target as HTMLElement;
      setHovering(!!target.closest("a, button, [data-cursor-hover]"));
    };

    window.addEventListener("mousemove", handleMove);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.body.classList.remove("custom-cursor-active");
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[90] rounded-full border border-blush-200/70"
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: hovering ? 46 : 26,
          height: hovering ? 46 : 26,
          backgroundColor: hovering
            ? "rgba(255,143,187,0.18)"
            : "rgba(255,143,187,0.08)",
        }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      />
      {sparkles.map((s) => (
        <motion.span
          key={s.id}
          className="pointer-events-none fixed z-[89] text-blush-200"
          style={{ left: s.x, top: s.y, translateX: "-50%", translateY: "-50%" }}
          initial={{ opacity: 0.9, scale: 0.6 }}
          animate={{ opacity: 0, scale: 1, y: -14 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
        >
          ✦
        </motion.span>
      ))}
    </>
  );
}
