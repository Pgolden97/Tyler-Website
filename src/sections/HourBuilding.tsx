import { useRef } from "react";
import { chapters } from "../data/careerStages";
import { useFlightFrame } from "../hooks/useFlightFrame";
import { localProgress, rangeAlpha } from "../lib/format";

const lines = [
  "Building hours.",
  "Building pilots.",
  "Building judgment.",
  "Building toward the airlines.",
];

export function HourBuilding() {
  const refs = useRef<HTMLParagraphElement[]>([]);

  useFlightFrame((state) => {
    const p = localProgress(state.progress, chapters.hours.start, chapters.hours.end);
    refs.current.forEach((node, index) => {
      if (!node) return;
      node.style.opacity = String(rangeAlpha(p, index * 0.18, index * 0.18 + 0.28, 0.06));
      node.style.transform = `translateY(${(1 - rangeAlpha(p, index * 0.18, index * 0.18 + 0.28, 0.06)) * 24}px)`;
    });
  });

  return (
    <div className="copy-block depth-copy">
      {lines.map((line, index) => (
        <p
          key={line}
          className={index === lines.length - 1 ? "hero-whisper" : "depth-line"}
          ref={(node) => {
            if (node) refs.current[index] = node;
          }}
        >
          {line}
        </p>
      ))}
    </div>
  );
}
