export type SoundCue =
  | "ramp"
  | "engine"
  | "takeoff"
  | "airflow"
  | "cockpit"
  | "radio";

type SoundState = {
  muted: boolean;
  ready: boolean;
};

const soundState: SoundState = {
  muted: true,
  ready: false,
};

const listeners = new Set<(state: SoundState) => void>();

export function getSoundState(): SoundState {
  return soundState;
}

export function subscribeSound(listener: (state: SoundState) => void): () => void {
  listeners.add(listener);
  listener(soundState);
  return () => {
    listeners.delete(listener);
  };
}

export function toggleMuted(): boolean {
  soundState.muted = !soundState.muted;
  listeners.forEach((listener) => listener(soundState));
  return soundState.muted;
}

export function playCue(_cue: SoundCue): void {
  if (soundState.muted || !soundState.ready) return;
  // Future optional soundscape. No audio assets ship with this prototype.
}
