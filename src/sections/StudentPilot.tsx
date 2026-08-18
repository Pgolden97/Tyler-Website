import { SectionLabel } from "../components/SectionLabel";
import { pilotProfile } from "../data/pilotProfile";

export function StudentPilot() {
  const solo = pilotProfile.milestones.firstSolo;

  return (
    <div className="copy-block">
      <SectionLabel kicker="Chapter 02" title="Student Pilot" subtitle="Learning the fundamentals: aircraft control, weather, aerodynamics, navigation, communication and judgment." />
      <div className="milestone-card">
        <p className="kicker">First Solo</p>
        <p className="mono-line">{solo.aircraft}</p>
        <p className="big-stat">{solo.hours} HOURS</p>
      </div>
      <p className="whisper-line">Checkride · Private Pilot</p>
    </div>
  );
}
