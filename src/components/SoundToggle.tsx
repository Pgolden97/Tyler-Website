import { useEffect, useState } from "react";
import { getSoundState, subscribeSound, toggleMuted } from "../lib/audio";

export function SoundToggle() {
  const [muted, setMuted] = useState(() => getSoundState().muted);

  useEffect(() => subscribeSound((state) => setMuted(state.muted)), []);

  return (
    <button
      type="button"
      className="sound-toggle"
      aria-pressed={!muted}
      aria-label={muted ? "Sound is muted" : "Sound is on"}
      onClick={() => setMuted(toggleMuted())}
    >
      {muted ? "SND OFF" : "SND ON"}
    </button>
  );
}
