import { useRef, type ReactNode } from "react";
import { useFlightFrame } from "../hooks/useFlightFrame";
import { rangeAlpha } from "../lib/format";

type ChapterProps = {
  start: number;
  end: number;
  fade?: number;
  className?: string;
  interactive?: boolean;
  children: ReactNode;
};

export function Chapter({
  start,
  end,
  fade = 0.01,
  className = "",
  interactive = false,
  children,
}: ChapterProps) {
  const ref = useRef<HTMLElement>(null);

  useFlightFrame((state) => {
    const node = ref.current;
    if (!node) return;
    const raw = rangeAlpha(state.progress, start, end, fade);
    const openingHold = className.includes("chapter-hero") && state.progress < 0.07;
    const alpha = openingHold || (start <= 0 && state.progress < end - fade) ? 1 : raw;
    node.style.opacity = String(alpha);
    node.style.visibility = alpha > 0.02 ? "visible" : "hidden";
    node.style.pointerEvents = interactive && alpha > 0.2 ? "auto" : "none";
  });

  return (
    <section
      ref={ref}
      className={`chapter ${className}`.trim()}
      aria-hidden={false}
      style={className.includes("chapter-hero") ? { opacity: 1, visibility: "visible" } : undefined}
    >
      {children}
    </section>
  );
}
