import { useRef } from "react";
import { useFlightFrame } from "../hooks/useFlightFrame";

const ARCHER = "/assets/story/01-atp-archer.png";
const CRJ = "/assets/story/10-psa-crj700.png";

export function StoryImages() {
  const archer = useRef<HTMLDivElement>(null);
  const crj = useRef<HTMLDivElement>(null);
  const imgA = useRef<HTMLImageElement>(null);
  const imgB = useRef<HTMLImageElement>(null);
  const cloudA = useRef<HTMLDivElement>(null);
  const cloudB = useRef<HTMLDivElement>(null);

  useFlightFrame((state) => {
    if (archer.current) {
      archer.current.style.opacity = String(state.archerOpacity);
      archer.current.style.visibility = state.archerOpacity > 0.02 ? "visible" : "hidden";
    }
    if (imgA.current) {
      const zoom = 1.04 + state.progress * 0.8;
      imgA.current.style.transform = `scale(${zoom}) translate3d(${state.progress * -8}px, ${state.progress * 12}px, 0)`;
    }
    if (crj.current) {
      crj.current.style.opacity = String(state.crjOpacity);
      crj.current.style.visibility = state.crjOpacity > 0.02 ? "visible" : "hidden";
    }
    if (imgB.current) {
      const local = Math.max(0, state.progress - 0.93);
      imgB.current.style.transform = `scale(${1.08 - local * 0.6}) translate3d(0, ${local * -20}px, 0)`;
    }
    if (cloudA.current) cloudA.current.style.opacity = String(Math.min(1, state.imc * 1.2));
    if (cloudB.current) {
      const rush = state.progress > 0.9 && state.progress < 0.94 ? (state.progress - 0.9) * 25 : 0;
      cloudB.current.style.transform = `translate3d(0, ${rush * 40}px, 0)`;
      cloudB.current.style.opacity = String(state.progress > 0.9 && state.progress < 0.945 ? 0.9 : 0);
    }
  });

  return (
    <>
      <div ref={archer} className="story-art story-art-archer">
        <img
          ref={imgA}
          src={ARCHER}
          alt="Tyler Onorato in a Piper Archer at ATP Flight School, giving a thumbs-up from the cockpit."
        />
        <div className="story-frame" />
      </div>
      <div ref={crj} className="story-art story-art-crj">
        <div className="story-city-depth" />
        <img
          ref={imgB}
          src={CRJ}
          alt="Tyler Onorato flying a PSA Airlines American Eagle CRJ-700 over Charlotte, North Carolina."
        />
        <div ref={cloudA} className="cloud-veil" />
        <div ref={cloudB} className="cloud-rush" />
      </div>
    </>
  );
}
