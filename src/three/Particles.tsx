import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { flightState } from "../lib/flightState";
import type { QualitySettings } from "../lib/quality";

type ParticlesProps = {
  quality: QualitySettings;
};

export function Particles({ quality }: ParticlesProps) {
  const points = useRef<THREE.Points>(null);
  const count = quality.particles;
  const positions = useMemo(() => {
    const data = new Float32Array(Math.max(count, 1) * 3);
    for (let i = 0; i < count; i += 1) {
      data[i * 3] = (Math.random() - 0.5) * 80;
      data[i * 3 + 1] = Math.random() * 90;
      data[i * 3 + 2] = -Math.random() * 200;
    }
    return data;
  }, [count]);

  useFrame((_, delta) => {
    if (!points.current || count === 0) return;
    const state = flightState;
    points.current.visible = state.altitude > 8000 && state.imc < 0.7;
    points.current.position.z -= delta * (8 + state.airspeed * 0.04);
    if (points.current.position.z < -40) points.current.position.z = 0;
    const material = points.current.material as THREE.PointsMaterial;
    material.opacity = 0.08 + state.progress * 0.12;
  });

  if (count === 0) return null;

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#e8eef4" size={0.12} transparent opacity={0.15} depthWrite={false} />
    </points>
  );
}
