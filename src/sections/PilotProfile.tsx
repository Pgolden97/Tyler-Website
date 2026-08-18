import { SectionLabel } from "../components/SectionLabel";
import { DEMO_DATA_DISCLAIMER, pilotProfile } from "../data/pilotProfile";

export function PilotProfile() {
  return (
    <div className="copy-block">
      <SectionLabel kicker="Summary" title="Pilot Profile" />
      <h3 className="hero-name" style={{ fontSize: "clamp(2.4rem, 6vw, 5rem)" }}>
        {pilotProfile.name}
      </h3>
      <p className="chapter-sub">{pilotProfile.locationFull}</p>
      <dl className="meta-dl">
        <div>
          <dt>Role</dt>
          <dd>{pilotProfile.headline}</dd>
        </div>
        <div>
          <dt>Certificate</dt>
          <dd>{pilotProfile.certificates[0]}</dd>
        </div>
        <div>
          <dt>Medical</dt>
          <dd>{pilotProfile.medical}</dd>
        </div>
        <div>
          <dt>Type</dt>
          <dd>{pilotProfile.typeRatings[0]}</dd>
        </div>
        <div>
          <dt>Airline</dt>
          <dd>{pilotProfile.currentAirline}</dd>
        </div>
        <div>
          <dt>Position</dt>
          <dd>
            {pilotProfile.currentAircraft.split(" / ")[0]} {pilotProfile.currentPosition}
          </dd>
        </div>
      </dl>
      <p className="demo-flag">{DEMO_DATA_DISCLAIMER}</p>
    </div>
  );
}
