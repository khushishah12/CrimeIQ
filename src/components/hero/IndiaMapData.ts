export interface OutlinePoint {
  x: number;
  z: number;
}

export interface StateBoundary {
  points: [number, number][];
  label: string;
}

export function pointInPolygon(px: number, pz: number, polygon: [number, number][]): boolean {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const xi = polygon[i][0], zi = polygon[i][1];
    const xj = polygon[j][0], zj = polygon[j][1];
    if ((zi > pz) !== (zj > pz) && px < ((xj - xi) * (pz - zi)) / (zj - zi) + xi) {
      inside = !inside;
    }
  }
  return inside;
}

export const INDIA_OUTLINE_RAW: [number, number][] = [
  [0.0, 10.0], [-0.3, 9.8], [-0.8, 9.3], [-1.3, 8.7], [-1.8, 8.2],
  [-2.2, 7.8], [-2.8, 7.2], [-3.2, 6.8], [-3.7, 6.2], [-4.0, 5.6],
  [-4.5, 5.0], [-5.0, 4.3], [-5.5, 3.6], [-5.8, 3.0], [-6.2, 2.3],
  [-6.5, 1.5], [-6.3, 0.8], [-6.0, 0.2], [-5.8, -0.3], [-5.5, -0.8],
  [-5.0, -1.5], [-4.5, -2.2], [-4.0, -3.0], [-3.5, -3.8], [-3.0, -4.5],
  [-2.5, -5.2], [-2.0, -6.0], [-1.5, -6.8], [-1.0, -7.5], [-0.5, -8.0],
  [0.0, -8.5], [0.5, -8.2], [1.0, -7.8], [1.5, -7.2], [2.0, -6.5],
  [2.3, -5.8], [2.6, -5.0], [2.9, -4.2], [3.2, -3.5], [3.5, -2.8],
  [3.7, -2.0], [3.9, -1.2], [4.0, -0.5], [4.2, 0.2], [4.3, 1.0],
  [4.5, 1.8], [4.6, 2.5], [4.8, 3.2], [5.0, 4.0], [5.2, 4.8],
  [5.0, 5.5], [4.7, 6.2], [4.3, 6.8], [3.8, 7.3], [3.2, 7.8],
  [2.5, 8.2], [1.8, 8.7], [1.2, 9.2], [0.6, 9.7], [0.0, 10.0],
];

const SCALE = 1.1;

export const INDIA_OUTLINE: [number, number][] = INDIA_OUTLINE_RAW.map(
  ([x, z]) => [x * SCALE, z * SCALE] as [number, number]
);

