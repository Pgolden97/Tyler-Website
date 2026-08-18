import { useEffect, useRef } from "react";
import { useViewport } from "../hooks/useViewport";

export function CustomCursor() {
  const { isTouch } = useViewport();
  const root = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (isTouch) return;
    const node = root.current;
    if (!node) return;
    document.body.classList.add("has-custom-cursor");

    const move = (event: MouseEvent) => {
      node.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
    };
    const over = (event: MouseEvent) => {
      const target = (event.target as HTMLElement | null)?.closest("[data-cursor]");
      const mode = target?.getAttribute("data-cursor") ?? "";
      node.classList.toggle("is-cta", mode === "cta");
      node.classList.toggle("is-view", mode === "view" || mode === "resume");
      node.classList.toggle("is-explore", mode === "explore");
      if (label.current) {
        label.current.textContent = mode === "explore" ? "EXPLORE" : mode === "resume" || mode === "view" ? "VIEW" : "";
      }
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      document.body.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, [isTouch]);

  if (isTouch) return null;

  return (
    <div ref={root} className="custom-cursor" aria-hidden="true">
      <span className="cursor-ring" />
      <span className="cursor-dot" />
      <span ref={label} className="cursor-label" />
    </div>
  );
}
