import { useEffect, useRef } from "react";
import { subscribeFlight, type FlightState } from "../lib/flightState";

export function useFlightFrame(callback: (state: FlightState) => void): void {
  const callbackRef = useRef(callback);
  callbackRef.current = callback;

  useEffect(() => {
    return subscribeFlight((state) => {
      callbackRef.current(state);
    });
  }, []);
}
