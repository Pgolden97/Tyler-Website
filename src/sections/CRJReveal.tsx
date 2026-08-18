import { useRef } from "react";
import { aircraftCatalog, comparisonBeats } from "../data/aircraft";
import { chapters, finaleLines } from "../data/careerStages";
import { pilotProfile } from "../data/pilotProfile";
import { useFlightFrame } from "../hooks/useFlightFrame";
import { localProgress, rangeAlpha } from "../lib/format";

type CRJRevealProps = {
  onOpenResume: () => void;
};

export function CRJReveal({ onOpenResume }: CRJRevealProps) {
  const title = useRef<HTMLDivElement>(null);
  const compare = useRef<HTMLDivElement>(null);
  const story = useRef<HTMLParagraphElement[]>([]);
  const hero = useRef<HTMLDivElement>(null);

  useFlightFrame((state) => {
    const crj = localProgress(state.progress, chapters.crj.start, chapters.crj.end);
    const cmp = localProgress(state.progress, chapters.comparison.start, chapters.comparison.end);
    const fin = localProgress(state.progress, chapters.finale.start, chapters.finale.end);
    if (title.current) title.current.style.opacity = String(rangeAlpha(crj, 0.35, 1, 0.1));
    if (compare.current) compare.current.style.opacity = String(rangeAlpha(cmp, 0.05, 1, 0.08));
    story.current.forEach((node, index) => {
      if (!node) return;
      node.style.opacity = String(rangeAlpha(fin, index * 0.16, index * 0.16 + 0.22, 0.05));
    });
    if (hero.current) hero.current.style.opacity = String(rangeAlpha(state.progress, 0.988, 1, 0.004));
  });

  return (
    <div className="crj-stage">
      <div ref={title} className="crj-title">
        <p className="kicker">{pilotProfile.currentAirline}</p>
        <h2 className="chapter-title">CRJ-700</h2>
        <p className="chapter-sub">American Eagle</p>
        <p className="mono-line">
          {pilotProfile.currentPosition} · Part 121
        </p>
      </div>

      <div ref={compare} className="comparison">
        <div>
          <p className="kicker">{aircraftCatalog.archer.era}</p>
          <h3>{aircraftCatalog.archer.name}</h3>
          <p className="mono-line">{aircraftCatalog.archer.designation}</p>
        </div>
        <div>
          <p className="kicker">{aircraftCatalog.crj700.era}</p>
          <h3>{aircraftCatalog.crj700.name}</h3>
          <p className="mono-line">{aircraftCatalog.crj700.designation}</p>
        </div>
        <ul>
          {comparisonBeats.map((beat) => (
            <li key={beat.from}>
              <span>{beat.from}</span>
              <em>→</em>
              <span>{beat.to}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="finale-lines">
        {finaleLines.map((line, index) => (
          <p
            key={line}
            className="hero-whisper"
            ref={(node) => {
              if (node) story.current[index] = node;
            }}
          >
            {line}
          </p>
        ))}
        <p className="chapter-title smaller">This is only the beginning.</p>
      </div>

      <div ref={hero} className="final-hero">
        <p className="kicker">{pilotProfile.headline}</p>
        <h2 className="hero-name">{pilotProfile.name}</h2>
        <p className="hero-tag">{pilotProfile.tagline}.</p>
        <div className="cta-row">
          <button type="button" className="cta-btn" data-cursor="resume" onClick={onOpenResume}>
            View Resume
          </button>
          <a className="cta-btn ghost" data-cursor="cta" href={pilotProfile.resumeUrl} download>
            Download Resume
          </a>
          <a className="cta-btn ghost" data-cursor="cta" href={pilotProfile.linkedin}>
            LinkedIn
          </a>
          <a className="cta-btn ghost" data-cursor="cta" href={`mailto:${pilotProfile.email}`}>
            Contact
          </a>
        </div>
      </div>
    </div>
  );
}
