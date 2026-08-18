import { waypoints } from "../data/careerStages";
import { clamp, inverseLerp, lerp, lerpHex, smoothstep } from "./format";

export type FlightState = {
  progress: number;
  altitude: number;
  airspeed: number;
  mach: number;
  stage: string;
  nextWaypoint: string;
  waypointDist: number;
  chapter: string;
  camX: number;
  camY: number;
  camZ: number;
  lookX: number;
  lookY: number;
  lookZ: number;
  bank: number;
  fov: number;
  skyR: number;
  skyG: number;
  skyB: number;
  fogNear: number;
  fogFar: number;
  fogDensity: number;
  sun: number;
  imc: number;
  ground: number;
  cloudDensity: number;
  pathProgress: number;
  hudOpacity: number;
  navLight: number;
  silhouette: number;
  routeNetwork: number;
  archerOpacity: number;
  crjOpacity: number;
  vignette: number;
};

type NumericKeyframe = {
  t: number;
  altitude: number;
  airspeed: number;
  mach: number;
  camX: number;
  camY: number;
  camZ: number;
  lookX: number;
  lookY: number;
  lookZ: number;
  bank: number;
  fov: number;
  sky: string;
  fogNear: number;
  fogFar: number;
  fogDensity: number;
  sun: number;
  imc: number;
  ground: number;
  cloudDensity: number;
  hudOpacity: number;
  navLight: number;
  silhouette: number;
  routeNetwork: number;
  archerOpacity: number;
  crjOpacity: number;
  vignette: number;
};

