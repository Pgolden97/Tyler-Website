import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { flightState } from "../lib/flightState";

type CameraRigProps = {
  reduced: boolean;
};

export function CameraRig({ reduced }: CameraRigProps) {
  const look = useRef(new THREE.Vector3());
  const bank = useRef(0);

  useFrame(({ camera }, delta) => {
    const state = flightState;
    const lambda = reduced ? 18 : 3.2;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, state.camX, lambda, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, state.camY, lambda, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, state.camZ, lambda, delta);
    look.current.x = THREE.MathUtils.damp(look.current.x, state.lookX, lambda, delta);
    look.current.y = THREE.MathUtils.damp(look.current.y, state.lookY, lambda, delta);
    look.current.z = THREE.MathUtils.damp(look.current.z, state.lookZ, lambda, delta);
    camera.lookAt(look.current);
    bank.current = THREE.MathUtils.damp(bank.current, state.bank, lambda, delta);
    camera.rotation.z += bank.current;
    if ("fov" in camera) {
      const perspective = camera as THREE.PerspectiveCamera;
      perspective.fov = THREE.MathUtils.damp(perspective.fov, state.fov, lambda, delta);
      perspective.updateProjectionMatrix();
    }
  });

  return null;
}
