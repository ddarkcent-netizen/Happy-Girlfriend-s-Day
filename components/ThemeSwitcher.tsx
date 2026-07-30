"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Palette } from "lucide-react";
import { themes, ThemeKey } from "@/data/content";
import { useTheme } from "@/lib/ThemeProvider";

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 left-5 z-[70] sm:bottom-6 sm:left-6">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            className="glass-strong mb-3 flex flex-col gap-1 rounded-2xl p-2 shadow-glass"
          >
            {(Object.keys(themes) as ThemeKey[]).map((key) => (
              <button
                key={key}
                onClick={() => {
                  setTheme(key);
                }}
                data-cursor-hover
                className={`flex items-center gap-3 rounded-xl px-3 py-2 font-ui text-sm transition-colors ${
                  theme === key
                    ? "bg-white/15 text-cream"
                    : "text-blush-200/70 hover:bg-white/10 hover:text-cream"
                }`}
              >
                <span>{themes[key].emoji}</span>
                {themes[key].label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setOpen((o) => !o)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        data-cursor-hover
        aria-label="Change theme"
        className="glass-strong glow-ring flex h-14 w-14 items-center justify-center rounded-full text-cream"
      >
        <Palette size={20} />
      </motion.button>
    </div>
  );
}
