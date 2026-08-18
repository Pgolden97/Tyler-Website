import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { AirspeedIndicator } from "./components/AirspeedIndicator";
import { AltitudeTape } from "./components/AltitudeTape";
import { CareerProgress } from "./components/CareerProgress";
import { CustomCursor } from "./components/CustomCursor";
import { DebugPanel } from "./components/DebugPanel";
import { FlightHUD } from "./components/FlightHUD";
import { InstrumentOverlay } from "./components/InstrumentOverlay";
import { LoadingScreen } from "./components/LoadingScreen";
import { Navigation } from "./components/Navigation";
import { QuickResume } from "./components/QuickResume";
import { SkipLink } from "./components/SkipLink";
import { SoundToggle } from "./components/SoundToggle";
import { StoryImages } from "./components/StoryImages";
import { useQuality } from "./hooks/useQuality";
import { useReducedMotion } from "./hooks/useReducedMotion";
import { useScrollJourney } from "./hooks/useScrollJourney";
import { useViewport } from "./hooks/useViewport";
import { journeyHeight } from "./lib/debug";
import { JourneyOverlay } from "./sections/JourneyOverlay";
import { ReducedJourney } from "./sections/ReducedJourney";

const World = lazy(() =>
  import("./three/World").then((module) => ({ default: module.World })),
);

function preloadImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => resolve();
    image.onerror = () => resolve();
    image.src = src;
  });
}

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

export default function App() {
  const reduced = useReducedMotion();
  const quality = useQuality();
  const { isMobile } = useViewport();
  const [resumeOpen, setResumeOpen] = useState(false);
  const [imagesReady, setImagesReady] = useState(false);
  const [worldReady, setWorldReady] = useState(false);
  const [webgl] = useState(() => (typeof window === "undefined" ? true : supportsWebGL()));
  const pausedRef = useRef(false);
  pausedRef.current = resumeOpen;

  const height = useMemo(() => journeyHeight(reduced, isMobile), [reduced, isMobile]);
  const ready = imagesReady && (worldReady || !webgl || reduced);

  useScrollJourney({ reduced, pausedRef });

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      preloadImage("/assets/story/01-atp-archer.png"),
      preloadImage("/assets/story/10-psa-crj700.png"),
      document.fonts ? document.fonts.ready : Promise.resolve(),
    ]).then(() => {
      if (!cancelled) setImagesReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!webgl || reduced) setWorldReady(true);
    const failsafe = window.setTimeout(() => setWorldReady(true), 5000);
    return () => window.clearTimeout(failsafe);
  }, [webgl, reduced]);

  return (
    <>
      <SkipLink />
      <LoadingScreen ready={ready} />
      <Navigation onOpenResume={() => setResumeOpen(true)} />
      <QuickResume open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <CustomCursor />
      <SoundToggle />
      <DebugPanel quality={quality.mode} />

      {reduced ? (
        <ReducedJourney onOpenResume={() => setResumeOpen(true)} />
      ) : (
        <>
          <div className="journey-stage" id="journey-stage">
            {webgl ? (
              <Suspense fallback={null}>
                <World quality={quality} reduced={reduced} onReady={() => setWorldReady(true)} />
              </Suspense>
            ) : (
              <div className="world-fallback" />
            )}
            <StoryImages />
            <InstrumentOverlay />
            <div className="vignette" />
            <FlightHUD />
            <AltitudeTape />
            <AirspeedIndicator />
            <CareerProgress />
            <JourneyOverlay onOpenResume={() => setResumeOpen(true)} />
          </div>
          <div id="journey-track" className="journey-track" style={{ height: `${height}vh` }} />
        </>
      )}
    </>
  );
}
