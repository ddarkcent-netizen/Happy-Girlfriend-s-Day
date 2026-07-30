"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Pause, Volume2, VolumeX, Music2, X } from "lucide-react";
import { music } from "@/data/content";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.6);
  const [muted, setMuted] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
  }, [volume]);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      if (playing) {
        audio.pause();
        setPlaying(false);
      } else {
        await audio.play();
        setPlaying(true);
        setExpanded(true);
      }
    } catch {
      // Autoplay / play restrictions - ignore silently
    }
  };

  const handleTimeUpdate = () => {
    const audio = audioRef.current;
    if (!audio) return;
    setProgress(audio.currentTime);
    setDuration(audio.duration || 0);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio) return;
    const value = Number(e.target.value);
    audio.currentTime = value;
    setProgress(value);
  };

  const formatTime = (t: number) => {
    if (!isFinite(t)) return "0:00";
    const m = Math.floor(t / 60);
    const s = Math.floor(t % 60)
      .toString()
      .padStart(2, "0");
    return `${m}:${s}`;
  };

  if (dismissed) return null;

  return (
    <div className="fixed bottom-5 right-5 z-[70] sm:bottom-6 sm:right-6">
      <audio
        ref={audioRef}
        src={music.src}
        loop
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleTimeUpdate}
      />

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            className="glass-strong mb-3 w-72 rounded-2xl p-4 shadow-glass"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="font-display text-sm text-cream">
                  {music.title}
                </p>
                <p className="font-ui text-xs text-blush-200/60">
                  {music.artist}
                </p>
              </div>
              <button
                onClick={() => setDismissed(true)}
                aria-label="Hide player"
                data-cursor-hover
                className="rounded-full p-1.5 text-blush-200/60 hover:bg-white/10 hover:text-cream"
              >
                <X size={16} />
              </button>
            </div>

            <input
              type="range"
              min={0}
              max={duration || 0}
              value={progress}
              onChange={handleSeek}
              aria-label="Seek"
              className="mt-3 h-1 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-blush-400"
            />
            <div className="mt-1 flex justify-between font-ui text-[10px] text-blush-200/50">
              <span>{formatTime(progress)}</span>
              <span>{formatTime(duration)}</span>
            </div>

            <div className="mt-3 flex items-center gap-2">
              <button
                onClick={() => setMuted((m) => !m)}
                aria-label={muted ? "Unmute" : "Mute"}
                data-cursor-hover
                className="text-blush-200/70 hover:text-cream"
              >
                {muted || volume === 0 ? (
                  <VolumeX size={16} />
                ) : (
                  <Volume2 size={16} />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={muted ? 0 : volume}
                onChange={(e) => {
                  setVolume(Number(e.target.value));
                  setMuted(false);
                }}
                aria-label="Volume"
                className="h-1 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-blush-400"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-2">
        {expanded && (
          <button
            onClick={() => setExpanded(false)}
            data-cursor-hover
            className="glass-strong hidden h-10 items-center rounded-full px-3 font-ui text-xs text-blush-200/70 hover:text-cream sm:flex"
          >
            Hide
          </button>
        )}
        <motion.button
          onClick={togglePlay}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          data-cursor-hover
          aria-label={playing ? "Pause music" : "Play music"}
          className="glass-strong glow-ring relative flex h-14 w-14 items-center justify-center rounded-full text-cream"
        >
          {playing && (
            <motion.span
              className="absolute inset-0 rounded-full border border-blush-300/50"
              animate={{ scale: [1, 1.35], opacity: [0.6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
            />
          )}
          {playing ? (
            <Pause size={20} fill="currentColor" />
          ) : (
            <Music2 size={20} />
          )}
        </motion.button>
      </div>
    </div>
  );
}
