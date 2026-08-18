import { DEMO_DATA_DISCLAIMER, pilotProfile } from "../data/pilotProfile";
import { formatNumber } from "../lib/format";

const flightRows: { key: keyof typeof pilotProfile.flightTime; label: string }[] = [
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
  { key: "simulator", label: "Simulator" },
  { key: "part121", label: "Part 121" },
];

export function Resume() {
  return (
    <article id="resume-content" className="full-resume">
      <p className="kicker">Pilot Profile</p>
      <h2>{pilotProfile.name}</h2>
      <p className="chapter-sub">
        {pilotProfile.locationFull} · {pilotProfile.headline}
      </p>
      <p className="mono-line">
        {pilotProfile.certificates[0]} · {pilotProfile.medical} · {pilotProfile.typeRatings[0]} · {pilotProfile.currentAirline} · {pilotProfile.currentPosition}
      </p>
      <p className="demo-flag">{DEMO_DATA_DISCLAIMER}</p>

      <section>
        <h3>Flight Experience</h3>
        <dl className="resume-dl">
          {flightRows.map((row) => (
            <div key={row.key}>
              <dt>{row.label}</dt>
              <dd>{formatNumber(pilotProfile.flightTime[row.key])}</dd>
            </div>
          ))}
          <div>
            <dt>Landings</dt>
            <dd>{formatNumber(pilotProfile.landings.total)}</dd>
          </div>
          <div>
            <dt>Night Landings</dt>
            <dd>{formatNumber(pilotProfile.landings.night)}</dd>
          </div>
          <div>
            <dt>Instrument Approaches</dt>
            <dd>{formatNumber(pilotProfile.instrumentApproaches)}</dd>
          </div>
        </dl>
      </section>

      <section>
        <h3>Certificates</h3>
        <ul>
          {pilotProfile.certificates.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section>
        <h3>Type Ratings</h3>
        <ul>
          {pilotProfile.typeRatings.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section>
        <h3>Professional Experience</h3>
        {pilotProfile.experience.map((job) => (
          <div key={`${job.company}-${job.role}`} className="job">
            <h4>
              {job.role} · {job.company}
            </h4>
            <p className="mono-line">
              {job.aircraft} · {job.location} · {job.dates}
            </p>
            <p>{job.description}</p>
          </div>
        ))}
      </section>

      <section>
        <h3>Aircraft Flown</h3>
        <dl className="resume-dl">
          {pilotProfile.aircraftFlown.map((item) => (
            <div key={item.aircraft}>
              <dt>
                {item.aircraft}
                <small>{item.role}</small>
              </dt>
              <dd>{formatNumber(item.time)}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section>
        <h3>Education</h3>
        {pilotProfile.education.map((item) => (
          <div key={item.institution} className="job">
            <h4>
              {item.degree}, {item.field}
            </h4>
            <p className="mono-line">
              {item.institution} · {item.dates}
            </p>
          </div>
        ))}
      </section>

      <section>
        <h3>Aviation Skills</h3>
        <ul className="skill-tags">
          {pilotProfile.aviationSkills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </section>
    </article>
  );
}
