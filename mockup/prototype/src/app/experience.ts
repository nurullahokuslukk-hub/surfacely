/**
 * Additive experience switch (TD-V2-MIG-01).
 * Aşama 06+: default / missing / v2 → V2 SITE_HOME. Explicit v1 → V1.
 */
export type ExperienceId = "v1" | "v2";

export function readExperience(search: string = window.location.search): ExperienceId {
  const value = new URLSearchParams(search).get("experience");
  if (value === "v1") return "v1";
  // Missing, "v2", or any unknown value → V2 (Aşama 06 default).
  return "v2";
}

/** Dev/debug: `?v2debug=showcase` keeps ComponentShowcase reachable. */
export function readV2DebugShowcase(search: string = window.location.search): boolean {
  return new URLSearchParams(search).get("v2debug") === "showcase";
}
