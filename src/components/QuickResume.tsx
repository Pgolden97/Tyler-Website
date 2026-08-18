import { useEffect, useRef } from "react";
import { DEMO_DATA_DISCLAIMER, pilotProfile } from "../data/pilotProfile";
import { formatNumber } from "../lib/format";

type QuickResumeProps = {
  open: boolean;
  onClose: () => void;
};

const flightRows: { key: keyof typeof pilotProfile.flightTime; label: string }[] = [
  { key: "total", label: "Total Time" },
  { key: "pic", label: "PIC" },
  { key: "sic", label: "SIC" },
  { key: "multiEngine", label: "Multi" },
  { key: "turbine", label: "Turbine" },
  { key: "jet", label: "Jet" },
  { key: "instrument", label: "Instrument" },
  { key: "night", label: "Night" },
  { key: "crossCountry", label: "Cross Country" },
  { key: "part121", label: "Part 121" },
];

export function QuickResume({ open, onClose }: QuickResumeProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lastFocus.current?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="quick-resume" role="dialog" aria-modal="true" aria-labelledby="quick-resume-title">
      <div className="quick-resume-panel">
        <div className="quick-resume-top">
          <p className="kicker">Quick Resume</p>
          <button ref={closeRef} type="button" className="text-btn" onClick={onClose}>
            Close
          </button>
        </div>
        <h2 id="quick-resume-title">{pilotProfile.name}</h2>
        <p className="chapter-sub">{pilotProfile.headline}</p>
        <p className="mono-line">
          Current · {pilotProfile.currentAirline} · {pilotProfile.currentPosition} · {pilotProfile.currentAircraft}
        </p>

        <h3>Flight Experience</h3>
        <dl className="resume-dl">
          {flightRows.map((row) => (
            <div key={row.key}>
              <dt>{row.label}</dt>
              <dd>{formatNumber(pilotProfile.flightTime[row.key])}</dd>
            </div>
          ))}
        </dl>

        <h3>Type Ratings</h3>
        <p>{pilotProfile.typeRatings.join(" · ")}</p>

        <h3>Certificates</h3>
        <p>{pilotProfile.certificatesShort.join(" · ")}</p>

        <h3>Medical</h3>
        <p>{pilotProfile.medicalShort}</p>

        <h3>Contact</h3>
        <p>
          <a href={`mailto:${pilotProfile.email}`}>{pilotProfile.email}</a>
          <br />
          <a href={`tel:${pilotProfile.phone}`}>{pilotProfile.phone}</a>
          <br />
          <a href={pilotProfile.linkedin}>LinkedIn</a>
        </p>

        <a className="cta-btn" href={pilotProfile.resumeUrl} download>
          Download PDF Resume
        </a>
        <p className="demo-flag">{DEMO_DATA_DISCLAIMER}</p>
      </div>
    </div>
  );
}
