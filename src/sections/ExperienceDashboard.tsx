import { ResumeStat } from "../components/ResumeStat";
import { SectionLabel } from "../components/SectionLabel";
import { pilotProfile } from "../data/pilotProfile";

const stats: { key: keyof typeof pilotProfile.flightTime; label: string }[] = [
  { key: "total", label: "Total Time" },
  { key: "pic", label: "PIC" },
  { key: "sic", label: "SIC" },
  { key: "multiEngine", label: "Multi-Engine" },
  { key: "turbine", label: "Turbine" },
  { key: "jet", label: "Jet" },
  { key: "instrument", label: "Instrument" },
  { key: "night", label: "Night" },
  { key: "crossCountry", label: "Cross Country" },
  { key: "dualGiven", label: "Dual Given" },
  { key: "part121", label: "Part 121" },
];

export function ExperienceDashboard() {
  return (
    <div className="copy-block dashboard">
      <SectionLabel kicker="Precision after chaos" title="Flight Experience" />
      <div className="stat-grid dashboard-grid">
        {stats.map((stat) => (
          <ResumeStat key={stat.key} value={pilotProfile.flightTime[stat.key]} label={stat.label} large />
        ))}
        <ResumeStat value={pilotProfile.landings.total} label="Landings" large />
        <ResumeStat value={pilotProfile.instrumentApproaches} label="Instrument Approaches" large />
      </div>
    </div>
  );
}
