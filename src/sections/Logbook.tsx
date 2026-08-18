import { useMemo, useRef } from "react";
import { chapters } from "../data/careerStages";
import { featuredLogbookEntry, logbookEntries } from "../data/logbookMock";
import { pilotProfile } from "../data/pilotProfile";
import { useFlightFrame } from "../hooks/useFlightFrame";
import { formatNumber, localProgress } from "../lib/format";

function countForProgress(local: number): number {
  if (local < 0.12) return 1;
  if (local < 0.22) return 2;
  if (local < 0.34) return 5;
  if (local < 0.48) return 20;
  if (local < 0.7) return 72;
  return logbookEntries.length;
}

export function Logbook() {
  const list = useRef<HTMLDivElement>(null);
  const freeze = useRef<HTMLDivElement>(null);
  const milestone = useRef<HTMLDivElement>(null);
  const entries = useMemo(() => logbookEntries, []);

  useFlightFrame((state) => {
    const p = localProgress(state.progress, chapters.logbook.start, chapters.logbook.end);
    const count = countForProgress(p);
    if (list.current) {
      list.current.style.opacity = p < 0.82 ? "1" : String(Math.max(0, 1 - (p - 0.82) * 8));
      list.current.style.transform = p > 0.78 ? `scale(${1 - (p - 0.78) * 1.6})` : "scale(1)";
      const rows = list.current.querySelectorAll<HTMLElement>("[data-entry]");
      rows.forEach((row, index) => {
        row.style.opacity = index < count ? "1" : "0";
      });
    }
    if (freeze.current) freeze.current.style.opacity = p > 0.72 && p < 0.88 ? "1" : "0";
    if (milestone.current) milestone.current.style.opacity = p > 0.84 ? String(Math.min(1, (p - 0.84) * 8)) : "0";
  });

  return (
    <div className="logbook-stage">
      <div ref={list} className="logbook-list">
        {entries.map((entry, index) => (
          <article
            key={`${entry.date}-${index}`}
            data-entry
            className={index === 0 ? "logbook-card is-featured" : "logbook-card"}
          >
            <span>{index === 0 ? featuredLogbookEntry.date : entry.date}</span>
            <span>{entry.aircraft}</span>
            <span>
              {entry.from} → {entry.to}
            </span>
            <span>{entry.total.toFixed(1)}</span>
          </article>
        ))}
      </div>
      <p ref={freeze} className="logbook-freeze">
        Hours become a career.
      </p>
      <div ref={milestone} className="atp-minimums">
        <p className="kicker">ATP Minimums Reached</p>
        <p className="giant-number">{formatNumber(pilotProfile.flightTime.atpMinimums)}</p>
        <p className="chapter-sub">Flight Hours</p>
      </div>
    </div>
  );
}
