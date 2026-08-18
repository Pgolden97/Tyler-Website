import { useRef } from "react";
import { chapters, operationsPhases } from "../data/careerStages";
import { pilotProfile } from "../data/pilotProfile";
import { useFlightFrame } from "../hooks/useFlightFrame";
import { localProgress, rangeAlpha } from "../lib/format";

export function AirlineExperience() {
  const phases = useRef<HTMLLIElement[]>([]);
  const network = useRef<HTMLDivElement>(null);

  useFlightFrame((state) => {
    const ops = localProgress(state.progress, chapters.operations.start, chapters.operations.end);
    const net = localProgress(state.progress, chapters.network.start, chapters.network.end);
    phases.current.forEach((node, index) => {
      if (!node) return;
      node.classList.toggle("is-on", ops > index / operationsPhases.length);
    });
    if (network.current) network.current.style.opacity = String(rangeAlpha(net, 0.05, 1, 0.08));
  });

  return (
    <div className="copy-block">
      <p className="kicker">Part 121</p>
      <ul className="ops-list">
        {operationsPhases.map((phase, index) => (
          <li
            key={phase}
            ref={(node) => {
              if (node) phases.current[index] = node;
            }}
          >
            {phase}
          </li>
        ))}
      </ul>
      <div className="airport-codes">
        {pilotProfile.airlineAirports.map((code) => (
          <span key={code}>{code}</span>
        ))}
      </div>
      <div ref={network} className="network-copy">
        <h2 className="chapter-title smaller">Aviation is a network.</h2>
        <p className="chapter-sub">Every flight depends on the people operating within it.</p>
        <p className="mono-line">Crew. Dispatch. Maintenance. ATC. Ground.</p>
      </div>
    </div>
  );
}
