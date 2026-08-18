import { SectionLabel } from "../components/SectionLabel";
import { pilotProfile } from "../data/pilotProfile";
import { formatNumber } from "../lib/format";

export function PrivatePilot() {
  const ppl = pilotProfile.milestones.privatePilot;

  return (
    <div className="copy-block">
      <SectionLabel kicker="The first certificate" title="Private Pilot" />
      <div className="certificate-panel">
        <p className="kicker">Certificate</p>
        <p className="cert-name">{ppl.certificate}</p>
        <p className="mono-line">{ppl.class}</p>
      </div>
      <div className="milestone-card">
        <p className="kicker">Total Time</p>
        <p className="big-stat">{formatNumber(ppl.totalTime)} HRS</p>
      </div>
    </div>
  );
}
