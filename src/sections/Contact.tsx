import { DEMO_DATA_DISCLAIMER, pilotProfile } from "../data/pilotProfile";

type ContactProps = {
  onOpenResume: () => void;
};

export function Contact({ onOpenResume }: ContactProps) {
  return (
    <div className="contact-block">
      <p className="kicker">Contact</p>
      <h2 className="chapter-title smaller">{pilotProfile.name}</h2>
      <p className="chapter-sub">
        {pilotProfile.currentAirline} · {pilotProfile.currentPosition}
      </p>
      <address>
        <a href={`mailto:${pilotProfile.email}`}>{pilotProfile.email}</a>
        <a href={`tel:${pilotProfile.phone}`}>{pilotProfile.phone}</a>
        <span>{pilotProfile.locationFull}</span>
        <a href={pilotProfile.linkedin}>LinkedIn</a>
      </address>
      <div className="cta-row">
        <button type="button" className="cta-btn" data-cursor="resume" onClick={onOpenResume}>
          Quick Resume
        </button>
        <a className="cta-btn ghost" data-cursor="cta" href={pilotProfile.resumeUrl} download>
          Download PDF Resume
        </a>
      </div>
      <p className="demo-flag">{DEMO_DATA_DISCLAIMER}</p>
    </div>
  );
}
