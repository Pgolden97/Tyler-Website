import { useEffect, useState } from "react";
import { flightState, subscribeFlight } from "../lib/flightState";

export function useScrollProgress(): number {
  const [progress, setProgress] = useState(flightState.progress);

  useEffect(() => {
    let frame = 0;
    let last = -1;
    const unsubscribe = subscribeFlight((state) => {
      const rounded = Math.round(state.progress * 400) / 400;
      if (rounded === last) return;
      last = rounded;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setProgress(state.progress));
    });
    return () => {
      cancelAnimationFrame(frame);
      unsubscribe();
    };
  }, []);

  return progress;
}