export const STATE_BOUNDARIES: StateBoundary[] = [
  {
    label: "Karnataka",
    points: [
      [-3.0, -3.8], [-2.5, -3.5], [-2.0, -4.2], [-1.5, -5.0], [-2.0, -5.5],
      [-2.8, -5.0], [-3.5, -4.5], [-4.0, -4.0], [-3.5, -3.2], [-3.0, -3.8],
    ],
  },
  {
    label: "Maharashtra",
    points: [
      [-4.0, -4.0], [-3.5, -4.5], [-2.8, -5.0], [-2.0, -5.5], [-1.5, -5.0],
      [-0.8, -4.5], [-0.5, -3.5], [-1.2, -2.5], [-2.0, -2.0], [-3.0, -1.8],
      [-4.0, -2.0], [-4.5, -2.5], [-5.0, -3.0], [-4.5, -3.5], [-4.0, -4.0],
    ],
  },
  {
    label: "Tamil Nadu",
    points: [
      [0.0, -5.5], [0.8, -5.0], [1.5, -5.5], [2.0, -6.0], [1.8, -6.8],
      [1.5, -7.2], [1.0, -7.8], [0.5, -8.2], [0.0, -8.5], [-0.5, -8.0],
      [-1.0, -7.5], [-1.5, -6.8], [-1.2, -6.2], [-0.8, -5.8], [0.0, -5.5],
    ],
  },
  {
    label: "Kerala",
    points: [
      [-1.5, -6.8], [-2.0, -6.0], [-2.5, -5.2], [-3.0, -4.5], [-2.8, -5.0],
      [-2.0, -5.5], [-1.5, -5.0], [-2.0, -5.5], [-2.0, -6.0], [-1.5, -6.8],
    ],
  },
  {
    label: "Andhra Pradesh",
    points: [
      [1.5, -5.0], [2.0, -4.5], [2.8, -4.0], [3.2, -3.5], [3.5, -2.8],
      [3.7, -2.0], [3.5, -1.5], [3.0, -2.0], [2.5, -2.8], [2.0, -3.5],
      [1.5, -4.2], [1.0, -4.8], [0.8, -5.0], [0.0, -5.5], [0.5, -5.8],
      [1.0, -5.5], [1.5, -5.0],
    ],
  },
  {
    label: "Gujarat",
    points: [
      [-5.8, 3.0], [-6.2, 2.3], [-6.5, 1.5], [-6.3, 0.8], [-6.0, 0.2],
      [-5.5, 0.5], [-5.0, 1.0], [-4.5, 1.8], [-4.0, 2.5], [-4.5, 3.0],
      [-5.0, 3.5], [-5.5, 3.6], [-5.8, 3.0],
    ],
  },
  {
    label: "Rajasthan",
    points: [
      [-4.5, 5.0], [-5.0, 4.3], [-5.5, 3.6], [-5.0, 3.5], [-4.5, 3.0],
      [-4.0, 2.5], [-3.5, 3.0], [-3.0, 3.8], [-2.5, 4.5], [-3.0, 5.2],
      [-3.5, 5.8], [-4.0, 5.6], [-4.5, 5.0],
    ],
  },
];

export function generateMapPositions(
  count: number
): { x: number; z: number; stateIndex: number }[] {
  const bbox = { minX: -6.8, maxX: 5.5, minZ: -8.8, maxZ: 10.3 };
  const width = bbox.maxX - bbox.minX;
  const height = bbox.maxZ - bbox.minZ;
  const positions: { x: number; z: number; stateIndex: number }[] = [];

  const statePolygons = STATE_BOUNDARIES.map((s) => s.points);

  for (let attempt = 0; attempt < count * 5 && positions.length < count; attempt++) {
    const px = bbox.minX + Math.random() * width;
    const pz = bbox.minZ + Math.random() * height;
    if (!pointInPolygon(px, pz, INDIA_OUTLINE)) continue;

    let stateIdx = -1;
    for (let s = 0; s < statePolygons.length; s++) {
      if (pointInPolygon(px, pz, statePolygons[s])) {
        stateIdx = s;
        break;
      }
    }

    positions.push({ x: px, z: pz, stateIndex: stateIdx });
  }

  while (positions.length < count) {
    const idx = Math.floor(Math.random() * INDIA_OUTLINE.length);
    const nextIdx = (idx + 1) % INDIA_OUTLINE.length;
    const t = Math.random();
    const px = INDIA_OUTLINE[idx][0] + (INDIA_OUTLINE[nextIdx][0] - INDIA_OUTLINE[idx][0]) * t;
    const pz = INDIA_OUTLINE[idx][1] + (INDIA_OUTLINE[nextIdx][1] - INDIA_OUTLINE[idx][1]) * t;
    positions.push({ x: px, z: pz, stateIndex: -1 });
  }

  const karnatakaIdx = STATE_BOUNDARIES.findIndex((s) => s.label === "Karnataka");
  const karnatakaDots = positions.filter((p) => p.stateIndex === karnatakaIdx).length;
  const extraNeeded = Math.floor(count * 0.15) - karnatakaDots;
  if (extraNeeded > 0) {
    const karnPoly = STATE_BOUNDARIES[karnatakaIdx].points;
    for (let i = 0; i < extraNeeded; i++) {
      const px = -2.0 + Math.random() * 2.0;
      const pz = -5.5 + Math.random() * 2.0;
      if (pointInPolygon(px, pz, karnPoly)) {
        positions.push({ x: px, z: pz, stateIndex: karnatakaIdx });
      }
    }
  }

  return positions;
}
