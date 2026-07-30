"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";

const messages = [
  "Gathering our memories...",
  "Sprinkling in a little magic...",
  "Wrapping this up with love...",
];

export default function LoadingScreen({
  visible,
  message,
}: {
  visible: boolean;
  message: string;
}) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-plum-700"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.9, ease: "easeInOut" } }}
        >
          <div className="relative flex items-center justify-center">
            <motion.div
              className="absolute h-32 w-32 rounded-full bg-blush-400/30 blur-2xl"
              animate={{ scale: [1, 1.4, 1], opacity: [0.4, 0.8, 0.4] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.div
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
              >
                <Heart
                  className="h-16 w-16 text-blush-400 drop-shadow-[0_0_25px_rgba(255,143,187,0.7)]"
                  fill="currentColor"
                />
              </motion.div>
            </motion.div>
          </div>
          <motion.p
            key={message}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 font-ui text-sm tracking-[0.2em] uppercase text-blush-200/80"
          >
            {message}
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export { messages as loadingMessages };
