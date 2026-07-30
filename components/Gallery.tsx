"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Lightbox from "./Lightbox";
import { gallery } from "@/data/content";

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section
      id="gallery"
      className="relative mx-auto max-w-6xl px-6 py-28 sm:py-36"
    >
      <SectionHeading
        eyebrow="Frozen Moments"
        title="Photo Gallery"
        subtitle="Every picture, a moment I never want to forget."
      />

      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
        {gallery.map((photo, i) => (
          <motion.button
            key={photo.src + i}
            data-cursor-hover
            onClick={() => setActiveIndex(i)}
            className="glass group relative mb-5 block w-full overflow-hidden rounded-3xl break-inside-avoid focus-visible:outline focus-visible:outline-2 focus-visible:outline-blush-300"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
            aria-label={`Open ${photo.caption ?? photo.alt}`}
          >
            <div className="pointer-events-none absolute inset-0 z-10 rounded-3xl opacity-0 shadow-glow transition-opacity duration-500 group-hover:opacity-100" />
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-plum-700/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </div>
            {photo.caption && (
              <span className="pointer-events-none absolute bottom-4 left-4 right-4 translate-y-2 font-display text-sm text-cream opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                {photo.caption}
              </span>
            )}
          </motion.button>
        ))}
      </div>

      <Lightbox
        items={gallery}
        index={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={setActiveIndex}
      />
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7 }}
      className="mb-14 text-center"
    >
      <span className="font-ui text-xs uppercase tracking-[0.35em] text-blush-300/70">
        {eyebrow}
      </span>
      <h2 className="section-heading mt-3 font-display text-4xl font-semibold text-gradient sm:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-4 max-w-lg font-body text-blush-100/70">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
