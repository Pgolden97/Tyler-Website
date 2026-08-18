import { useEffect, useState } from "react";
import { toggleMuted } from "../lib/audio";

export function SkipLink() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "m" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        toggleMuted();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <a
      className={open ? "skip-link is-visible" : "skip-link"}
      href="#resume-content"
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      Skip to resume
    </a>
  );
}
