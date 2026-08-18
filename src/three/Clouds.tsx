import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { flightState } from "../lib/flightState";
import type { QualitySettings } from "../lib/quality";

function makeCloudTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, 256, 256);
    for (let i = 0; i < 7; i += 1) {
      const x = 70 + Math.random() * 116;
      const y = 90 + Math.random() * 70;
      const r = 36 + Math.random() * 42;
      const gradient = ctx.createRadialGradient(x, y, 4, x, y, r);
      gradient.addColorStop(0, "rgba(255,255,255,0.85)");
      gradient.addColorStop(0.45, "rgba(236,244,250,0.35)");
      gradient.addColorStop(1, "rgba(236,244,250,0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 256, 256);
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

type CloudsProps = {
  quality: QualitySettings;
  reduced: boolean;
};

export function Clouds({ quality, reduced }: CloudsProps) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const count = reduced ? Math.min(12, quality.clouds) : quality.clouds;
  const texture = useMemo(() => makeCloudTexture(), []);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const seeds = useMemo(
    () =>
      Array.from({ length: count }, (_, index) => ({
        x: (index % 9) * 18 - 72 + (index * 13) % 11,
        y: 12 + (index * 17) % 140,
        z: -20 - ((index * 23) % 360),
        s: 8 + (index % 5) * 3.5,
        drift: 0.4 + (index % 7) * 0.08,
      })),
    [count],
  );

  useFrame(({ clock }) => {
    if (!mesh.current) return;
    const state = flightState;
    const visible = state.cloudDensity > 0.04;
    mesh.current.visible = visible;
    const material = mesh.current.material as THREE.MeshBasicMaterial;
    material.opacity = 0.18 + state.cloudDensity * 0.55 + state.imc * 0.25;
    const time = clock.elapsedTime;
    seeds.forEach((seed, index) => {
      dummy.position.set(
        seed.x + Math.sin(time * 0.03 * seed.drift + index) * 6,
        seed.y + state.camY * 0.15,
        seed.z + state.progress * -40 + (state.imc > 0.5 ? (time * 18) % 80 : 0),
      );
      const scale = seed.s * (1 + state.imc * 1.4);
      dummy.scale.set(scale, scale * 0.55, 1);
      dummy.updateMatrix();
      mesh.current?.setMatrixAt(index, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]} frustumCulled={false}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial
        map={texture}
        transparent
        depthWrite={false}
        color="#eef5fb"
        opacity={0.45}
        side={THREE.DoubleSide}
      />
    </instancedMesh>
  );
}
