import { useRef } from "react";
import { chapters } from "../data/careerStages";
import { pilotProfile } from "../data/pilotProfile";
import { useFlightFrame } from "../hooks/useFlightFrame";
import { localProgress, rangeAlpha } from "../lib/format";

export function Hero() {
  const line1 = useRef<HTMLParagraphElement>(null);
  const line2 = useRef<HTMLParagraphElement>(null);
  const name = useRef<HTMLDivElement>(null);
  const atp = useRef<HTMLDivElement>(null);
  const scroll = useRef<HTMLDivElement>(null);

  useFlightFrame((state) => {
    const p = localProgress(state.progress, chapters.opening.start, chapters.atp.end);
    if (line1.current) line1.current.style.opacity = String(p < 0.16 ? 1 : Math.max(0, 1 - (p - 0.16) / 0.08));
    if (line2.current) line2.current.style.opacity = String(rangeAlpha(p, 0.2, 0.4, 0.05));
    if (name.current) name.current.style.opacity = String(rangeAlpha(p, 0.48, 0.78, 0.06));
    if (atp.current) atp.current.style.opacity = String(rangeAlpha(state.progress, 0.055, 0.082, 0.008));
    if (scroll.current) scroll.current.style.opacity = String(rangeAlpha(p, 0.7, 0.98, 0.08));
  });

  return (
    <div className="hero-stack">
      <p ref={line1} className="hero-whisper is-on">
        A career at FL350 doesn’t start at FL350.
      </p>
      <p ref={line2} className="hero-whisper">
        It starts on the ground.
      </p>
      <div ref={name} className="hero-identity">
        <p className="kicker">{pilotProfile.headline}</p>
        <h1 className="hero-name">{pilotProfile.name}</h1>
        <p className="hero-tag">{pilotProfile.tagline}</p>
      </div>
      <div ref={atp} className="atp-card">
        <p className="kicker">Chapter 01</p>
        <h2 className="chapter-title">ATP Flight School</h2>
        <p className="chapter-sub">Where it started</p>
        <dl className="meta-dl">
          <div>
            <dt>Aircraft</dt>
            <dd>Piper PA-28 Archer</dd>
          </div>
          <div>
            <dt>Stage</dt>
            <dd>Student Pilot</dd>
          </div>
        </dl>
      </div>
      <div ref={scroll} className="scroll-cue">
        <span className="hud-key">ALT</span>
        <strong>0000</strong>
        <span className="tape-arrow">↑</span>
        <small>Scroll to begin</small>
      </div>
    </div>
  );
}
