import { useEffect, useState } from "react";

/**
 * Viewport min-width gate — no user-agent sniffing (93_DESKTOP_SCOPE_AMENDMENT).
 */
export function useMinWidth(minPx = 1024): boolean {
  const query = `(min-width: ${minPx}px)`;
  const [matches, setMatches] = useState(() => {
    if (typeof window === "undefined") return true;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);
    onChange();
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}