const numericKeyframes: NumericKeyframe[] = [
  {
    t: 0,
    altitude: 0,
    airspeed: 0,
    mach: 0,
    camX: 1.8,
    camY: 1.7,
    camZ: 7.2,
    lookX: 0,
    lookY: 1.35,
    lookZ: 0.2,
    bank: 0,
    fov: 42,
    sky: "#03070D",
    fogNear: 8,
    fogFar: 40,
    fogDensity: 0.12,
    sun: 0.02,
    imc: 0,
    ground: 0,
    cloudDensity: 0.04,
    hudOpacity: 0,
    navLight: 0,
    silhouette: 0,
    routeNetwork: 0,
    archerOpacity: 0,
    crjOpacity: 0,
    vignette: 0.85,
  },
  {
    t: 0.03,
    altitude: 0,
    airspeed: 0,
    mach: 0,
    camX: 1.4,
    camY: 1.85,
    camZ: 6.4,
    lookX: 0,
    lookY: 1.4,
    lookZ: -0.4,
    bank: 0,
    fov: 44,
    sky: "#07111C",
    fogNear: 12,
    fogFar: 70,
    fogDensity: 0.04,
    sun: 0.35,
    imc: 0,
    ground: 0.55,
    cloudDensity: 0.25,
    hudOpacity: 0,
    navLight: 0,
    silhouette: 0,
    routeNetwork: 0,
    archerOpacity: 0.55,
    crjOpacity: 0,
    vignette: 0.55,
  },
  {
    t: 0.055,
    altitude: 0,
    airspeed: 8,
    mach: 0,
    camX: 0.6,
    camY: 2.1,
    camZ: 8.5,
    lookX: 0,
    lookY: 1.2,
    lookZ: -12,
    bank: 0,
    fov: 48,
    sky: "#1a4a78",
    fogNear: 20,
    fogFar: 140,
    fogDensity: 0.012,
    sun: 0.9,
    imc: 0,
    ground: 1,
    cloudDensity: 0.4,
    hudOpacity: 0.55,
    navLight: 0,
    silhouette: 0,
    routeNetwork: 0,
    archerOpacity: 1,
    crjOpacity: 0,
    vignette: 0.25,
  },
  {
    t: 0.08,
    altitude: 0,
    airspeed: 18,
    mach: 0,
    camX: 0,
    camY: 1.6,
    camZ: 6,
    lookX: 0,
    lookY: 1.1,
    lookZ: -30,
    bank: 0,
    fov: 52,
    sky: "#3d7eb5",
    fogNear: 30,
    fogFar: 180,
    fogDensity: 0.008,
    sun: 1,
    imc: 0,
    ground: 1,
    cloudDensity: 0.45,
    hudOpacity: 0.7,
    navLight: 0,
    silhouette: 0.15,
    routeNetwork: 0,
    archerOpacity: 0.35,
    crjOpacity: 0,
    vignette: 0.18,
  },
  {
    t: 0.12,
    altitude: 0,
    airspeed: 68,
    mach: 0,
    camX: 0.15,
    camY: 1.35,
    camZ: 3.2,
    lookX: 0,
    lookY: 1.05,
    lookZ: -50,
    bank: 0.01,
    fov: 58,
    sky: "#4b8fc4",
    fogNear: 25,
    fogFar: 160,
    fogDensity: 0.01,
    sun: 1,
    imc: 0,
    ground: 1,
    cloudDensity: 0.35,
    hudOpacity: 0.85,
    navLight: 0,
    silhouette: 0.2,
    routeNetwork: 0,
    archerOpacity: 0,
    crjOpacity: 0,
    vignette: 0.12,
  },
  {
    t: 0.14,
    altitude: 280,
    airspeed: 95,
    mach: 0,
    camX: -0.4,
    camY: 6.5,
    camZ: -4,
    lookX: 0,
    lookY: 8,
    lookZ: -36,
    bank: 0.04,
    fov: 54,
    sky: "#3a72a8",
    fogNear: 20,
    fogFar: 200,
    fogDensity: 0.008,
    sun: 1,
    imc: 0,
    ground: 0.85,
    cloudDensity: 0.5,
    hudOpacity: 0.9,
    navLight: 0,
    silhouette: 0.35,
    routeNetwork: 0,
    archerOpacity: 0,
    crjOpacity: 0,
    vignette: 0.1,
  },
  {
    t: 0.165,
    altitude: 1200,
    airspeed: 105,
    mach: 0,
    camX: -1.2,
    camY: 18,
    camZ: -16,
    lookX: 0,
    lookY: 16,
    lookZ: -48,
    bank: 0.06,
    fov: 50,
    sky: "#2f679c",
    fogNear: 18,
    fogFar: 220,
    fogDensity: 0.007,
    sun: 1,
    imc: 0.05,
    ground: 0.45,
    cloudDensity: 0.7,
    hudOpacity: 0.9,
    navLight: 0,
    silhouette: 0.45,
    routeNetwork: 0,
    archerOpacity: 0,
    crjOpacity: 0,
    vignette: 0.12,
  },
  {
    t: 0.2,
    altitude: 3500,
    airspeed: 118,
    mach: 0,
    camX: 0.8,
    camY: 32,
    camZ: -28,
    lookX: 0,
    lookY: 30,
    lookZ: -55,
    bank: 0.03,
    fov: 48,
    sky: "#6a8aa0",
    fogNear: 4,
    fogFar: 40,
    fogDensity: 0.05,
    sun: 0.35,
    imc: 0.55,
    ground: 0.08,
    cloudDensity: 1,
    hudOpacity: 0.75,
    navLight: 0,
    silhouette: 0.2,
    routeNetwork: 0,
    archerOpacity: 0,
    crjOpacity: 0,
    vignette: 0.4,
  },
  {
    t: 0.23,
    altitude: 5000,
    airspeed: 122,
    mach: 0,
    camX: 0.2,
    camY: 36,
    camZ: -30,
    lookX: 0.4,
    lookY: 35.5,
    lookZ: -48,
    bank: 0.02,
    fov: 46,
    sky: "#8b9aa8",
    fogNear: 1,
    fogFar: 18,
    fogDensity: 0.12,
    sun: 0.12,
    imc: 1,
    ground: 0,
    cloudDensity: 1,
    hudOpacity: 0.55,
    navLight: 0,
    silhouette: 0,
    routeNetwork: 0,
    archerOpacity: 0,
    crjOpacity: 0,
    vignette: 0.55,
  },
  {
    t: 0.27,
    altitude: 8500,
    airspeed: 125,
    mach: 0,
    camX: -3,
    camY: 52,
    camZ: -42,
    lookX: 0,
    lookY: 48,
    lookZ: -70,
    bank: -0.05,
    fov: 52,
    sky: "#4ea0dc",
    fogNear: 30,
    fogFar: 260,
    fogDensity: 0.006,
    sun: 1.15,
    imc: 0.05,
    ground: 0,
    cloudDensity: 0.55,
    hudOpacity: 0.85,
    navLight: 0,
    silhouette: 0.5,
    routeNetwork: 0,
    archerOpacity: 0,
    crjOpacity: 0,
    vignette: 0.08,
  },
  {
    t: 0.35,
    altitude: 12000,
    airspeed: 155,
    mach: 0,
    camX: 2.5,
    camY: 68,
    camZ: -58,
    lookX: 0,
    lookY: 66,
    lookZ: -90,
    bank: 0.08,
    fov: 48,
    sky: "#2f7fbf",
    fogNear: 40,
    fogFar: 300,
    fogDensity: 0.005,
    sun: 1.05,
    imc: 0,
    ground: 0,
    cloudDensity: 0.4,
    hudOpacity: 0.85,
    navLight: 0.1,
    silhouette: 0.65,
    routeNetwork: 0,
    archerOpacity: 0,
    crjOpacity: 0,
    vignette: 0.1,
  },
  {
    t: 0.45,
    altitude: 14000,
    airspeed: 138,
    mach: 0,
    camX: 10,
    camY: 78,
    camZ: -62,
    lookX: 0,
    lookY: 72,
    lookZ: -95,
    bank: 0.12,
    fov: 46,
    sky: "#2a74b3",
    fogNear: 50,
    fogFar: 320,
    fogDensity: 0.004,
    sun: 1,
    imc: 0,
    ground: 0,
    cloudDensity: 0.48,
    hudOpacity: 0.8,
    navLight: 0.15,
    silhouette: 0.45,
    routeNetwork: 0,
    archerOpacity: 0,
    crjOpacity: 0,
    vignette: 0.12,
  },
  {
    t: 0.58,
    altitude: 16000,
    airspeed: 145,
    mach: 0,
    camX: 0,
    camY: 130,
    camZ: 48,
    lookX: 0,
    lookY: 70,
    lookZ: -70,
    bank: 0,
    fov: 42,
    sky: "#0A1725",
    fogNear: 20,
    fogFar: 180,
    fogDensity: 0.02,
    sun: 0.25,
    imc: 0.1,
    ground: 0,
    cloudDensity: 0.2,
    hudOpacity: 0.45,
    navLight: 0,
    silhouette: 0.1,
    routeNetwork: 0,
    archerOpacity: 0,
    crjOpacity: 0,
    vignette: 0.35,
  },
  {
    t: 0.66,
    altitude: 17200,
    airspeed: 170,
    mach: 0,
    camX: 0,
    camY: 96,
    camZ: -20,
    lookX: 0,
    lookY: 94,
    lookZ: -60,
    bank: 0,
    fov: 40,
    sky: "#07111C",
    fogNear: 12,
    fogFar: 90,
    fogDensity: 0.03,
    sun: 0.15,
    imc: 0,
    ground: 0,
    cloudDensity: 0.12,
    hudOpacity: 0.7,
    navLight: 0,
    silhouette: 0,
    routeNetwork: 0,
    archerOpacity: 0,
    crjOpacity: 0,
    vignette: 0.45,
  },
  {
    t: 0.72,
    altitude: 18000,
    airspeed: 210,
    mach: 0,
    camX: 0,
    camY: 102,
    camZ: -80,
    lookX: 0,
    lookY: 101,
    lookZ: -130,
    bank: 0,
    fov: 38,
    sky: "#03070D",
    fogNear: 8,
    fogFar: 70,
    fogDensity: 0.04,
    sun: 0.08,
    imc: 0,
    ground: 0,
    cloudDensity: 0.08,
    hudOpacity: 0.55,
    navLight: 0,
    silhouette: 0,
    routeNetwork: 0,
    archerOpacity: 0,
    crjOpacity: 0,
    vignette: 0.62,
  },
  {
    t: 0.8,
    altitude: 28000,
    airspeed: 250,
    mach: 0,
    camX: 4,
    camY: 128,
    camZ: -110,
    lookX: 0,
    lookY: 126,
    lookZ: -155,
    bank: 0.03,
    fov: 40,
    sky: "#0b2744",
    fogNear: 40,
    fogFar: 280,
    fogDensity: 0.006,
    sun: 0.7,
    imc: 0,
    ground: 0,
    cloudDensity: 0.22,
    hudOpacity: 0.85,
    navLight: 0.25,
    silhouette: 0.4,
    routeNetwork: 0.15,
    archerOpacity: 0,
    crjOpacity: 0,
    vignette: 0.2,
  },
  {
    t: 0.87,
    altitude: 33000,
    airspeed: 0,
    mach: 0.74,
    camX: 0,
    camY: 148,
    camZ: -128,
    lookX: 0,
    lookY: 146,
    lookZ: -170,
    bank: 0.02,
    fov: 42,
    sky: "#0d3a68",
    fogNear: 50,
    fogFar: 340,
    fogDensity: 0.004,
    sun: 0.9,
    imc: 0.1,
    ground: 0,
    cloudDensity: 0.3,
    hudOpacity: 0.9,
    navLight: 0.4,
    silhouette: 0.55,
    routeNetwork: 0.85,
    archerOpacity: 0,
    crjOpacity: 0,
    vignette: 0.15,
  },
  {
    t: 0.91,
    altitude: 34000,
    airspeed: 0,
    mach: 0.74,
    camX: 0.4,
    camY: 150,
    camZ: -132,
    lookX: 0,
    lookY: 149.5,
    lookZ: -150,
    bank: 0,
    fov: 44,
    sky: "#9aa7b4",
    fogNear: 1,
    fogFar: 16,
    fogDensity: 0.14,
    sun: 0.2,
    imc: 1,
    ground: 0,
    cloudDensity: 1,
    hudOpacity: 0.7,
    navLight: 0.85,
    silhouette: 0.7,
    routeNetwork: 0,
    archerOpacity: 0,
    crjOpacity: 0,
    vignette: 0.5,
  },
  {
    t: 0.935,
    altitude: 34800,
    airspeed: 0,
    mach: 0.74,
    camX: 1.2,
    camY: 151,
    camZ: -20,
    lookX: 0,
    lookY: 149,
    lookZ: -8,
    bank: 0.01,
    fov: 38,
    sky: "#3d8fd4",
    fogNear: 12,
    fogFar: 80,
    fogDensity: 0.02,
    sun: 1.2,
    imc: 0.15,
    ground: 0,
    cloudDensity: 0.35,
    hudOpacity: 0.8,
    navLight: 0.2,
    silhouette: 0.1,
    routeNetwork: 0,
    archerOpacity: 0,
    crjOpacity: 0.55,
    vignette: 0.08,
  },
  {
    t: 0.96,
    altitude: 35000,
    airspeed: 0,
    mach: 0.74,
    camX: 0.4,
    camY: 152,
    camZ: -8,
    lookX: 0,
    lookY: 150,
    lookZ: 2,
    bank: 0,
    fov: 36,
    sky: "#2f86d0",
    fogNear: 30,
    fogFar: 220,
    fogDensity: 0.004,
    sun: 1.25,
    imc: 0,
    ground: 0,
    cloudDensity: 0.28,
    hudOpacity: 0.75,
    navLight: 0,
    silhouette: 0,
    routeNetwork: 0,
    archerOpacity: 0,
    crjOpacity: 1,
    vignette: 0.05,
  },
  {
    t: 1,
    altitude: 35000,
    airspeed: 0,
    mach: 0.74,
    camX: 0,
    camY: 154,
    camZ: 6,
    lookX: 0,
    lookY: 150,
    lookZ: -4,
    bank: 0,
    fov: 40,
    sky: "#07111C",
    fogNear: 20,
    fogFar: 160,
    fogDensity: 0.012,
    sun: 0.55,
    imc: 0,
    ground: 0,
    cloudDensity: 0.18,
    hudOpacity: 0.35,
    navLight: 0,
    silhouette: 0,
    routeNetwork: 0,
    archerOpacity: 0,
    crjOpacity: 0.35,
    vignette: 0.25,
  },
];

