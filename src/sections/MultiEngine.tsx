import { useRef } from "react";
import { SectionLabel } from "../components/SectionLabel";
import { chapters } from "../data/careerStages";
import { pilotProfile } from "../data/pilotProfile";
import { useFlightFrame } from "../hooks/useFlightFrame";
import { formatNumber, localProgress, rangeAlpha } from "../lib/format";

const beats = ["More engines.", "More systems.", "More responsibility."];

export function MultiEngine() {
  const lines = useRef<HTMLParagraphElement[]>([]);
  const reveal = useRef<HTMLDivElement>(null);
  const multi = pilotProfile.milestones.multiEngine;

  useFlightFrame((state) => {
    const p = localProgress(state.progress, chapters.multi.start, chapters.multi.end);
    lines.current.forEach((node, index) => {
      if (!node) return;
      node.style.opacity = String(rangeAlpha(p, 0.05 + index * 0.18, 0.28 + index * 0.18, 0.05));
    });
    if (reveal.current) reveal.current.style.opacity = String(rangeAlpha(p, 0.55, 1, 0.08));
  });

  return (
    <div className="copy-block">
      {beats.map((beat, index) => (
        <p
          key={beat}
          className="hero-whisper"
          ref={(node) => {
            if (node) lines.current[index] = node;
          }}
        >
          {beat}
        </p>
      ))}
      <div ref={reveal}>
        <SectionLabel title="Multi-Engine" />
        <div className="milestone-card">
          <p className="mono-line">{multi.rating}</p>
          <p>{multi.aircraft}</p>
          <p className="big-stat">{formatNumber(multi.time)} HRS</p>
          <p className="resume-stat-label">Multi Time</p>
        </div>
      </div>
    </div>
  );
}
