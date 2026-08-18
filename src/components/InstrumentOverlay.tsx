import { useRef } from "react";
import { useFlightFrame } from "../hooks/useFlightFrame";
import { chapters } from "../data/careerStages";
import { localProgress } from "../lib/format";

export function InstrumentOverlay() {
  const root = useRef<HTMLDivElement>(null);
  const horizon = useRef<HTMLDivElement>(null);
  const loc = useRef<HTMLDivElement>(null);
  const gs = useRef<HTMLDivElement>(null);

  useFlightFrame((state) => {
    if (!root.current) return;
    const local = localProgress(state.progress, chapters.instrument.start, chapters.instrument.end);
    const show = state.imc * (local > 0.12 && local < 0.92 ? 1 : 0);
    root.current.style.opacity = String(show);
    if (horizon.current) horizon.current.style.transform = `rotate(${Math.sin(state.progress * 40) * 8}deg) translateY(${Math.cos(state.progress * 30) * 8}px)`;
    if (loc.current) loc.current.style.transform = `translateX(${Math.sin(state.progress * 55) * 24}px)`;
    if (gs.current) gs.current.style.transform = `translateY(${Math.cos(state.progress * 48) * 18}px)`;
  });

  return (
    <div ref={root} className="instrument-overlay" aria-hidden="true">
      <div className="adi">
        <div ref={horizon} className="adi-horizon" />
        <div className="adi-wings" />
      </div>
      <div className="loc-gs">
        <div className="loc-track">
          <span ref={loc} className="needle" />
        </div>
        <div className="gs-track">
          <span ref={gs} className="needle" />
        </div>
      </div>
      <p className="imc-tag">IMC</p>
    </div>
  );
}
