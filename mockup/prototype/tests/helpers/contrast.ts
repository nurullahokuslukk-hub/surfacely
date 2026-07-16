export type Rgb = [number, number, number];

function parseRgbChannel(value: string): number {
  const n = Number.parseFloat(value.trim());
  if (value.trim().endsWith("%")) return Math.round((n / 100) * 255);
  return n;
}

/** Parse rgb()/rgba() or #hex into sRGB 0–255 channels. */
export function parseColor(color: string): Rgb | null {
  const trimmed = color.trim().toLowerCase();
  if (!trimmed || trimmed === "transparent") return null;

  const rgbMatch = trimmed.match(/^rgba?\(\s*([^)]+)\s*\)$/);
  if (rgbMatch) {
    const parts = rgbMatch[1].split(",").map((p) => p.trim());
    if (parts.length < 3) return null;
    const alpha = parts.length >= 4 ? Number.parseFloat(parts[3]) : 1;
    if (alpha === 0) return null;
    return [parseRgbChannel(parts[0]), parseRgbChannel(parts[1]), parseRgbChannel(parts[2])];
  }

  const hexMatch = trimmed.match(/^#([0-9a-f]{3,8})$/);
  if (hexMatch) {
    const hex = hexMatch[1];
    if (hex.length === 3) {
      return [
        Number.parseInt(hex[0] + hex[0], 16),
        Number.parseInt(hex[1] + hex[1], 16),
        Number.parseInt(hex[2] + hex[2], 16),
      ];
    }
    if (hex.length === 6) {
      return [
        Number.parseInt(hex.slice(0, 2), 16),
        Number.parseInt(hex.slice(2, 4), 16),
        Number.parseInt(hex.slice(4, 6), 16),
      ];
    }
  }

  return null;
}

export function relativeLuminance([r, g, b]: Rgb): number {
  const linear = [r, g, b].map((channel) => {
    const s = channel / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

export function contrastRatio(fg: Rgb, bg: Rgb): number {
  const l1 = relativeLuminance(fg);
  const l2 = relativeLuminance(bg);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function isTransparentBackground(color: string): boolean {
  const trimmed = color.trim().toLowerCase();
  if (trimmed === "transparent") return true;
  const rgba = trimmed.match(/^rgba\(\s*[\d.]+\s*,\s*[\d.]+\s*,\s*[\d.]+\s*,\s*([\d.]+)\s*\)$/);
  if (rgba && Number.parseFloat(rgba[1]) === 0) return true;
  return parseColor(color) === null;
}

export const WHITE: Rgb = [255, 255, 255];
