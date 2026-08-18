import { Line } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { pilotProfile } from "../data/pilotProfile";
import { flightState } from "../lib/flightState";

const nodeLayout: Record<string, [number, number, number]> = {
  CLT: [0, 0, 0],
  DCA: [8, 3, -18],
  PHL: [14, 4, -22],
  LGA: [18, 5, -16],
  BOS: [22, 6, -28],
  ORD: [-16, 4, -24],
  PIT: [6, 3, -12],
  RDU: [4, 1, 8],
  CHS: [6, 0, 16],
  GSP: [-2, 0.5, 10],
};

export function RouteNetwork() {
  const group = useRef<THREE.Group>(null);
  const airports = pilotProfile.airlineAirports;
  const points = useMemo(
    () => airports.map((code) => new THREE.Vector3(...(nodeLayout[code] ?? [0, 0, 0]))),
    [airports],
  );
  const routes = useMemo(() => {
    const hub = points[0];
    return points.slice(1).map((point) => [hub.clone(), point.clone()]);
  }, [points]);

  useFrame(() => {
    if (!group.current) return;
    const amount = flightState.routeNetwork;
    group.current.visible = amount > 0.04;
    group.current.position.set(flightState.camX, flightState.camY - 8, flightState.lookZ - 18);
    group.current.scale.setScalar(0.9 + amount * 0.4);
  });

  return (
    <group ref={group}>
      {routes.map((line, index) => (
        <Line
          key={`route-${index}`}
          points={line}
          color="#b9c9d6"
          lineWidth={0.7}
          transparent
          opacity={0.35}
        />
      ))}
      {points.map((point, index) => (
        <mesh key={airports[index]} position={point}>
          <sphereGeometry args={[0.35, 8, 8]} />
          <meshBasicMaterial color={index === 0 ? "#d4a04a" : "#e8eef3"} />
        </mesh>
      ))}
    </group>
  );
}
