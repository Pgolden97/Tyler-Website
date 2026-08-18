/*
DEMO DATA ONLY — waypoint timing is editorial for the cinematic journey.
*/

export const JOURNEY_VH = 14500;

export const waypoints = [
  { id: "START", label: "START", progress: 0.0, next: "PPL" },
  { id: "PPL", label: "PPL", progress: 0.16, next: "IR" },
  { id: "IR", label: "IR", progress: 0.22, next: "CPL" },
  { id: "CPL", label: "CPL", progress: 0.28, next: "MULTI" },
  { id: "MULTI", label: "MULTI", progress: 0.35, next: "CFI" },
  { id: "CFI", label: "CFI", progress: 0.42, next: "CFII" },
  { id: "CFII", label: "CFII", progress: 0.46, next: "MEI" },
  { id: "MEI", label: "MEI", progress: 0.5, next: "1500" },
  { id: "1500", label: "1500", progress: 0.64, next: "ATP" },
  { id: "ATP", label: "ATP", progress: 0.72, next: "CL65" },
  { id: "CL65", label: "CL65", progress: 0.86, next: "PSA" },
  { id: "PSA", label: "PSA", progress: 0.94, next: "CLT" },
] as const;

export const chapters = {
  opening: { id: "opening", start: 0.0, end: 0.035 },
  atp: { id: "atp-school", start: 0.028, end: 0.082 },
  student: { id: "student", start: 0.078, end: 0.13 },
  takeoff: { id: "takeoff", start: 0.118, end: 0.155 },
  private: { id: "private", start: 0.148, end: 0.185 },
  instrument: { id: "instrument", start: 0.18, end: 0.255 },
  commercial: { id: "commercial", start: 0.248, end: 0.305 },
  multi: { id: "multi", start: 0.3, end: 0.4 },
  instructor: { id: "instructor", start: 0.4, end: 0.5 },
  hours: { id: "hours", start: 0.495, end: 0.555 },
  logbook: { id: "logbook", start: 0.55, end: 0.645 },
  dashboard: { id: "dashboard", start: 0.635, end: 0.685 },
  atpCert: { id: "atp", start: 0.68, end: 0.77 },
  airlineWorld: { id: "airline-world", start: 0.755, end: 0.785 },
  training: { id: "training", start: 0.78, end: 0.835 },
  systems: { id: "systems", start: 0.828, end: 0.858 },
  typeRating: { id: "type", start: 0.852, end: 0.885 },
  operations: { id: "ops", start: 0.88, end: 0.905 },
  network: { id: "network", start: 0.9, end: 0.922 },
  profile: { id: "profile", start: 0.918, end: 0.938 },
  philosophy: { id: "philosophy", start: 0.934, end: 0.955 },
  ascent: { id: "ascent", start: 0.948, end: 0.962 },
  crj: { id: "crj", start: 0.955, end: 0.978 },
  comparison: { id: "comparison", start: 0.972, end: 0.985 },
  finale: { id: "finale", start: 0.982, end: 0.994 },
  resume: { id: "resume", start: 0.96, end: 1 },
} as const;

export const chapterJump: Record<string, number> = {
  opening: 0,
  school: 0.04,
  student: 0.08,
  private: 0.16,
  instrument: 0.18,
  commercial: 0.26,
  multi: 0.32,
  instructor: 0.42,
  hours: 0.51,
  logbook: 0.55,
  dashboard: 0.64,
  atp: 0.68,
  atp_cert: 0.68,
  training: 0.78,
  type: 0.86,
  cl65: 0.86,
  crj: 0.88,
  psa: 0.94,
  resume: 0.96,
  contact: 0.985,
};

export const trainingPipeline = [
  "Indoctrination",
  "Aircraft Systems",
  "Procedures",
  "FMS",
  "Simulator",
  "LOFT",
  "Type Rating",
  "IOE",
  "Line Flying",
] as const;

export const crjSystems = [
  "Electrical",
  "Hydraulic",
  "Pneumatic",
  "Fuel",
  "Pressurization",
  "Ice Protection",
  "Fire Protection",
  "Flight Controls",
] as const;

export const operationsPhases = [
  "Dispatch",
  "Weather",
  "Performance",
  "Crew Brief",
  "Checklists",
  "Clearance",
  "Departure",
  "Enroute",
  "Arrival",
  "Approach",
] as const;

export const airlineValues = [
  "Standardization",
  "Procedure",
  "CRM",
  "Discipline",
  "Safety",
] as const;

export const philosophyWords = [
  "Prepare.",
  "Communicate.",
  "Anticipate.",
  "Decide.",
  "Execute.",
] as const;

export const finaleLines = [
  "The Archer was the start.",
  "The logbook built the experience.",
  "Teaching built the judgment.",
  "Airline training built the discipline.",
] as const;
