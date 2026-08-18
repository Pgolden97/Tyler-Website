import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { waypoints } from "../data/careerStages";
import { flightState } from "../lib/flightState";
import { useFlightCurve } from "./curve";

export function Waypoints() {
  const curve = useFlightCurve();
  const group = useRef<THREE.Group>(null);
  const positions = useMemo(
    () => waypoints.map((waypoint) => curve.getPoint(waypoint.progress)),
    [curve],
  );

  useFrame(() => {
    if (!group.current) return;
    group.current.children.forEach((child, index) => {
      const active = flightState.progress >= waypoints[index].progress - 0.02;
      const scale = active ? 1.15 : 0.65;
      child.scale.setScalar(THREE.MathUtils.lerp(child.scale.x, scale, 0.08));
      const mesh = child as THREE.Mesh;
      const material = mesh.material as THREE.MeshBasicMaterial;
      material.opacity = active ? 0.9 : 0.28;
    });
  });

  return (
    <group ref={group}>
      {positions.map((position, index) => (
        <mesh key={waypoints[index].id} position={position}>
          <sphereGeometry args={[0.55, 10, 10]} />
          <meshBasicMaterial color="#dce7ef" transparent opacity={0.3} />
        </mesh>
      ))}
    </group>
  );
}
