import { useEffect, useRef, useState } from "react";
import { isDebugEnabled } from "../lib/debug";
import { flightState, subscribeFlight } from "../lib/flightState";
import type { QualityMode } from "../lib/quality";

type DebugPanelProps = {
  quality: QualityMode;
};

export function DebugPanel({ quality }: DebugPanelProps) {
  const [enabled] = useState(() => (typeof window === "undefined" ? false : isDebugEnabled()));
  const fps = useRef<HTMLSpanElement>(null);
  const scroll = useRef<HTMLSpanElement>(null);
  const chapter = useRef<HTMLSpanElement>(null);
  const alt = useRef<HTMLSpanElement>(null);
  const spd = useRef<HTMLSpanElement>(null);
  const cam = useRef<HTMLSpanElement>(null);
  const frames = useRef(0);
  const last = useRef(performance.now());

  useEffect(() => {
    if (!enabled) return;
    let frame = 0;
    const loop = (now: number) => {
      frames.current += 1;
      if (now - last.current >= 500) {
        const value = Math.round((frames.current * 1000) / (now - last.current));
        if (fps.current) fps.current.textContent = String(value);
        frames.current = 0;
        last.current = now;
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    const unsub = subscribeFlight((state) => {
      if (scroll.current) scroll.current.textContent = `${(state.progress * 100).toFixed(1)}%`;
      if (chapter.current) chapter.current.textContent = state.chapter;
      if (alt.current) alt.current.textContent = String(Math.round(state.altitude));
      if (spd.current) spd.current.textContent = `${state.airspeed.toFixed(0)} / M ${state.mach.toFixed(2)}`;
      if (cam.current) {
        cam.current.textContent = `${state.camX.toFixed(1)} / ${state.camY.toFixed(1)} / ${state.camZ.toFixed(1)}`;
      }
    });
    return () => {
      cancelAnimationFrame(frame);
      unsub();
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <aside className="debug-panel">
      <p>
        SCROLL <span ref={scroll}>0%</span>
      </p>
      <p>
        CHAPTER <span ref={chapter}>{flightState.chapter}</span>
      </p>
      <p>
        ALT <span ref={alt}>0</span>
      </p>
      <p>
        SPD <span ref={spd}>0</span>
      </p>
      <p>
        CAM <span ref={cam}>0 / 0 / 0</span>
      </p>
      <p>QUALITY {quality.toUpperCase()}</p>
      <p>
        FPS <span ref={fps}>—</span>
      </p>
    </aside>
  );
}
