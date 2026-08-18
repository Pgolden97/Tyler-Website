import { useEffect, useRef, useState } from "react";
import { pilotProfile } from "../data/pilotProfile";
import { subscribeFlight } from "../lib/flightState";

type NavigationProps = {
  onOpenResume: () => void;
};

const links = [
  { id: "journey", label: "Journey", progress: 0 },
  { id: "experience", label: "Experience", progress: 0.64 },
  { id: "qualifications", label: "Qualifications", progress: 0.72 },
  { id: "resume", label: "Resume", progress: 0.96 },
  { id: "contact", label: "Contact", progress: 0.985 },
];

function scrollToProgress(progress: number) {
  const track = document.getElementById("journey-track");
  if (!track) return;
  const top = progress * Math.max(1, track.offsetHeight - window.innerHeight);
  window.scrollTo({ top, behavior: "smooth" });
}

export function Navigation({ onOpenResume }: NavigationProps) {
  const [hidden, setHidden] = useState(false);
  const last = useRef(0);

  useEffect(() => {
    return subscribeFlight((state) => {
      const goingDown = state.progress > last.current + 0.0012;
      const goingUp = state.progress < last.current - 0.0012;
      last.current = state.progress;
      if (state.progress < 0.02 || state.progress > 0.96) {
        setHidden(false);
        return;
      }
      if (goingDown) setHidden(true);
      if (goingUp) setHidden(false);
    });
  }, []);

  return (
    <header className={hidden ? "site-nav is-hidden" : "site-nav"}>
      <button type="button" className="nav-brand" onClick={() => scrollToProgress(0)}>
        <span>{pilotProfile.name}</span>
        <small>Pilot</small>
      </button>
      <nav aria-label="Primary">
        {links.map((link) => (
          <button key={link.id} type="button" onClick={() => scrollToProgress(link.progress)}>
            {link.label}
          </button>
        ))}
        <button type="button" className="nav-resume" onClick={onOpenResume}>
          Quick Resume
        </button>
      </nav>
    </header>
  );
}