const stageKeyframes: { t: number; stage: string; chapter: string }[] = [
  { t: 0, stage: "RAMP", chapter: "opening" },
  { t: 0.04, stage: "ATP", chapter: "atp" },
  { t: 0.08, stage: "STUDENT", chapter: "student" },
  { t: 0.12, stage: "TAKEOFF", chapter: "takeoff" },
  { t: 0.155, stage: "PPL", chapter: "private" },
  { t: 0.185, stage: "INSTRUMENT", chapter: "instrument" },
  { t: 0.255, stage: "CPL", chapter: "commercial" },
  { t: 0.31, stage: "MULTI", chapter: "multi" },
  { t: 0.41, stage: "CFI", chapter: "instructor" },
  { t: 0.5, stage: "HOURS", chapter: "hours" },
  { t: 0.55, stage: "LOGBOOK", chapter: "logbook" },
  { t: 0.64, stage: "1500", chapter: "dashboard" },
  { t: 0.685, stage: "ATP", chapter: "atp" },
  { t: 0.78, stage: "TRAINING", chapter: "training" },
  { t: 0.85, stage: "CL65", chapter: "type" },
  { t: 0.88, stage: "PART 121", chapter: "ops" },
  { t: 0.93, stage: "CRJ", chapter: "crj" },
  { t: 0.96, stage: "PSA", chapter: "resume" },
];

