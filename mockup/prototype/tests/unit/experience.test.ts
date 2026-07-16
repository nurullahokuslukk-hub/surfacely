import { describe, expect, it } from "vitest";
import { readExperience, readV2DebugShowcase } from "../../src/app/experience";

describe("readExperience", () => {
  it("returns v2 when search is empty (default)", () => {
    expect(readExperience("")).toBe("v2");
  });

  it("returns v2 when experience param is missing", () => {
    expect(readExperience("?locale=hi")).toBe("v2");
  });

  it("returns v1 only for explicit experience=v1", () => {
    expect(readExperience("?experience=v1")).toBe("v1");
  });

  it("returns v2 for experience=v2", () => {
    expect(readExperience("?experience=v2")).toBe("v2");
  });

  it("returns v2 for unknown experience values", () => {
    expect(readExperience("?experience=unknown")).toBe("v2");
    expect(readExperience("?experience=v3")).toBe("v2");
  });
});

describe("readV2DebugShowcase", () => {
  it("returns true only for v2debug=showcase", () => {
    expect(readV2DebugShowcase("?v2debug=showcase")).toBe(true);
    expect(readV2DebugShowcase("")).toBe(false);
    expect(readV2DebugShowcase("?v2debug=other")).toBe(false);
  });
});
