import { useMemo } from "react";
import { getQualitySettings, type QualitySettings } from "../lib/quality";
import { useViewport } from "./useViewport";

export function useQuality(): QualitySettings {
  const { isMobile } = useViewport();
  return useMemo(() => {
    const requested = new URLSearchParams(window.location.search).get("quality");
    if (requested === "low" || requested === "balanced" || requested === "high") {
      return getQualitySettings(requested);
    }
    if (isMobile) return getQualitySettings("low");
    return getQualitySettings();
  }, [isMobile]);
}
