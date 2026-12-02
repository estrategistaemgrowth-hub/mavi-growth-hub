import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

interface CyclingTypewriterProps {
  phrases: string[];
  /** Ignorado: a frase troca inteira, não digita mais (mantido pra não mexer nas páginas) */
  speed?: number;
  holdMs?: number;
  className?: string;
}

/** Troca a frase inteira com um fade curto. No HTML pré-renderizado sai vazio, igual ao de antes (SEO). */
export function CyclingTypewriter({ phrases, holdMs = 2400, className }: CyclingTypewriterProps) {
  const [idx, setIdx] = useState(-1);

  useEffect(() => {
    if (phrases.length === 0) return;
    setIdx(0);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIdx((i) => (i + 1) % phrases.length), holdMs + 600);
    return () => window.clearInterval(id);
  }, [phrases, holdMs]);

  return (
    <span key={idx} className={cn("animate-panel-in", className)}>
      {phrases[idx] ?? ""}
    </span>
  );
}
