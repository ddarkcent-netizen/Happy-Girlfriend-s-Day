"use client";

import { useEffect, useCallback } from "react";
import { motion, AnimatePresence, PanInfo } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

type Item = { src: string; alt: string; caption?: string };

export default function Lightbox({
  items,
  index,
  onClose,
  onNavigate,
}: {
  items: Item[];
  index: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}) {
  const isOpen = index !== null;
  const current = isOpen ? items[index] : null;

  const goNext = useCallback(() => {
    if (index === null) return;
    onNavigate((index + 1) % items.length);
  }, [index, items.length, onNavigate]);

  const goPrev = useCallback(() => {
    if (index === null) return;
    onNavigate((index - 1 + items.length) % items.length);
  }, [index, items.length, onNavigate]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose, goNext, goPrev]);

  const handleDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -80) goNext();
    else if (info.offset.x > 80) goPrev();
  };

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-plum-700/95 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
        >
          <button
            onClick={onClose}
            aria-label="Close"
            data-cursor-hover
            className="absolute right-5 top-5 z-10 rounded-full p-3 text-cream/80 transition-colors hover:bg-white/10 hover:text-cream"
          >
            <X size={26} />
          </button>

          <button
            onClick={goPrev}
            aria-label="Previous photo"
            data-cursor-hover
            className="absolute left-3 z-10 rounded-full p-3 text-cream/70 transition-colors hover:bg-white/10 hover:text-cream sm:left-6"
          >
            <ChevronLeft size={32} />
          </button>
          <button
            onClick={goNext}
            aria-label="Next photo"
            data-cursor-hover
            className="absolute right-3 z-10 rounded-full p-3 text-cream/70 transition-colors hover:bg-white/10 hover:text-cream sm:right-6"
          >
            <ChevronRight size={32} />
          </button>

          <motion.div
            key={current.src}
            className="relative mx-6 flex max-h-[80vh] max-w-3xl flex-col items-center"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.6}
            onDragEnd={handleDragEnd}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <div className="glow-ring relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
              <Image
                src={current.src}
                alt={current.alt}
                fill
                sizes="90vw"
                className="object-cover"
                draggable={false}
              />
            </div>
            {current.caption && (
              <p className="mt-4 font-display text-lg text-blush-100">
                {current.caption}
              </p>
            )}
            <p className="mt-1 font-ui text-xs uppercase tracking-widest text-blush-200/50">
              {index !== null ? index + 1 : 0} / {items.length}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
