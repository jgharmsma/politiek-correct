import { Band, Verdeling } from "./types";

/** Deterministische generator (mulberry32), zodat elke berekening reproduceerbaar is. */
export function maakRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Driehoeksverdeling over laag, waarde, hoog. Ontbrekende grenzen = vaste waarde. */
export function trekBand(band: Band, rng: () => number): number {
  const mid = band.waarde;
  const lo = Math.min(band.laag ?? mid, mid, band.hoog ?? mid);
  const hi = Math.max(band.laag ?? mid, mid, band.hoog ?? mid);
  if (hi === lo) return mid;
  const u = rng();
  const f = (mid - lo) / (hi - lo);
  return u < f ? lo + Math.sqrt(u * (hi - lo) * (mid - lo)) : hi - Math.sqrt((1 - u) * (hi - lo) * (hi - mid));
}

export function percentiel(waarden: number[], p: number): number {
  const s = [...waarden].sort((a, b) => a - b);
  if (s.length === 0) return NaN;
  const idx = (s.length - 1) * p;
  const lo = Math.floor(idx);
  const hi = Math.ceil(idx);
  return s[lo] + (s[hi] - s[lo]) * (idx - lo);
}

export function verdeling(waarden: number[]): Verdeling {
  return { p10: percentiel(waarden, 0.1), p50: percentiel(waarden, 0.5), p90: percentiel(waarden, 0.9) };
}

export function mediaan(waarden: number[]): number {
  return percentiel(waarden, 0.5);
}
