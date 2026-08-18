import { Line } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { flightState } from "../lib/flightState";
import { useFlightCurve } from "./curve";

export function StudentTrails() {
  const curve = useFlightCurve();
  const group = useRef<THREE.Group>(null);
  const branches = useMemo(() => {
    const origin = curve.getPoint(0.42);
    return Array.from({ length: 7 }, (_, index) => {
      const angle = (index - 3) * 0.22;
      return [
        origin,
        origin.clone().add(new THREE.Vector3(Math.sin(angle) * 18, 8 + index, -22)),
        origin.clone().add(new THREE.Vector3(Math.sin(angle) * 32, 16 + index * 1.4, -48)),
      ];
    });
  }, [curve]);

  useFrame(() => {
    if (!group.current) return;
    const show = flightState.progress > 0.4 && flightState.progress < 0.55;
    group.current.visible = show;
    const opacity = show ? Math.min(1, (flightState.progress - 0.4) * 8) : 0;
    group.current.children.forEach((child) => {
      const line = child as THREE.Object3D & { material?: THREE.Material };
      if (line.material && "opacity" in line.material) {
        (line.material as THREE.LineBasicMaterial).opacity = opacity * 0.45;
      }
    });
  });

  return (
    <group ref={group}>
      {branches.map((points, index) => (
        <Line
          key={index}
          points={points}
          color="#c5d6e4"
          transparent
          opacity={0.35}
          lineWidth={0.6}
        />
      ))}
    </group>
  );
}

export function TwinTrails() {
  const group = useRef<THREE.Group>(null);
  const pointsA = useMemo(
    () => [new THREE.Vector3(-1.2, 60, -80), new THREE.Vector3(-1.2, 68, -140), new THREE.Vector3(-1.2, 74, -190)],
    [],
  );
  const pointsB = useMemo(
    () => [new THREE.Vector3(1.2, 60, -80), new THREE.Vector3(1.2, 68, -140), new THREE.Vector3(1.2, 74, -190)],
    [],
  );

  useFrame(() => {
    if (!group.current) return;
    group.current.visible = flightState.progress > 0.3 && flightState.progress < 0.42;
  });

  return (
    <group ref={group}>
      <Line points={pointsA} color="#dfe7ee" transparent opacity={0.4} lineWidth={1.1} />
      <Line points={pointsB} color="#dfe7ee" transparent opacity={0.4} lineWidth={1.1} />
    </group>
  );
}
