"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Heart } from "lucide-react";
import { loveLetter } from "@/data/content";
import { SectionHeading } from "./Gallery";

export default function LoveLetter() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!inView) return;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
      setDisplayed(loveLetter.body);
      setDone(true);
      return;
    }

    let i = 0;
    const speed = 18; // ms per character
    const interval = setInterval(() => {
      i += 1;
      setDisplayed(loveLetter.body.slice(0, i));
      if (i >= loveLetter.body.length) {
        clearInterval(interval);
        setDone(true);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [inView]);

  return (
    <section
      id="letter"
      className="relative mx-auto max-w-3xl px-6 py-28 sm:py-36"
    >
      <SectionHeading
        eyebrow="Written From The Heart"
        title={loveLetter.title}
      />

      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="glass-strong relative overflow-hidden rounded-[2rem] p-8 shadow-glass sm:p-12"
      >
        <div className="pointer-events-none absolute -right-8 -top-8 text-blush-300/10">
          <Heart size={140} fill="currentColor" />
        </div>
        <div className="pointer-events-none absolute -bottom-10 -left-10 text-lavender-300/10">
          <Heart size={160} fill="currentColor" />
        </div>

        <p className="relative whitespace-pre-line font-display text-lg leading-relaxed text-blush-50 sm:text-xl">
          {displayed}
          {!done && (
            <span className="ml-0.5 inline-block h-5 w-[2px] animate-pulse bg-blush-300 align-middle" />
          )}
        </p>
      </motion.div>
    </section>
  );
}
