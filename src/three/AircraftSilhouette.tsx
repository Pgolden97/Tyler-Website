import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { flightState } from "../lib/flightState";
import { useFlightCurve } from "./curve";

export function AircraftSilhouette() {
  const group = useRef<THREE.Group>(null);
  const light = useRef<THREE.PointLight>(null);
  const curve = useFlightCurve();
  const point = useRef(new THREE.Vector3());
  const tangent = useRef(new THREE.Vector3());
  const look = useRef(new THREE.Vector3());

  useFrame(({ clock }) => {
    if (!group.current) return;
    const state = flightState;
    const visible = state.silhouette > 0.04;
    group.current.visible = visible;
    group.current.scale.setScalar(0.8 + state.silhouette * 0.7);
    curve.getPointAt(Math.min(0.98, Math.max(0.001, state.pathProgress)), point.current);
    curve.getTangentAt(Math.min(0.98, Math.max(0.001, state.pathProgress)), tangent.current);
    group.current.position.copy(point.current);
    look.current.copy(point.current).add(tangent.current);
    group.current.lookAt(look.current);
    if (light.current) {
      const blink = Math.sin(clock.elapsedTime * 6) > 0.15 ? 1 : 0.15;
      light.current.intensity = state.navLight * 2.8 * blink;
    }
  });

  return (
    <group ref={group}>
      <mesh rotation={[0, 0, 0]}>
        <boxGeometry args={[0.45, 0.28, 2.8]} />
        <meshStandardMaterial color="#0c1218" roughness={0.4} metalness={0.35} />
      </mesh>
      <mesh position={[0, 0, 0.1]}>
        <boxGeometry args={[2.6, 0.06, 0.55]} />
        <meshStandardMaterial color="#101820" roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.18, -1.15]}>
        <boxGeometry args={[0.08, 0.55, 0.4]} />
        <meshStandardMaterial color="#151c24" />
      </mesh>
      <mesh position={[0.2, 0.05, 1.35]}>
        <sphereGeometry args={[0.06, 8, 8]} />
        <meshBasicMaterial color="#ff3b30" />
      </mesh>
      <pointLight ref={light} color="#ff4d3d" distance={18} intensity={0} position={[0.3, 0.05, 1.4]} />
    </group>
  );
}
