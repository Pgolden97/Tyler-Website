import { Chapter } from "../components/Chapter";
import { chapters } from "../data/careerStages";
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

type JourneyOverlayProps = {
  onOpenResume: () => void;
};

export function JourneyOverlay({ onOpenResume }: JourneyOverlayProps) {
  return (
    <div className="journey-overlay">
      <Chapter start={chapters.opening.start} end={chapters.atp.end} fade={0.006} className="chapter-hero">
        <Hero />
      </Chapter>
      <Chapter start={chapters.student.start} end={chapters.student.end}>
        <StudentPilot />
      </Chapter>
      <Chapter start={chapters.private.start} end={chapters.private.end}>
        <PrivatePilot />
      </Chapter>
      <Chapter start={chapters.instrument.start} end={chapters.instrument.end}>
        <Instrument />
      </Chapter>
      <Chapter start={chapters.commercial.start} end={chapters.commercial.end}>
        <Commercial />
      </Chapter>
      <Chapter start={chapters.multi.start} end={chapters.multi.end}>
        <MultiEngine />
      </Chapter>
      <Chapter start={chapters.instructor.start} end={chapters.instructor.end}>
        <FlightInstructor />
      </Chapter>
      <Chapter start={chapters.hours.start} end={chapters.hours.end}>
        <HourBuilding />
      </Chapter>
      <Chapter start={chapters.logbook.start} end={chapters.logbook.end}>
        <Logbook />
      </Chapter>
      <Chapter start={chapters.dashboard.start} end={chapters.dashboard.end}>
        <ExperienceDashboard />
      </Chapter>
      <Chapter start={chapters.atpCert.start} end={chapters.atpCert.end}>
        <ATPMilestone />
      </Chapter>
      <Chapter start={chapters.airlineWorld.start} end={chapters.training.end}>
        <AirlineTraining />
      </Chapter>
      <Chapter start={chapters.systems.start} end={chapters.typeRating.end}>
        <TypeRating />
      </Chapter>
      <Chapter start={chapters.operations.start} end={chapters.network.end}>
        <AirlineExperience />
      </Chapter>
      <Chapter start={chapters.profile.start} end={chapters.profile.end}>
        <PilotProfile />
      </Chapter>
      <Chapter start={chapters.philosophy.start} end={chapters.philosophy.end}>
        <PilotPhilosophy />
      </Chapter>
      <Chapter start={0.94} end={0.992} fade={0.006}>
        <CRJReveal onOpenResume={onOpenResume} />
      </Chapter>
      <Chapter start={0.984} end={1} fade={0.004} interactive className="chapter-resume">
        <Resume />
        <Contact onOpenResume={onOpenResume} />
      </Chapter>
    </div>
  );
}
