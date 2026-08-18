export type QualityMode = "low" | "balanced" | "high";

export type QualitySettings = {
  mode: QualityMode;
  dpr: [number, number] | number;
  antialias: boolean;
  clouds: number;
  particles: number;
  shadows: boolean;
  pathSegments: number;
};

function readQueryQuality(): QualityMode | null {
  const value = new URLSearchParams(window.location.search).get("quality");
  if (value === "low" || value === "balanced" || value === "high") return value;
  return null;
}

function detectQuality(): QualityMode {
  const query = readQueryQuality();
  if (query) return query;

  const ua = navigator.userAgent;
  const mobile = /Mobi|Android|iPhone|iPad/i.test(ua);
  const cores = navigator.hardwareConcurrency ?? 4;
  const memory = "deviceMemory" in navigator ? Number(navigator.deviceMemory) : 8;
  const saveData =
    "connection" in navigator &&
    Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);

  if (mobile || cores <= 4 || memory <= 4 || saveData) return "low";
  if (cores >= 8 && memory >= 8) return "high";
  return "balanced";
}

export function getQualitySettings(mode = detectQuality()): QualitySettings {
  if (mode === "low") {
    return {
      mode,
      dpr: 1,
      antialias: false,
      clouds: 18,
      particles: 0,
      shadows: false,
      pathSegments: 80,
    };
  }
  if (mode === "high") {
    return {
      mode,
      dpr: [1, 1.75],
      antialias: true,
      clouds: 70,
      particles: 240,
      shadows: false,
      pathSegments: 220,
    };
  }
  return {
    mode,
    dpr: [1, 1.25],
    antialias: true,
    clouds: 40,
    particles: 90,
    shadows: false,
    pathSegments: 140,
  };
}

export const initialQuality = typeof window === "undefined" ? getQualitySettings("balanced") : getQualitySettings();
