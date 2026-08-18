import { useEffect, useState } from "react";

export function useViewport() {
  const [viewport, setViewport] = useState(() => {
    if (typeof window === "undefined") {
      return { width: 1440, height: 900, isMobile: false, isTouch: false };
    }
    return {
      width: window.innerWidth,
      height: window.innerHeight,
      isMobile: window.innerWidth < 820,
      isTouch: window.matchMedia("(pointer: coarse)").matches,
    };
  });

  useEffect(() => {
    const onResize = () => {
      setViewport({
        width: window.innerWidth,
        height: window.innerHeight,
        isMobile: window.innerWidth < 820,
        isTouch: window.matchMedia("(pointer: coarse)").matches,
      });
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return viewport;
}
