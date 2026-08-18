import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { flightState } from "../lib/flightState";

export function Runway() {
  const group = useRef<THREE.Group>(null);
  const dashes = useMemo(() => {
    const items: [number, number, number][] = [];
    for (let z = 10; z > -220; z -= 8) {
      items.push([0, 0.02, z]);
    }
    return items;
  }, []);

  useFrame(() => {
    if (!group.current) return;
    const visible = flightState.ground > 0.02;
    group.current.visible = visible;
    group.current.position.z = flightState.progress * -80;
    group.current.traverse((child) => {
      const mesh = child as THREE.Mesh;
      const material = mesh.material as THREE.MeshStandardMaterial | THREE.MeshBasicMaterial | undefined;
      if (material && "opacity" in material) {
        material.transparent = true;
        material.opacity = flightState.ground;
      }
    });
  });

  return (
    <group ref={group}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -80]}>
        <planeGeometry args={[28, 260]} />
        <meshStandardMaterial color="#1a1f24" transparent opacity={1} roughness={0.95} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, -80]}>
        <planeGeometry args={[18, 250]} />
        <meshStandardMaterial color="#2a3036" transparent opacity={0.95} roughness={0.9} />
      </mesh>
      <mesh position={[-8.6, 0.03, -80]}>
        <boxGeometry args={[0.18, 0.02, 250]} />
        <meshBasicMaterial color="#f4f1e4" />
      </mesh>
      <mesh position={[8.6, 0.03, -80]}>
        <boxGeometry args={[0.18, 0.02, 250]} />
        <meshBasicMaterial color="#f4f1e4" />
      </mesh>
      {dashes.map(([x, y, z]) => (
        <mesh key={z} position={[x, y, z]}>
          <boxGeometry args={[0.22, 0.03, 3.4]} />
          <meshBasicMaterial color="#f0ead2" />
        </mesh>
      ))}
      {Array.from({ length: 8 }).map((_, index) => (
        <mesh key={`threshold-${index}`} position={[-6 + index * 1.7, 0.03, 8]}>
          <boxGeometry args={[0.7, 0.02, 4]} />
          <meshBasicMaterial color="#f6f8fa" />
        </mesh>
      ))}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, -80]}>
        <planeGeometry args={[220, 320]} />
        <meshStandardMaterial color="#0d1a12" transparent opacity={0.9} />
      </mesh>
    </group>
  );
}
