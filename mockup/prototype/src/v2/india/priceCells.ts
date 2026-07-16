import type { PriceCellId } from "../../app/market";

export interface IndiaPriceRow {
  oneTime: string;
  builder: string;
  studio: string;
}

const CELLS: Record<NonNullable<PriceCellId>, IndiaPriceRow> = {
  a: { oneTime: "₹499", builder: "₹999", studio: "₹4,999" },
  b: { oneTime: "₹999", builder: "₹1,499", studio: "₹7,999" },
  c: { oneTime: "₹1,499", builder: "₹2,499", studio: "₹11,999" },
};

export function resolvePriceCell(cell: PriceCellId): IndiaPriceRow | null {
  if (!cell) return null;
  return CELLS[cell];
}
