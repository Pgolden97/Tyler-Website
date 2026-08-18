import { useRef } from "react";
import { useFlightFrame } from "../hooks/useFlightFrame";
import { formatAirspeed } from "../lib/format";

export function AirspeedIndicator() {
  const value = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);

  useFlightFrame((state) => {
    if (root.current) root.current.style.opacity = String(state.hudOpacity * 0.75);
    if (value.current) value.current.textContent = formatAirspeed(state.airspeed, state.mach);
  });

  return (
    <div ref={root} className="airspeed-indicator" aria-hidden="true">
      <span className="hud-key">SPD</span>
      <div ref={value} className="tape-value">
        0 KT
      </div>
    </div>
  );
}
