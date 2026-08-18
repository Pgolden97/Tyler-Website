import { Canvas } from "@react-three/fiber";
import { useEffect, useState } from "react";
import type { QualitySettings } from "../lib/quality";
import { AircraftSilhouette } from "./AircraftSilhouette";
import { Atmosphere } from "./Atmosphere";
import { CameraRig } from "./CameraRig";
import { Clouds } from "./Clouds";
import { TwinTrails, StudentTrails } from "./contrails";
import { FlightPath } from "./FlightPath";
import { Particles } from "./Particles";
import { RouteNetwork } from "./RouteNetwork";
import { Runway } from "./Runway";
import { Waypoints } from "./Waypoints";

type WorldProps = {
  quality: QualitySettings;
  reduced: boolean;
  onReady: () => void;
};

export function World({ quality, reduced, onReady }: WorldProps) {
  const [frameloop, setFrameloop] = useState<"always" | "never">("always");

  useEffect(() => {
    const onVisibility = () => {
      setFrameloop(document.hidden ? "never" : "always");
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  return (
    <div className="world-root" aria-hidden="true">
      <Canvas
        frameloop={frameloop}
        dpr={quality.dpr}
        gl={{
          antialias: quality.antialias,
          powerPreference: "high-performance",
          alpha: false,
          stencil: false,
        }}
        camera={{ position: [1.8, 1.7, 7.2], fov: 42, near: 0.1, far: 900 }}
        onCreated={() => onReady()}
      >
        <CameraRig reduced={reduced} />
        <Atmosphere />
        <Runway />
        <Clouds quality={quality} reduced={reduced} />
        <FlightPath quality={quality} />
        <Waypoints />
        <AircraftSilhouette />
        <RouteNetwork />
        <TwinTrails />
        <StudentTrails />
        <Particles quality={quality} />
      </Canvas>
    </div>
  );
}
