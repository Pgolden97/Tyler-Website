import { Line } from "@react-three/drei";
import { useMemo } from "react";
import type { QualitySettings } from "../lib/quality";
import { useFlightCurve } from "./curve";

type FlightPathProps = {
  quality: QualitySettings;
};

export function FlightPath({ quality }: FlightPathProps) {
  const curve = useFlightCurve();
  const points = useMemo(() => curve.getPoints(quality.pathSegments), [curve, quality.pathSegments]);

  return (
    <group>
      <Line points={points} color="#8ea8bb" lineWidth={0.8} transparent opacity={0.22} />
      <Line points={points} color="#d7e4ee" lineWidth={1.4} transparent opacity={0.08} />
    </group>
  );
}
