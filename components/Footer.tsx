import { Heart } from "lucide-react";
import { footer } from "@/data/content";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-plum-900 py-10 text-center">
      <p className="flex items-center justify-center gap-2 font-ui text-xs uppercase tracking-[0.2em] text-blush-200/50">
        {footer.text}
        <Heart size={12} className="text-blush-300" fill="currentColor" />
      </p>
    </footer>
  );
}
