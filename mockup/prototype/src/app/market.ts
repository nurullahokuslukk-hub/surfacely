/**
 * Isolated India validation market selector (TASK-023).
 * Default behaviour unchanged when market param is absent or invalid.
 */
export type MarketId = "in" | null;
export type PriceCellId = "a" | "b" | "c" | null;

export function readMarket(search: string = window.location.search): MarketId {
  const value = new URLSearchParams(search).get("market")?.toLowerCase();
  return value === "in" ? "in" : null;
}

export function readPriceCell(search: string = window.location.search): PriceCellId {
  const market = readMarket(search);
  if (market !== "in") return null;
  const value = new URLSearchParams(search).get("priceCell")?.toLowerCase();
  if (value === "a" || value === "b" || value === "c") return value;
  return null;
}

export function isIndiaValidationMode(search: string = window.location.search): boolean {
  return readMarket(search) === "in";
}
