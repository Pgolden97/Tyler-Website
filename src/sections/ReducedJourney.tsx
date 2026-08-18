import { DEMO_DATA_DISCLAIMER, pilotProfile } from "../data/pilotProfile";
import { AirlineExperience } from "./AirlineExperience";
import { AirlineTraining } from "./AirlineTraining";
import { ATPMilestone } from "./ATPMilestone";
import { Commercial } from "./Commercial";
import { Contact } from "./Contact";
import { CRJReveal } from "./CRJReveal";
import { ExperienceDashboard } from "./ExperienceDashboard";
import { FlightInstructor } from "./FlightInstructor";
import { Hero } from "./Hero";
import { HourBuilding } from "./HourBuilding";
import { Instrument } from "./Instrument";
import { Logbook } from "./Logbook";
import { MultiEngine } from "./MultiEngine";
import { PilotPhilosophy } from "./PilotPhilosophy";
import { PilotProfile } from "./PilotProfile";
import { PrivatePilot } from "./PrivatePilot";
import { Resume } from "./Resume";
import { StudentPilot } from "./StudentPilot";
import { TypeRating } from "./TypeRating";

type ReducedJourneyProps = {
  onOpenResume: () => void;
};

export function ReducedJourney({ onOpenResume }: ReducedJourneyProps) {
  return (
    <main className="reduced-journey">
      <img
        className="reduced-art"
        src="/assets/story/01-atp-archer.png"
        alt="Tyler Onorato in a Piper Archer at ATP Flight School, giving a thumbs-up from the cockpit."
      />
      <Hero />
      <StudentPilot />
      <PrivatePilot />
      <Instrument />
      <Commercial />
      <MultiEngine />
      <FlightInstructor />
      <HourBuilding />
      <Logbook />
      <ExperienceDashboard />
      <ATPMilestone />
      <AirlineTraining />
      <TypeRating />
      <AirlineExperience />
      <PilotProfile />
      <PilotPhilosophy />
      <img
        className="reduced-art"
        src="/assets/story/10-psa-crj700.png"
        alt="Tyler Onorato flying a PSA Airlines American Eagle CRJ-700 over Charlotte, North Carolina."
      />
      <CRJReveal onOpenResume={onOpenResume} />
      <Resume />
      <Contact onOpenResume={onOpenResume} />
      <p className="demo-flag">{DEMO_DATA_DISCLAIMER}</p>
      <p className="sr-only">{pilotProfile.name} professional pilot resume, reduced-motion version.</p>
    </main>
  );
}
