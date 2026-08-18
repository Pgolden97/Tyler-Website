import { useEffect, useRef, type RefObject } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { chapterScrollTarget, requestedChapter } from "../lib/debug";
import { evaluateJourney } from "../lib/flightState";

gsap.registerPlugin(ScrollTrigger);

type Options = {
  reduced: boolean;
  pausedRef: RefObject<boolean>;
};

export function useScrollJourney({ reduced, pausedRef }: Options): void {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (reduced) {
      const onScroll = () => {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        evaluateJourney(window.scrollY / max);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
      return () => window.removeEventListener("scroll", onScroll);
    }

    const track = document.getElementById("journey-track");
    if (!track) return;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      syncTouch: true,
      touchMultiplier: 1.15,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const ticker = (time: number) => {
      if (!pausedRef.current) {
        lenis.raf(time * 1000);
      }
    };
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    const trigger = ScrollTrigger.create({
      trigger: track,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.65,
      onUpdate: (self) => {
        evaluateJourney(self.progress);
      },
    });

    const chapter = requestedChapter();
    if (chapter) {
      const target = chapterScrollTarget(chapter, track.offsetHeight);
      requestAnimationFrame(() => {
        lenis.scrollTo(target, { immediate: true });
        evaluateJourney(target / Math.max(1, track.offsetHeight - window.innerHeight));
      });
    }

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      trigger.kill();
      gsap.ticker.remove(ticker);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reduced, pausedRef]);
}
