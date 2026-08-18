import { useRef } from "react";
import { useFlightFrame } from "../hooks/useFlightFrame";
import { formatAltitudeTape } from "../lib/format";

export function AltitudeTape() {
  const value = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);

  useFlightFrame((state) => {
    if (root.current) root.current.style.opacity = String(state.hudOpacity * 0.8);
    if (value.current) value.current.textContent = formatAltitudeTape(state.altitude);
  });

  return (
    <div ref={root} className="altitude-tape" aria-hidden="true">
      <span className="hud-key">ALT</span>
      <div ref={value} className="tape-value">
        0000
      </div>
      <span className="tape-arrow">↑</span>
    </div>
  );
}
