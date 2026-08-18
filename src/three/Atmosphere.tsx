import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { flightState } from "../lib/flightState";

export function Atmosphere() {
  const { scene } = useThree();
  const color = useRef(new THREE.Color("#03070D"));
  const fog = useRef(new THREE.Fog("#03070D", 8, 80));
  const light = useRef<THREE.DirectionalLight>(null);
  const hemi = useRef<THREE.HemisphereLight>(null);

  useEffect(() => {
    scene.fog = fog.current;
    scene.background = color.current;
    return () => {
      scene.fog = null;
      scene.background = null;
    };
  }, [scene]);

  useFrame(() => {
    const state = flightState;
    color.current.setRGB(state.skyR, state.skyG, state.skyB);
    scene.background = color.current;
    fog.current.color.copy(color.current);
    fog.current.near = state.fogNear;
    fog.current.far = state.fogFar;
    scene.fog = fog.current;
    if (light.current) {
      light.current.intensity = 0.35 + state.sun * 1.4;
      light.current.position.set(40, 80 + state.camY * 0.2, 20);
    }
    if (hemi.current) {
      hemi.current.intensity = 0.15 + state.sun * 0.45;
      hemi.current.color.copy(color.current);
    }
  });

  return (
    <>
      <hemisphereLight ref={hemi} args={["#9ec9d8", "#07111C", 0.4]} />
      <directionalLight ref={light} position={[40, 80, 20]} intensity={1.2} color="#f4f1ea" />
      <ambientLight intensity={0.18} />
    </>
  );
}
