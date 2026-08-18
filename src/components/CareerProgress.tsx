import { useRef } from "react";
import { waypoints } from "../data/careerStages";
import { useFlightFrame } from "../hooks/useFlightFrame";

export function CareerProgress() {
  const items = useRef<HTMLButtonElement[]>([]);
  const root = useRef<HTMLElement>(null);

  useFlightFrame((state) => {
    if (root.current) root.current.style.opacity = String(Math.max(0.15, state.hudOpacity));
    items.current.forEach((node, index) => {
      if (!node) return;
      const active = state.progress >= waypoints[index].progress - 0.01;
      node.classList.toggle("is-active", active);
      const current =
        index === waypoints.length - 1
          ? state.progress >= waypoints[index].progress
          : state.progress >= waypoints[index].progress &&
            state.progress < waypoints[index + 1].progress;
      node.classList.toggle("is-current", current);
    });
  });

  return (
    <nav ref={root} className="career-progress" aria-label="Career waypoints">
      {waypoints.map((waypoint, index) => (
        <button
          key={waypoint.id}
          type="button"
          className="waypoint-dot"
          ref={(node) => {
            if (node) items.current[index] = node;
          }}
          onClick={() => {
            const track = document.getElementById("journey-track");
            if (!track) return;
            const top = waypoint.progress * (track.offsetHeight - window.innerHeight);
            window.scrollTo({ top, behavior: "smooth" });
          }}
        >
          <span>{waypoint.label}</span>
        </button>
      ))}
    </nav>
  );
}
