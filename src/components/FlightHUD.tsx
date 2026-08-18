import { useRef } from "react";
import { waypoints } from "../data/careerStages";
import { pilotProfile } from "../data/pilotProfile";
import { useFlightFrame } from "../hooks/useFlightFrame";
import { formatAirspeed, formatAltitude } from "../lib/format";

export function FlightHUD() {
  const root = useRef<HTMLDivElement>(null);
  const alt = useRef<HTMLSpanElement>(null);
  const spd = useRef<HTMLSpanElement>(null);
  const stage = useRef<HTMLSpanElement>(null);
  const next = useRef<HTMLSpanElement>(null);
  const dist = useRef<HTMLSpanElement>(null);
  const aircraft = useRef<HTMLSpanElement>(null);

  useFlightFrame((state) => {
    if (!root.current) return;
    const hide = state.progress > 0.934 && state.progress < 0.955;
    root.current.style.opacity = String(hide ? 0 : state.hudOpacity);
    if (alt.current) alt.current.textContent = formatAltitude(state.altitude);
    if (spd.current) spd.current.textContent = formatAirspeed(state.airspeed, state.mach);
    if (stage.current) stage.current.textContent = state.stage;
    if (next.current) next.current.textContent = state.nextWaypoint;
    if (dist.current) dist.current.textContent = `DIST ${state.waypointDist}%`;
    if (aircraft.current) {
      aircraft.current.textContent =
        state.progress > 0.86 ? pilotProfile.currentAircraftShort : "PA28";
    }
  });

  return (
    <div ref={root} className="flight-hud" aria-hidden="true">
      <div className="hud-block hud-left">
        <p className="hud-name">{pilotProfile.name}</p>
        <p className="hud-row">
          <span className="hud-key">ALT</span>
          <span ref={alt} className="hud-val">
            0000 FT
          </span>
        </p>
        <p className="hud-row">
          <span className="hud-key">SPD</span>
          <span ref={spd} className="hud-val">
            0 KT
          </span>
        </p>
      </div>
      <div className="hud-block hud-right">
        <p className="hud-row">
          <span className="hud-key">STAGE</span>
          <span ref={stage} className="hud-val">
            RAMP
          </span>
        </p>
        <p className="hud-row">
          <span className="hud-key">NEXT</span>
          <span ref={next} className="hud-val">
            {waypoints[1].label}
          </span>
        </p>
        <p className="hud-row">
          <span className="hud-key">WP</span>
          <span ref={dist} className="hud-val">
            DIST 0%
          </span>
        </p>
        <p className="hud-row">
          <span className="hud-key">ACFT</span>
          <span ref={aircraft} className="hud-val">
            PA28
          </span>
        </p>
      </div>
    </div>
  );
}