function surrounding<T extends { t: number }>(frames: T[], t: number): [T, T, number] {
  if (t <= frames[0].t) return [frames[0], frames[0], 0];
  const last = frames[frames.length - 1];
  if (t >= last.t) return [last, last, 1];
  for (let i = 0; i < frames.length - 1; i += 1) {
    const a = frames[i];
    const b = frames[i + 1];
    if (t >= a.t && t <= b.t) {
      return [a, b, inverseLerp(a.t, b.t, t)];
    }
  }
  return [last, last, 1];
}

function stepped<T extends { t: number }>(frames: T[], t: number): T {
  let current = frames[0];
  for (const frame of frames) {
    if (t >= frame.t) current = frame;
  }
  return current;
}

function waypointInfo(progress: number): { next: string; dist: number } {
  let index = 0;
  for (let i = 0; i < waypoints.length; i += 1) {
    if (progress >= waypoints[i].progress) index = i;
  }
  const active = waypoints[index];
  const nextIndex = Math.min(index + 1, waypoints.length - 1);
  const next = waypoints[nextIndex];
  const dist =
    nextIndex === index
      ? 100
      : Math.round(inverseLerp(active.progress, next.progress, progress) * 100);
  return { next: next.label, dist: clamp(dist, 0, 100) };
}

