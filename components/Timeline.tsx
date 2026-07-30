"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  Heart,
  MessageCircle,
  Flower2,
  Camera,
  Cake,
  Globe2,
  LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { timeline } from "@/data/content";
import { SectionHeading } from "./Gallery";

const iconMap: Record<string, LucideIcon> = {
  heart: Heart,
  "message-circle": MessageCircle,
  flower: Flower2,
  camera: Camera,
  cake: Cake,
  globe: Globe2,
};

export default function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.6"],
  });
  const lineHeight = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
  });

  return (
    <section
      id="timeline"
      className="relative mx-auto max-w-4xl px-6 py-28 sm:py-36"
    >
      <SectionHeading
        eyebrow="Our Story So Far"
        title="Our Journey"
        subtitle="A thread connecting every moment that led to us."
      />

      <div ref={containerRef} className="relative">
        {/* Base line */}
        <div className="absolute left-6 top-0 h-full w-[2px] bg-white/10 sm:left-1/2 sm:-translate-x-1/2" />
        {/* Glowing progress line */}
        <motion.div
          style={{ scaleY: lineHeight }}
          className="absolute left-6 top-0 h-full w-[2px] origin-top bg-gradient-to-b from-blush-300 via-lavender-300 to-rosegold-300 shadow-glow sm:left-1/2 sm:-translate-x-1/2"
        />

        <div className="flex flex-col gap-14">
          {timeline.map((event, i) => {
            const Icon = iconMap[event.icon] ?? Heart;
            const isLeft = i % 2 === 0;
            return (
              <div
                key={event.title + i}
                className={`relative flex flex-col pl-16 sm:pl-0 ${
                  isLeft ? "sm:flex-row" : "sm:flex-row-reverse"
                } sm:items-center`}
              >
                {/* Icon marker */}
                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, ease: "backOut" }}
                  className="glass-strong absolute left-0 z-10 flex h-12 w-12 items-center justify-center rounded-full text-blush-200 shadow-glow sm:left-1/2 sm:-translate-x-1/2"
                >
                  <Icon size={20} />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className={`glass w-full rounded-3xl p-6 sm:w-[calc(50%-2.5rem)] ${
                    isLeft ? "sm:mr-auto sm:text-right" : "sm:ml-auto"
                  }`}
                >
                  <span className="font-ui text-xs uppercase tracking-[0.25em] text-blush-300/70">
                    {event.date}
                  </span>
                  <h3 className="mt-2 font-display text-2xl text-cream">
                    {event.title}
                  </h3>
                  <p className="mt-2 font-body text-sm text-blush-100/70">
                    {event.description}
                  </p>
                  {event.image && (
                    <div
                      className={`relative mt-4 aspect-video w-full overflow-hidden rounded-2xl ${
                        isLeft ? "sm:ml-auto" : ""
                      }`}
                    >
                      <Image
                        src={event.image}
                        alt={event.title}
                        fill
                        sizes="(min-width: 640px) 40vw, 90vw"
                        className="object-cover"
                      />
                    </div>
                  )}
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
