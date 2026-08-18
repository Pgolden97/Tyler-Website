/*
DEMO DATA ONLY

All career dates, flight times, ratings, airline employment,
aircraft experience and qualifications below are temporary
fictional placeholders for development.

Replace ALL placeholder information with Tyler Onorato's
verified resume and logbook information before deployment.
*/

export const DEMO_DATA_DISCLAIMER =
  "DEMO DATA ONLY — Replace all placeholder information with Tyler Onorato's verified resume and logbook information before deployment.";

export const pilotProfile = {
  name: "Tyler Onorato",
  headline: "Professional Pilot",
  tagline: "From the Archer to the Airliner",
  location: "Charlotte, NC",
  locationFull: "Charlotte, North Carolina",
  email: "tyler@example.com",
  phone: "(555) 555-5555",
  phoneDisplay: "443 567 9054",
  linkedin: "#",
  resumeUrl: "/assets/resume/Tyler-Onorato-Resume.pdf",
  currentPosition: "First Officer",
  currentAirline: "PSA Airlines",
  currentAircraft: "CRJ-700 / CRJ-900",
  currentAircraftShort: "CRJ7",
  medical: "FAA First Class Medical",
  medicalShort: "First Class",
  typeRatings: ["CL-65"],
  certificates: [
    "FAA Airline Transport Pilot",
    "Commercial Pilot — Airplane Single Engine Land",
    "Certified Flight Instructor",
    "Certified Flight Instructor — Instrument",
    "Multi-Engine Instructor",
  ],
  certificatesShort: ["ATP", "CFI", "CFII", "MEI"],
  flightTime: {
    total: 1845,
    pic: 1312,
    sic: 533,
    multiEngine: 412,
    turbine: 533,
    jet: 533,
    instrument: 348,
    night: 247,
    crossCountry: 916,
    dualGiven: 864,
    simulator: 152,
    part121: 533,
    atpMinimums: 1500,
  },
  landings: {
    total: 2254,
    night: 312,
  },
  instrumentApproaches: 346,
  instructor: {
    instrumentInstruction: 341,
    multiEngineInstruction: 126,
    studentSoloSignOffs: 32,
    checkrideRecommendations: 21,
  },
  milestones: {
    firstSolo: {
      label: "First Solo",
      aircraft: "PA-28 Archer",
      hours: 11.2,
    },
    privatePilot: {
      certificate: "FAA Private Pilot",
      class: "ASEL",
      totalTime: 72,
    },
    instrument: {
      time: 128,
      approaches: 182,
      ifrCrossCountry: "Complete",
    },
    commercial: {
      certificate: "Commercial Pilot",
      class: "ASEL",
      hoursNote: "250+ Hours",
    },
    multiEngine: {
      rating: "Multi-Engine Rating",
      aircraft: "Diamond DA42",
      time: 219,
    },
  },
  experience: [
    {
      company: "PSA Airlines",
      role: "First Officer",
      aircraft: "CRJ-700 / CRJ-900",
      location: "Charlotte, NC",
      dates: "2029 — Present",
      description:
        "Operate scheduled Part 121 passenger service within the American Eagle network. Perform flight planning, aircraft systems management, checklist execution, CRM, weather evaluation, performance planning and normal, abnormal and emergency procedures in accordance with company SOPs.",
    },
    {
      company: "ATP Flight School",
      role: "Certified Flight Instructor",
      aircraft: "PA-28 / DA40 / DA42",
      location: "Charlotte, NC",
      dates: "2027 — 2029",
      description:
        "Provided primary, instrument, commercial and multi-engine flight instruction within an accelerated professional pilot training environment.",
    },
    {
      company: "ATP Flight School",
      role: "Professional Pilot Student",
      aircraft: "Piper Archer / Diamond DA42",
      location: "Charlotte, NC",
      dates: "2026 — 2027",
      description:
        "Completed accelerated professional pilot training from private pilot through commercial multi-engine and instructor certification.",
    },
  ],
  aircraftFlown: [
    {
      aircraft: "Piper PA-28 Archer",
      role: "Training / Instruction",
      time: 684,
    },
    {
      aircraft: "Cessna 172",
      role: "General Aviation",
      time: 146,
    },
    {
      aircraft: "Diamond DA40",
      role: "Training / Instruction",
      time: 201,
    },
    {
      aircraft: "Diamond DA42",
      role: "Multi-Engine / Instruction",
      time: 219,
    },
    {
      aircraft: "Piper Seminole",
      role: "Multi-Engine",
      time: 54,
    },
    {
      aircraft: "Bombardier CRJ-700 / 900",
      role: "Part 121 First Officer",
      time: 533,
    },
  ],
  education: [
    {
      institution: "University Placeholder",
      degree: "Bachelor's Degree",
      field: "Placeholder Major",
      dates: "2022 — 2026",
    },
  ],
  aviationSkills: [
    "Part 121 Operations",
    "Crew Resource Management",
    "IFR Operations",
    "High-Density Airspace",
    "FMS Operations",
    "RNAV",
    "ILS",
    "RNP",
    "Weather Analysis",
    "Flight Planning",
    "Aircraft Performance",
    "Normal Procedures",
    "Abnormal Procedures",
    "Checklist Discipline",
    "Threat & Error Management",
    "Safety Management",
  ],
  airlineAirports: [
    "CLT",
    "DCA",
    "PHL",
    "LGA",
    "BOS",
    "ORD",
    "PIT",
    "RDU",
    "CHS",
    "GSP",
  ],
} as const;

export type PilotProfile = typeof pilotProfile;