export const flightState: FlightState = {
  progress: 0,
  altitude: 0,
  airspeed: 0,
  mach: 0,
  stage: "RAMP",
  nextWaypoint: "PPL",
  waypointDist: 0,
  chapter: "opening",
  camX: 1.8,
  camY: 1.7,
  camZ: 7.2,
  lookX: 0,
  lookY: 1.35,
  lookZ: 0.2,
  bank: 0,
  fov: 42,
  skyR: 0.012,
  skyG: 0.027,
  skyB: 0.051,
  fogNear: 8,
  fogFar: 40,
    fogDensity: 0.12,
    sun: 0.02,
    imc: 0,
    ground: 0,
  cloudDensity: 0.1,
  pathProgress: 0,
  hudOpacity: 0,
  navLight: 0,
  silhouette: 0,
  routeNetwork: 0,
  archerOpacity: 0,
  crjOpacity: 0,
  vignette: 0.85,
};

const listeners = new Set<(state: FlightState) => void>();

export function subscribeFlight(listener: (state: FlightState) => void): () => void {
  listeners.add(listener);
  listener(flightState);
  return () => {
    listeners.delete(listener);
  };
}

export function evaluateJourney(progress: number): FlightState {
  const t = clamp(progress);
  const [a, b, raw] = surrounding(numericKeyframes, t);
  const u = smoothstep(0, 1, raw);
  const sky = lerpHex(a.sky, b.sky, u);
  const stage = stepped(stageKeyframes, t);
  const nav = waypointInfo(t);

  flightState.progress = t;
  flightState.altitude = lerp(a.altitude, b.altitude, u);
  flightState.airspeed = lerp(a.airspeed, b.airspeed, u);
  flightState.mach = lerp(a.mach, b.mach, u);
  flightState.stage = stage.stage;
  flightState.chapter = stage.chapter;
  flightState.nextWaypoint = nav.next;
  flightState.waypointDist = nav.dist;
  flightState.camX = lerp(a.camX, b.camX, u);
  flightState.camY = lerp(a.camY, b.camY, u);
  flightState.camZ = lerp(a.camZ, b.camZ, u);
  flightState.lookX = lerp(a.lookX, b.lookX, u);
  flightState.lookY = lerp(a.lookY, b.lookY, u);
  flightState.lookZ = lerp(a.lookZ, b.lookZ, u);
  flightState.bank = lerp(a.bank, b.bank, u);
  flightState.fov = lerp(a.fov, b.fov, u);
  flightState.skyR = sky[0];
  flightState.skyG = sky[1];
  flightState.skyB = sky[2];
  flightState.fogNear = lerp(a.fogNear, b.fogNear, u);
  flightState.fogFar = lerp(a.fogFar, b.fogFar, u);
  flightState.fogDensity = lerp(a.fogDensity, b.fogDensity, u);
  flightState.sun = lerp(a.sun, b.sun, u);
  flightState.imc = lerp(a.imc, b.imc, u);
  flightState.ground = lerp(a.ground, b.ground, u);
  flightState.cloudDensity = lerp(a.cloudDensity, b.cloudDensity, u);
  flightState.pathProgress = t;
  flightState.hudOpacity = lerp(a.hudOpacity, b.hudOpacity, u);
  flightState.navLight = lerp(a.navLight, b.navLight, u);
  flightState.silhouette = lerp(a.silhouette, b.silhouette, u);
  flightState.routeNetwork = lerp(a.routeNetwork, b.routeNetwork, u);
  flightState.archerOpacity = lerp(a.archerOpacity, b.archerOpacity, u);
  flightState.crjOpacity = lerp(a.crjOpacity, b.crjOpacity, u);
  flightState.vignette = lerp(a.vignette, b.vignette, u);

  listeners.forEach((listener) => listener(flightState));
  return flightState;
}

evaluateJourney(0);
