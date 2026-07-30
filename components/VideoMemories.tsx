"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X } from "lucide-react";
import { videos } from "@/data/content";
import { SectionHeading } from "./Gallery";

export default function VideoMemories() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (videos.length === 0) return null;

  return (
    <section id="videos" className="relative mx-auto max-w-6xl px-6 py-28 sm:py-36">
      <SectionHeading
        eyebrow="In Motion"
        title="Video Memories"
        subtitle="Some moments deserve more than a photo."
      />

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        {videos.map((video, i) => (
          <VideoCard
            key={video.src}
            video={video}
            onOpen={() => setOpenIndex(i)}
          />
        ))}
      </div>

      <AnimatePresence>
        {openIndex !== null && (
          <motion.div
            className="fixed inset-0 z-[95] flex items-center justify-center bg-plum-700/95 p-6 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              onClick={() => setOpenIndex(null)}
              aria-label="Close video"
              data-cursor-hover
              className="absolute right-5 top-5 rounded-full p-3 text-cream/80 hover:bg-white/10"
            >
              <X size={26} />
            </button>
            <motion.video
              key={videos[openIndex].src}
              src={videos[openIndex].src}
              controls
              autoPlay
              className="glow-ring max-h-[80vh] w-full max-w-4xl rounded-2xl bg-black"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function VideoCard({
  video,
  onOpen,
}: {
  video: { src: string; poster?: string; title: string; description?: string };
  onOpen: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hovering, setHovering] = useState(false);

  return (
    <motion.div
      className="glass group relative cursor-pointer overflow-hidden rounded-3xl"
      data-cursor-hover
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6 }}
      onMouseEnter={() => {
        setHovering(true);
        videoRef.current?.play().catch(() => {});
      }}
      onMouseLeave={() => {
        setHovering(false);
        videoRef.current?.pause();
        if (videoRef.current) videoRef.current.currentTime = 0;
      }}
      onClick={onOpen}
    >
      <div className="relative aspect-video w-full overflow-hidden">
        <video
          ref={videoRef}
          src={video.src}
          poster={video.poster}
          muted
          loop
          playsInline
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-plum-700/30 transition-opacity duration-300 group-hover:bg-plum-700/10">
          <motion.div
            animate={{ scale: hovering ? 1.1 : 1 }}
            className="glass-strong flex h-16 w-16 items-center justify-center rounded-full"
          >
            <Play className="ml-1 text-cream" size={26} fill="currentColor" />
          </motion.div>
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-display text-xl text-cream">{video.title}</h3>
        {video.description && (
          <p className="mt-1 font-body text-sm text-blush-100/70">
            {video.description}
          </p>
        )}
      </div>
    </motion.div>
  );
}
