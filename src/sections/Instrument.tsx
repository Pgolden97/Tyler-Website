import { useRef } from "react";
import { SectionLabel } from "../components/SectionLabel";
import { chapters } from "../data/careerStages";
import { pilotProfile } from "../data/pilotProfile";
import { useFlightFrame } from "../hooks/useFlightFrame";
import { formatNumber, localProgress, rangeAlpha } from "../lib/format";

export function Instrument() {
  const line1 = useRef<HTMLParagraphElement>(null);
  const line2 = useRef<HTMLParagraphElement>(null);
  const reveal = useRef<HTMLDivElement>(null);
  const data = pilotProfile.milestones.instrument;

  useFlightFrame((state) => {
    const p = localProgress(state.progress, chapters.instrument.start, chapters.instrument.end);
    if (line1.current) line1.current.style.opacity = String(rangeAlpha(p, 0.18, 0.48, 0.08));
    if (line2.current) line2.current.style.opacity = String(rangeAlpha(p, 0.42, 0.68, 0.08));
    if (reveal.current) reveal.current.style.opacity = String(rangeAlpha(p, 0.62, 1, 0.08));
  });

  return (
    <div className="copy-block instrument-copy">
      <p ref={line1} className="hero-whisper">
        When the horizon disappears...
      </p>
      <p ref={line2} className="hero-whisper">
        Trust the instruments.
      </p>
      <div ref={reveal}>
        <SectionLabel title="Instrument Rated" />
        <div className="stat-row">
          <div>
            <span className="resume-stat-value">{formatNumber(data.time)}</span>
            <span className="resume-stat-label">Instrument Time</span>
          </div>
          <div>
            <span className="resume-stat-value">{formatNumber(data.approaches)}</span>
            <span className="resume-stat-label">Approaches</span>
          </div>
          <div>
            <span className="resume-stat-value">IFR</span>
            <span className="resume-stat-label">{data.ifrCrossCountry}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
