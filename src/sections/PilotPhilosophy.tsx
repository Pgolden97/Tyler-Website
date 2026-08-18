import { useRef } from "react";
import { chapters, philosophyWords } from "../data/careerStages";
import { useFlightFrame } from "../hooks/useFlightFrame";
import { localProgress, rangeAlpha } from "../lib/format";

export function PilotPhilosophy() {
  const title = useRef<HTMLHeadingElement>(null);
  const words = useRef<HTMLParagraphElement[]>([]);
  const close = useRef<HTMLParagraphElement>(null);

  useFlightFrame((state) => {
    const p = localProgress(state.progress, chapters.philosophy.start, chapters.philosophy.end);
    if (title.current) title.current.style.opacity = String(rangeAlpha(p, 0, 0.35, 0.06));
    words.current.forEach((node, index) => {
      if (!node) return;
      node.style.opacity = String(rangeAlpha(p, 0.28 + index * 0.1, 0.46 + index * 0.1, 0.04));
    });
    if (close.current) close.current.style.opacity = String(rangeAlpha(p, 0.78, 1, 0.06));
  });

  return (
    <div className="copy-block philosophy">
      <h2 ref={title} className="chapter-title smaller">
        Being a pilot is more than flying the airplane.
      </h2>
      {philosophyWords.map((word, index) => (
        <p
          key={word}
          className="hero-whisper"
          ref={(node) => {
            if (node) words.current[index] = node;
          }}
        >
          {word}
        </p>
      ))}
      <p ref={close} className="chapter-title smaller">
        Do it safely. Every time.
      </p>
    </div>
  );
}
