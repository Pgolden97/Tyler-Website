export function clamp(value: number, min = 0, max = 1): number {
  return Math.min(max, Math.max(min, value));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function inverseLerp(a: number, b: number, value: number): number {
  if (b === a) return 0;
  return clamp((value - a) / (b - a));
}

export function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = inverseLerp(edge0, edge1, x);
  return t * t * (3 - 2 * t);
}

export function rangeAlpha(
  progress: number,
  start: number,
  end: number,
  fade = 0.012,
): number {
  if (progress < start || progress > end) return 0;
  const fadeIn = start <= 0 ? 1 : inverseLerp(start, Math.min(end, start + fade), progress);
  const fadeOut = 1 - inverseLerp(Math.max(start, end - fade), end, progress);
  return Math.min(fadeIn, fadeOut);
}

export function localProgress(progress: number, start: number, end: number): number {
  return inverseLerp(start, end, progress);
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-US").format(value);
}

export function formatHours(value: number): string {
  return `${formatNumber(value)}`;
}

export function formatAltitude(feet: number): string {
  if (feet >= 17950) {
    const fl = Math.round(feet / 100);
    return `FL${String(fl).padStart(3, "0")}`;
  }
  return `${Math.round(feet).toLocaleString("en-US")} FT`;
}

export function formatAltitudeTape(feet: number): string {
  if (feet >= 17950) {
    return `FL${Math.round(feet / 100)}`;
  }
  return Math.round(feet).toString().padStart(4, "0");
}

export function formatAirspeed(knots: number, mach: number): string {
  if (mach >= 0.5) {
    return `M .${Math.round(mach * 100)}`;
  }
  return `${Math.round(knots)} KT`;
}

export function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const n = parseInt(clean, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function lerpHex(a: string, b: string, t: number): [number, number, number] {
  const [ar, ag, ab] = hexToRgb(a);
  const [br, bg, bb] = hexToRgb(b);
  return [
    lerp(ar, br, t) / 255,
    lerp(ag, bg, t) / 255,
    lerp(ab, bb, t) / 255,
  ];
}
