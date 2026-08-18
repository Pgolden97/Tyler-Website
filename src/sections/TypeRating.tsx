import { useRef } from "react";
import { chapters, crjSystems } from "../data/careerStages";
import { pilotProfile } from "../data/pilotProfile";
import { useFlightFrame } from "../hooks/useFlightFrame";
import { localProgress, rangeAlpha } from "../lib/format";

const lines = ["Know the aircraft.", "Know the procedure.", "Know your crew."];

export function TypeRating() {
  const systems = useRef<HTMLLIElement[]>([]);
  const copy = useRef<HTMLParagraphElement[]>([]);
  const reveal = useRef<HTMLDivElement>(null);

  useFlightFrame((state) => {
    const sys = localProgress(state.progress, chapters.systems.start, chapters.systems.end);
    const type = localProgress(state.progress, chapters.typeRating.start, chapters.typeRating.end);
    systems.current.forEach((node, index) => {
      if (!node) return;
      node.classList.toggle("is-on", sys > index / crjSystems.length);
    });
    copy.current.forEach((node, index) => {
      if (!node) return;
      node.style.opacity = String(rangeAlpha(sys, 0.45 + index * 0.12, 0.7 + index * 0.12, 0.05));
    });
    if (reveal.current) reveal.current.style.opacity = String(rangeAlpha(type, 0.15, 1, 0.08));
  });

  return (
    <div className="copy-block">
      <ul className="systems-grid">
        {crjSystems.map((system, index) => (
          <li
            key={system}
            ref={(node) => {
              if (node) systems.current[index] = node;
            }}
          >
            <span />
            {system}
          </li>
        ))}
      </ul>
      {lines.map((line, index) => (
        <p
          key={line}
          className="hero-whisper"
          ref={(node) => {
            if (node) copy.current[index] = node;
          }}
        >
          {line}
        </p>
      ))}
      <div ref={reveal} className="type-reveal">
        <p className="kicker">Type</p>
        <h2 className="chapter-title">{pilotProfile.typeRatings[0]}</h2>
        <p className="chapter-sub">{pilotProfile.currentAircraft}</p>
        <p className="mono-line">Type Rating · Complete</p>
      </div>
    </div>
  );
}
