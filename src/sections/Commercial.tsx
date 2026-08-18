import { SectionLabel } from "../components/SectionLabel";
import { pilotProfile } from "../data/pilotProfile";

export function Commercial() {
  const cpl = pilotProfile.milestones.commercial;

  return (
    <div className="copy-block">
      <SectionLabel
        kicker="The point where flying becomes a profession"
        title="Commercial Pilot"
      />
      <div className="certificate-panel">
        <p className="cert-name">{cpl.certificate}</p>
        <p className="mono-line">
          {cpl.class} · {cpl.hoursNote}
        </p>
      </div>
    </div>
  );
}
