import { useMemo } from "react";
import * as THREE from "three";

export function createFlightCurve(): THREE.CatmullRomCurve3 {
  return new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(0, 1.2, 8),
      new THREE.Vector3(0, 1.2, -20),
      new THREE.Vector3(2, 8, -40),
      new THREE.Vector3(-4, 22, -70),
      new THREE.Vector3(6, 36, -110),
      new THREE.Vector3(-8, 52, -150),
      new THREE.Vector3(10, 68, -190),
      new THREE.Vector3(-6, 82, -230),
      new THREE.Vector3(4, 96, -270),
      new THREE.Vector3(-2, 118, -310),
      new THREE.Vector3(0, 140, -350),
      new THREE.Vector3(8, 150, -390),
    ],
    false,
    "catmullrom",
    0.35,
  );
}

export function useFlightCurve(): THREE.CatmullRomCurve3 {
  return useMemo(() => createFlightCurve(), []);
}
