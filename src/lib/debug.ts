import { chapterJump, JOURNEY_VH } from "../data/careerStages";

export function isDebugEnabled(): boolean {
  return new URLSearchParams(window.location.search).get("debug") === "true";
}

export function requestedChapter(): string | null {
  return new URLSearchParams(window.location.search).get("chapter");
}

export function chapterScrollTarget(chapter: string, trackHeight: number): number {
  const progress = chapterJump[chapter] ?? Number(chapter);
  if (Number.isNaN(progress)) return 0;
  return Math.max(0, Math.min(trackHeight, progress * (trackHeight - window.innerHeight)));
}

export function journeyHeight(reduced: boolean, mobile: boolean): number {
  if (reduced) return 2800;
  if (mobile) return 9000;
  return JOURNEY_VH;
}
