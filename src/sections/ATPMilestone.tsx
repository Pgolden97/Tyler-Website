import { useRef } from "react";
import { chapters } from "../data/careerStages";
import { useFlightFrame } from "../hooks/useFlightFrame";
import { localProgress, rangeAlpha } from "../lib/format";

const beats = ["1,500 Hours", "ATP-CTP", "Knowledge Test", "Checkride"];

export function ATPMilestone() {
  const refs = useRef<HTMLParagraphElement[]>([]);
  const title = useRef<HTMLHeadingElement>(null);

  useFlightFrame((state) => {
    const p = localProgress(state.progress, chapters.atpCert.start, chapters.atpCert.end);
    refs.current.forEach((node, index) => {
      if (!node) return;
      node.style.opacity = String(rangeAlpha(p, 0.05 + index * 0.12, 0.22 + index * 0.12, 0.05));
    });
    if (title.current) title.current.style.opacity = String(rangeAlpha(p, 0.58, 1, 0.08));
  });

  return (
    <div className="copy-block atp-quiet">
      {beats.map((beat, index) => (
        <p
          key={beat}
          className="hero-whisper"
          ref={(node) => {
            if (node) refs.current[index] = node;
          }}
        >
          {beat}
        </p>
      ))}
      <h2 ref={title} className="chapter-title">
        Airline Transport Pilot
      </h2>
    </div>
  );
}
