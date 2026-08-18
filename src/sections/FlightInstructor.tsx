import { useRef } from "react";
import { chapters } from "../data/careerStages";
import { pilotProfile } from "../data/pilotProfile";
import { useFlightFrame } from "../hooks/useFlightFrame";
import { formatNumber, localProgress, rangeAlpha } from "../lib/format";

export function FlightInstructor() {
  const a = useRef<HTMLParagraphElement>(null);
  const b = useRef<HTMLParagraphElement>(null);
  const ratings = useRef<HTMLDivElement>(null);
  const stats = useRef<HTMLDivElement>(null);

  useFlightFrame((state) => {
    const p = localProgress(state.progress, chapters.instructor.start, chapters.instructor.end);
    if (a.current) a.current.style.opacity = String(rangeAlpha(p, 0.02, 0.28, 0.06));
    if (b.current) b.current.style.opacity = String(rangeAlpha(p, 0.22, 0.45, 0.06));
    if (ratings.current) ratings.current.style.opacity = String(rangeAlpha(p, 0.4, 0.72, 0.06));
    if (stats.current) stats.current.style.opacity = String(rangeAlpha(p, 0.62, 1, 0.08));
  });

  return (
    <div className="copy-block">
      <p ref={a} className="hero-whisper">
        The best way to master something...
      </p>
      <p ref={b} className="hero-whisper">
        Teach someone else to do it.
      </p>
      <div ref={ratings} className="rating-stack">
        <h2 className="chapter-title">CFI</h2>
        <p className="chapter-title faint">CFII</p>
        <p className="chapter-title faint">MEI</p>
      </div>
      <div ref={stats} className="stat-grid">
        <div>
          <span className="resume-stat-value">{formatNumber(pilotProfile.flightTime.dualGiven)}</span>
          <span className="resume-stat-label">Dual Given</span>
        </div>
        <div>
          <span className="resume-stat-value">{formatNumber(pilotProfile.instructor.instrumentInstruction)}</span>
          <span className="resume-stat-label">Instrument Instruction</span>
        </div>
        <div>
          <span className="resume-stat-value">{formatNumber(pilotProfile.instructor.multiEngineInstruction)}</span>
          <span className="resume-stat-label">Multi-Engine Instruction</span>
        </div>
        <div>
          <span className="resume-stat-value">{formatNumber(pilotProfile.instructor.studentSoloSignOffs)}</span>
          <span className="resume-stat-label">Student Solo Sign-Offs</span>
        </div>
        <div>
          <span className="resume-stat-value">{formatNumber(pilotProfile.instructor.checkrideRecommendations)}</span>
          <span className="resume-stat-label">Checkride Recommendations</span>
        </div>
      </div>
    </div>
  );
}
