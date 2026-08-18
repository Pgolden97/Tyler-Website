import { useEffect, useState } from "react";
import { DEMO_DATA_DISCLAIMER, pilotProfile } from "../data/pilotProfile";

type LoadingScreenProps = {
  ready: boolean;
};

const statuses = [
  "AIRCRAFT ........ READY",
  "ROUTE ........... READY",
  "LOGBOOK ......... READY",
  "WEATHER ......... READY",
  "NAVIGATION ...... READY",
];

export function LoadingScreen({ ready }: LoadingScreenProps) {
  const [visibleCount, setVisibleCount] = useState(0);
  const [hiding, setHiding] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (visibleCount >= statuses.length) return;
    const timer = window.setTimeout(() => setVisibleCount((count) => count + 1), 90);
    return () => window.clearTimeout(timer);
  }, [visibleCount]);

  useEffect(() => {
    if (!ready || visibleCount < statuses.length) return;
    const hide = window.setTimeout(() => setHiding(true), 180);
    const remove = window.setTimeout(() => setGone(true), 900);
    return () => {
      window.clearTimeout(hide);
      window.clearTimeout(remove);
    };
  }, [ready, visibleCount]);

  if (gone) return null;

  return (
    <div className={hiding ? "loading-screen is-hiding" : "loading-screen"} role="status" aria-live="polite">
      <p className="kicker">Initializing flight</p>
      <h1 className="loading-name">{pilotProfile.name}</h1>
      <ul className="loading-status">
        {statuses.slice(0, visibleCount).map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      {ready && visibleCount >= statuses.length ? (
        <p className="loading-cleared">Cleared for takeoff</p>
      ) : (
        <p className="loading-wait">Preparing route</p>
      )}
      <p className="demo-flag">{DEMO_DATA_DISCLAIMER}</p>
    </div>
  );
}
