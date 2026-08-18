/*
DEMO DATA ONLY

Aircraft specifications below are approximate editorial values
for cinematic comparison. Replace with verified type data before deployment.
*/

import { pilotProfile } from "./pilotProfile";

export const aircraftCatalog = {
  archer: {
    id: "archer",
    name: "Piper Archer",
    designation: "PA-28",
    type: "PA-28-181",
    engines: 1,
    engineType: "Piston",
    engineLabel: "1 Engine",
    seats: 4,
    seatsLabel: "4 Seats",
    cruise: "120 KT",
    cruiseLabel: "120 KT",
    mission: "Training Flights",
    era: "Then",
  },
  crj700: {
    id: "crj700",
    name: "CRJ-700",
    designation: "CL-65",
    type: "CRJ-700 / CRJ-900",
    engines: 2,
    engineType: "Turbofan",
    engineLabel: "2 Turbofans",
    seats: 70,
    seatsLabel: "70+ Passengers",
    cruise: "MACH .78",
    cruiseLabel: "MACH .78",
    mission: "Scheduled Airline Service",
    era: "Now",
  },
} as const;

export const comparisonBeats = [
  {
    from: aircraftCatalog.archer.engineLabel,
    to: aircraftCatalog.crj700.engineLabel,
  },
  {
    from: aircraftCatalog.archer.seatsLabel,
    to: aircraftCatalog.crj700.seatsLabel,
  },
  {
    from: aircraftCatalog.archer.cruiseLabel,
    to: aircraftCatalog.crj700.cruiseLabel,
  },
  {
    from: aircraftCatalog.archer.mission,
    to: aircraftCatalog.crj700.mission,
  },
] as const;

export function timeInAircraft(name: string): number {
  const match = pilotProfile.aircraftFlown.find((item) =>
    item.aircraft.toLowerCase().includes(name.toLowerCase()),
  );
  return match?.time ?? 0;
}
