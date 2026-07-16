import { describe, expect, it } from "vitest";
import {
  isIndiaValidationMode,
  readMarket,
  readPriceCell,
} from "../../src/app/market";

describe("readMarket", () => {
  it("returns in only for market=in", () => {
    expect(readMarket("?experience=v2&market=in")).toBe("in");
  });

  it("returns null for missing or invalid market", () => {
    expect(readMarket("")).toBeNull();
    expect(readMarket("?experience=v2")).toBeNull();
    expect(readMarket("?market=IN")).toBe("in");
    expect(readMarket("?market=us")).toBeNull();
  });
});

describe("readPriceCell", () => {
  it("returns cell only inside India mode", () => {
    expect(readPriceCell("?experience=v2&market=in&priceCell=a")).toBe("a");
    expect(readPriceCell("?experience=v2&market=in&priceCell=b")).toBe("b");
    expect(readPriceCell("?experience=v2&market=in&priceCell=c")).toBe("c");
  });

  it("falls back safely outside India mode or for invalid values", () => {
    expect(readPriceCell("?priceCell=a")).toBeNull();
    expect(readPriceCell("?experience=v2&market=in&priceCell=d")).toBeNull();
    expect(readPriceCell("?experience=v2&market=in&priceCell=")).toBeNull();
  });
});

describe("isIndiaValidationMode", () => {
  it("matches readMarket === in", () => {
    expect(isIndiaValidationMode("?market=in")).toBe(true);
    expect(isIndiaValidationMode("?experience=v2")).toBe(false);
  });
});
