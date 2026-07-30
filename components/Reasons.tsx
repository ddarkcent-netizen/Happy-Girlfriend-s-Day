"use client";

import { motion } from "framer-motion";
import {
  Smile,
  Laugh,
  HeartHandshake,
  Heart,
  Sparkles,
  Coffee,
  Star,
  MessageCircleHeart,
  LucideIcon,
} from "lucide-react";
import { reasons } from "@/data/content";
import { SectionHeading } from "./Gallery";

const iconMap: Record<string, LucideIcon> = {
  smile: Smile,
  laugh: Laugh,
  "heart-handshake": HeartHandshake,
  heart: Heart,
  sparkles: Sparkles,
  coffee: Coffee,
  star: Star,
  "message-heart": MessageCircleHeart,
};

export default function Reasons() {
  return (
    <section
      id="reasons"
      className="relative mx-auto max-w-5xl px-6 py-28 sm:py-36"
    >
      <SectionHeading
        eyebrow="A Short, Incomplete List"
        title="Reasons I Love You"
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {reasons.map((reason, i) => {
          const Icon = iconMap[reason.icon] ?? Heart;
          return (
            <motion.div
              key={reason.text}
              initial={{ opacity: 0, y: 24, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              whileHover={{ y: -6, scale: 1.02 }}
              data-cursor-hover
              className="glass group flex flex-col items-center gap-4 rounded-3xl p-6 text-center transition-shadow duration-300 hover:shadow-glow"
            >
              <span className="glass-strong flex h-14 w-14 items-center justify-center rounded-full text-blush-200 transition-transform duration-300 group-hover:scale-110 group-hover:text-blush-100">
                <Icon size={24} />
              </span>
              <p className="font-body text-sm text-blush-50/90">
                {reason.text}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
