"use client";

export interface DistrictBoundary {
  name: string;
  polygon: [number, number][];
  center: [number, number, number];
}

const RAW_KARNATAKA_BOUNDARY: [number, number][] = [
  [-3.0, -3.8], [-2.5, -3.5], [-2.0, -4.2], [-1.5, -5.0], [-2.0, -5.5],
  [-2.8, -5.0], [-3.5, -4.5], [-4.0, -4.0], [-3.5, -3.2], [-3.0, -3.8],
];

const SCALE_OUT = 1.4;
const Y_BASE = -0.5;

export const KARNATAKA_BOUNDARY: [number, number, number][] =
  RAW_KARNATAKA_BOUNDARY.map(
    ([x, z]) => [x * SCALE_OUT, Y_BASE, z * SCALE_OUT] as [number, number, number]
  );

const RAW_SEGMENTS: [[number, number, number], [number, number, number]][] = [
  [[-3.3, Y_BASE, -3.4], [-3.5, Y_BASE, -4.9]],
  [[-2.7, Y_BASE, -3.5], [-2.7, Y_BASE, -5.0]],
  [[-2.3, Y_BASE, -3.6], [-2.3, Y_BASE, -4.7]],
  [[-3.9, Y_BASE, -3.7], [-2.5, Y_BASE, -3.7]],
  [[-3.9, Y_BASE, -4.2], [-2.2, Y_BASE, -4.2]],
  [[-3.8, Y_BASE, -4.7], [-2.0, Y_BASE, -4.7]],
  [[-3.3, Y_BASE, -4.2], [-2.7, Y_BASE, -4.2]],
  [[-3.3, Y_BASE, -4.7], [-2.7, Y_BASE, -4.7]],
  [[-2.8, Y_BASE, -5.0], [-2.0, Y_BASE, -5.0]],
  [[-1.8, Y_BASE, -4.2], [-1.7, Y_BASE, -4.7]],
  [[-3.8, Y_BASE, -4.7], [-3.8, Y_BASE, -5.2]],
];

const toScaled_3 = (p: [number, number, number]): [number, number, number] =>
  [p[0] * SCALE_OUT, p[1], p[2] * SCALE_OUT];

export const DISTRICT_BOUNDARY_SEGMENTS: [[number, number, number], [number, number, number]][] =
  RAW_SEGMENTS.map(([a, b]) => [toScaled_3(a), toScaled_3(b)]);

export const DISTRICT_SEGMENT_NAMES: string[] = [
  "Coastal", "Central", "Eastern",
  "North-Horiz", "Mid-Horiz", "South-Horiz",
  "Mid-West-Vert", "Mid-East-Vert", "BM-Split",
  "East-Edge", "Coastal-Bottom",
];

export const DISTRICTS: DistrictBoundary[] = [
  { name: "Belagavi", polygon: RAW_KARNATAKA_BOUNDARY, center: [-3.7 * SCALE_OUT, -0.2, -3.5 * SCALE_OUT] },
  { name: "Dharwad", polygon: RAW_KARNATAKA_BOUNDARY, center: [-3.0 * SCALE_OUT, -0.2, -3.55 * SCALE_OUT] },
  { name: "Kalaburagi", polygon: RAW_KARNATAKA_BOUNDARY, center: [-2.2 * SCALE_OUT, -0.2, -3.6 * SCALE_OUT] },
  { name: "Shivamogga", polygon: RAW_KARNATAKA_BOUNDARY, center: [-3.05 * SCALE_OUT, -0.2, -4.1 * SCALE_OUT] },
  { name: "Ballari", polygon: RAW_KARNATAKA_BOUNDARY, center: [-2.2 * SCALE_OUT, -0.2, -4.2 * SCALE_OUT] },
  { name: "Mangaluru", polygon: RAW_KARNATAKA_BOUNDARY, center: [-3.45 * SCALE_OUT, -0.2, -4.85 * SCALE_OUT] },
  { name: "Hassan", polygon: RAW_KARNATAKA_BOUNDARY, center: [-2.9 * SCALE_OUT, -0.2, -4.6 * SCALE_OUT] },
  { name: "Tumakuru", polygon: RAW_KARNATAKA_BOUNDARY, center: [-2.15 * SCALE_OUT, -0.2, -4.65 * SCALE_OUT] },
  { name: "Mysuru", polygon: RAW_KARNATAKA_BOUNDARY, center: [-2.6 * SCALE_OUT, -0.2, -5.2 * SCALE_OUT] },
  { name: "Bengaluru", polygon: RAW_KARNATAKA_BOUNDARY, center: [-1.95 * SCALE_OUT, -0.2, -5.0 * SCALE_OUT] },
  { name: "Uttara Kannada", polygon: RAW_KARNATAKA_BOUNDARY, center: [-3.85 * SCALE_OUT, -0.2, -4.1 * SCALE_OUT] },
  { name: "Kodagu", polygon: RAW_KARNATAKA_BOUNDARY, center: [-3.15 * SCALE_OUT, -0.2, -4.8 * SCALE_OUT] },
];

export function pointInKarnataka(px: number, pz: number): boolean {
  let inside = false;
  const poly = RAW_KARNATAKA_BOUNDARY;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0] * SCALE_OUT, zi = poly[i][1] * SCALE_OUT;
    const xj = poly[j][0] * SCALE_OUT, zj = poly[j][1] * SCALE_OUT;
    if ((zi > pz) !== (zj > pz) && px < ((xj - xi) * (pz - zi)) / (zj - zi) + xi) {
      inside = !inside;
    }
  }
  return inside;
}
