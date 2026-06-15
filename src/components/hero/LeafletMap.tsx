"use client";

import { useEffect, useRef, useMemo, useState } from "react";
import { motion } from "framer-motion";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { INCIDENTS, TYPE_COLORS, TYPE_LABELS } from "./IncidentData";

const INDIA_CENTER: [number, number] = [20.5937, 78.9629];
const KARNATAKA_CENTER: [number, number] = [15.3173, 75.7139];

const KARNATAKA_BOUNDARY: [number, number][] = [
  [15.8, 74.1], [15.0, 74.5], [13.9, 74.6], [13.2, 74.8], [12.6, 74.9],
  [12.2, 75.3], [11.9, 75.8], [11.7, 76.2], [11.9, 76.8], [12.2, 77.2],
  [12.6, 77.8], [13.0, 78.2], [13.7, 78.5], [14.5, 78.4], [15.2, 78.3],
  [15.8, 78.0], [16.5, 77.5], [17.0, 77.3], [17.5, 77.0], [18.0, 76.7],
  [18.5, 76.5], [18.0, 75.8], [17.5, 75.2], [17.0, 74.8], [16.5, 74.5],
  [15.8, 74.1],
];

const TYPE_ABBREV: Record<string, string> = {
  phone_theft: "PT", vehicle_theft: "VT", cyber_fraud: "CF",
  burglary: "BG", financial_scam: "FS", suspicious_activity: "SA",
};

const CITIES: [string, number, number][] = [
  ["Bengaluru", 12.97, 77.59], ["Mysuru", 12.31, 76.66],
  ["Mangaluru", 12.87, 74.85], ["Hubballi", 15.37, 75.14],
  ["Belagavi", 15.86, 74.51], ["Kalaburagi", 17.33, 76.84],
  ["Shivamogga", 13.93, 75.58], ["Davanagere", 14.47, 75.93],
  ["Hassan", 13.01, 76.10], ["Tumakuru", 13.34, 77.10],
  ["Udupi", 13.34, 74.74], ["Ballari", 15.15, 76.94],
  ["Vijayapura", 16.83, 75.71], ["Raichur", 16.20, 77.35],
];

function lerp(a: number, b: number, t: number) { return a + (b - a) * t; }

function generateVizMarkers(): { lat: number; lng: number; type: string; color: string; label: string; size: number }[] {
  const markers: { lat: number; lng: number; type: string; color: string; label: string; size: number }[] = [];

  // Karnataka bounding box approximate
  const MIN_LAT = 11.8, MAX_LAT = 18.3;
  const MIN_LNG = 74.2, MAX_LNG = 78.3;

  // Helper: is point roughly inside Karnataka (bounding box + simple polygon check)
  const insideKarnataka = (lat: number, lng: number) => {
    if (lat < MIN_LAT || lat > MAX_LAT || lng < MIN_LNG || lng > MAX_LNG) return false;
    return true;
  };

  const randInState = () => {
    for (let attempt = 0; attempt < 50; attempt++) {
      const lat = MIN_LAT + Math.random() * (MAX_LAT - MIN_LAT);
      const lng = MIN_LNG + Math.random() * (MAX_LNG - MIN_LNG);
      if (insideKarnataka(lat, lng)) return [lat, lng] as const;
    }
    return [MIN_LAT + Math.random() * (MAX_LAT - MIN_LAT), MIN_LNG + Math.random() * (MAX_LNG - MIN_LNG)] as const;
  };

  // Traffic markers — dense grid across the state (simulates road network)
  const trafficColors = ["#22c55e", "#eab308", "#ef4444", "#f97316", "#34d399"];
  for (let i = 0; i < 120; i++) {
    const [lat, lng] = randInState();
    markers.push({
      lat, lng,
      type: "traffic",
      color: trafficColors[Math.floor(Math.random() * trafficColors.length)],
      label: "Traffic",
      size: 3 + Math.random() * 3,
    });
  }

  // Density markers — city clusters + uniform fill
  CITIES.forEach(([name, clat, clng]) => {
    for (let i = 0; i < 8; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.random() * 0.35 + 0.02;
      markers.push({
        lat: clat + Math.cos(a) * r,
        lng: clng + Math.sin(a) * r,
        type: "density",
        color: "#f97316",
        label: "Density",
        size: 4 + Math.random() * 5,
      });
    }
  });
  for (let i = 0; i < 60; i++) {
    const [lat, lng] = randInState();
    markers.push({
      lat, lng, type: "density", color: "#f97316", label: "Density", size: 3 + Math.random() * 3,
    });
  }

  // Weather markers — coastal and western ghats bias
  for (let i = 0; i < 80; i++) {
    const lat = MIN_LAT + Math.random() * (MAX_LAT - MIN_LAT);
    const bias = 1 - (lat - MIN_LAT) / (MAX_LAT - MIN_LAT);
    const lng = MIN_LNG + Math.random() * (MAX_LNG - MIN_LNG) * (0.3 + bias * 0.4);
    if (insideKarnataka(lat, lng)) {
      markers.push({
        lat, lng, type: "weather", color: "#60a5fa", label: "Weather", size: 2 + Math.random() * 3,
      });
    }
  }

  // Infrastructure markers — uniform grid across state
  for (let i = 0; i < 90; i++) {
    const [lat, lng] = randInState();
    markers.push({
      lat, lng, type: "infrastructure", color: "#a855f7", label: "Infrastructure", size: 3 + Math.random() * 2,
    });
  }

  // Admin markers — border-like spread across state
  for (let i = 0; i < 70; i++) {
    const t = Math.random();
    const lat = MIN_LAT + t * (MAX_LAT - MIN_LAT);
    const lng = MIN_LNG + (1 - Math.abs(t - 0.5) * 1.2) * (MAX_LNG - MIN_LNG);
    if (insideKarnataka(lat, lng)) {
      markers.push({
        lat, lng, type: "admin", color: "#ffd700", label: "Admin", size: 3 + Math.random() * 2,
      });
    }
  }

  // Shuffle for visual variety
  for (let i = markers.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [markers[i], markers[j]] = [markers[j], markers[i]];
  }

  return markers;
}

const VIZ_MARKERS = generateVizMarkers();

export default function LeafletMap({ phase = 0, vizPhase = 0, cinemaPhase = 0, hidden = false, onIncidentClick }: { phase?: number; vizPhase?: number; cinemaPhase?: number; hidden?: boolean; onIncidentClick?: (index: number) => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const polygonRef = useRef<L.Polygon | null>(null);
  const glowRef = useRef<L.Polygon | null>(null);
  const markersOverlayRef = useRef<HTMLDivElement>(null);
  const vizOverlayRef = useRef<HTMLDivElement>(null);
  const [hintDismissed, setHintDismissed] = useState(false);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: INDIA_CENTER,
      zoom: 4,
      zoomControl: false,
      attributionControl: false,
      dragging: false,
      scrollWheelZoom: false,
      doubleClickZoom: false,
      touchZoom: false,
      keyboard: false,
      fadeAnimation: true,
      zoomAnimation: true,
    });

    L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
      maxZoom: 19,
    }).addTo(map);

    const glow = L.polygon(KARNATAKA_BOUNDARY, {
      color: "#ff7a45", weight: 6, opacity: 0.2, fill: false, interactive: false,
    }).addTo(map);
    glowRef.current = glow;

    const outline = L.polygon(KARNATAKA_BOUNDARY, {
      color: "#ffd700", weight: 2, opacity: 0.8, fill: false, interactive: false,
    }).addTo(map);
    polygonRef.current = outline;

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const overlay = markersOverlayRef.current;
    if (!map || !overlay) return;

    const p = Math.max(0, Math.min(1, phase));
    const plateauPhase = Math.max(0, (p - 0.35) / 0.65);
    const eased = 1 - Math.pow(1 - plateauPhase, 2);
    const zoom = 4 + eased * 3.2;
    const lat = INDIA_CENTER[0] + (KARNATAKA_CENTER[0] - INDIA_CENTER[0]) * eased;
    const lng = INDIA_CENTER[1] + (KARNATAKA_CENTER[1] - INDIA_CENTER[1]) * eased;

    map.setView([lat, lng], zoom, { animate: true, duration: 0.4, easeLinearity: 0.2 });

    const show = p > 0.55;
    overlay.style.display = show ? "block" : "none";
    if (!show) return;

    const point = (clat: number, clng: number) => map.latLngToContainerPoint([clat, clng]);
    const containerRect = containerRef.current?.getBoundingClientRect();
    if (!containerRect) return;

    const ox = containerRect.left;
    const oy = containerRect.top;

    overlay.innerHTML = "";
    const frag = document.createDocumentFragment();

    INCIDENTS.forEach((inc, i) => {
      const pt = point(inc.lat, inc.lng);
      const color = TYPE_COLORS[inc.type];
      const el = document.createElement("div");
      el.dataset.incidentIndex = String(i);
      el.className = "crime-marker";
      el.style.cssText = `position:fixed;left:${ox + pt.x}px;top:${oy + pt.y}px;width:32px;height:32px;margin:-16px 0 0 -16px;z-index:28;display:flex;align-items:center;justify-content:center;cursor:pointer;`;
      el.innerHTML = `<div style="width:22px;height:22px;border-radius:50%;background:${color};border:2.5px solid #ffffff;box-shadow:0 0 10px ${color}aa,0 0 24px ${color}44,0 2px 8px rgba(0,0,0,0.3);transition:transform 0.2s ease,box-shadow 0.2s ease;"></div>`;
      frag.appendChild(el);
    });

    overlay.appendChild(frag);
  }, [phase]);

  // Click delegation for crime markers
  useEffect(() => {
    const overlay = markersOverlayRef.current;
    if (!overlay) return;
    const handler = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest("[data-incident-index]") as HTMLElement | null;
      if (target) {
        const idx = parseInt(target.dataset.incidentIndex!, 10);
        setHintDismissed(true);
        onIncidentClick?.(idx);
      }
    };
    overlay.addEventListener("click", handler);
    return () => overlay.removeEventListener("click", handler);
  }, [onIncidentClick]);

  useEffect(() => {
    const map = mapRef.current;
    const overlay = vizOverlayRef.current;
    if (!map || !overlay) return;

    const vp = Math.max(0, Math.min(1, vizPhase));
    const show = vp > 0;
    overlay.style.display = show ? "block" : "none";
    if (!show) return;

    const point = (clat: number, clng: number) => map.latLngToContainerPoint([clat, clng]);
    const containerRect = containerRef.current?.getBoundingClientRect();
    if (!containerRect) return;
    const ox = containerRect.left;
    const oy = containerRect.top;

    const total = VIZ_MARKERS.length;
    const visibleCount = Math.min(Math.floor(vp * vp * total), total);

    overlay.innerHTML = "";
    const frag = document.createDocumentFragment();

    for (let i = 0; i < visibleCount; i++) {
      const m = VIZ_MARKERS[i];
      const pt = point(m.lat, m.lng);
      const s = m.size;
      const alpha = Math.min(1, (vp * vp * total - i) / 5 + 0.3);

      let shape = "";
      if (m.type === "traffic") {
        shape = `border-radius:2px;transform:rotate(${Math.random()*90}deg)`;
      } else if (m.type === "density") {
        shape = `border-radius:50%`;
      } else if (m.type === "weather") {
        shape = `border-radius:50%`;
      } else if (m.type === "infrastructure") {
        shape = `border-radius:2px`;
      } else if (m.type === "admin") {
        shape = `clip-path:polygon(50% 0%,100% 50%,50% 100%,0% 50%)`;
      }

      const el = document.createElement("div");
      el.style.cssText = `position:fixed;left:${ox+pt.x}px;top:${oy+pt.y}px;width:${s*2.5}px;height:${s*2.5}px;margin:-${s*1.25}px 0 0 -${s*1.25}px;pointer-events:none;z-index:29;${shape};background:${m.color};border:1.5px solid rgba(255,255,255,0.6);box-shadow:0 0 8px ${m.color}aa,0 0 20px ${m.color}44;opacity:${alpha*0.85};transition:opacity 0.2s ease;`;
      frag.appendChild(el);

      if (i % 5 === 0) {
        const glow = document.createElement("div");
        const gs = s * 6;
        glow.style.cssText = `position:fixed;left:${ox+pt.x}px;top:${oy+pt.y}px;width:${gs}px;height:${gs}px;margin:-${gs/2}px 0 0 -${gs/2}px;pointer-events:none;z-index:28;border-radius:50%;background:radial-gradient(circle,${m.color}22 0%,transparent 70%);opacity:${alpha*0.4};`;
        frag.appendChild(glow);
      }
    }

    overlay.appendChild(frag);
  }, [vizPhase]);

  const prevCinemaRef = useRef(0);
  useEffect(() => {
    const overlay = markersOverlayRef.current;
    if (!overlay) return;
    const markers = overlay.querySelectorAll("div");
    const prev = prevCinemaRef.current;
    const pulseActive = cinemaPhase > 0.05 && cinemaPhase < 0.5;
    const dimActive = cinemaPhase > 0.5;

    if (pulseActive && (prev <= 0.05 || prev >= 0.5)) {
      markers.forEach((el, i) => {
        const delay = i * 30;
        el.style.transition = "transform 0.15s ease, box-shadow 0.15s ease";
        el.style.transform = "scale(1.3)";
        el.style.boxShadow = "0 0 30px rgba(255,215,0,0.8), 0 0 60px rgba(255,215,0,0.4)";
        setTimeout(() => {
          el.style.transform = "scale(1)";
          el.style.boxShadow = "";
        }, 200 + delay);
      });
    }
    if (dimActive && prev <= 0.5) {
      markers.forEach((el) => {
        el.style.transition = "all 0.8s cubic-bezier(0.16,1,0.3,1)";
        el.style.opacity = "0.4";
        el.style.transform = "scale(0.7)";
        el.style.filter = "saturate(0.5)";
      });
    }
    prevCinemaRef.current = cinemaPhase;
  }, [cinemaPhase]);

  const vp = Math.max(0, Math.min(1, vizPhase));
  const mapOpacity = (() => {
    const base = Math.max(0, Math.min(1, (phase - 0.1) / 0.5)) * 0.5;
    const fadeOut = 1 - Math.max(0, Math.min(1, (phase - 0.7) / 0.3));
    const vizBoost = vp * 0.2;
    return Math.min(0.55, base * fadeOut + vizBoost);
  })();

  const legendOpacity = Math.max(0, Math.min(1, (phase - 0.5) / 0.3)) * (1 - Math.max(0, Math.min(1, (vp - 0.6) / 0.3)));
  const clickHintOpacity = Math.max(0, Math.min(1, (phase - 0.55) / 0.08)) * (1 - Math.max(0, Math.min(1, (phase - 0.68) / 0.07)));
  const vizInfoOpacity = Math.max(0, Math.min(1, (vp - 0.05) / 0.2));

  const vizTypes = useMemo(() => {
    const seen = new Map<string, { color: string; count: number }>();
    const count = Math.min(Math.floor(vp * vp * VIZ_MARKERS.length), VIZ_MARKERS.length);
    for (let i = 0; i < count; i++) {
      const m = VIZ_MARKERS[i];
      if (!seen.has(m.type)) seen.set(m.type, { color: m.color, count: 1 });
      else seen.get(m.type)!.count++;
    }
    return Array.from(seen.entries());
  }, [vp]);

  return (
    <>
      <div
        ref={containerRef}
        className="fixed inset-0 pointer-events-none"
        style={{ zIndex: 25, opacity: hidden ? 0 : mapOpacity, transition: "opacity 0.6s ease" }}
      />
      <div ref={markersOverlayRef} className="fixed inset-0" style={{ zIndex: 28, display: "none", opacity: hidden ? 0 : 1, transition: "opacity 0.6s ease" }} />
      <div ref={vizOverlayRef} className="fixed inset-0 pointer-events-none" style={{ zIndex: 29, display: "none", opacity: hidden ? 0 : 1, transition: "opacity 0.6s ease" }} />

      {vizInfoOpacity > 0 && (
        <div
          className="fixed z-35 pointer-events-none"
          style={{ left: 24, top: 80, opacity: vizInfoOpacity, transition: "opacity 0.4s ease" }}
        >
          <div
            className="flex flex-col gap-1.5 px-4 py-3 rounded-lg"
            style={{
              background: "rgba(0,0,0,0.7)",
              backdropFilter: "blur(16px) saturate(1.5)",
              WebkitBackdropFilter: "blur(16px) saturate(1.5)",
              border: "1px solid rgba(255,255,255,0.06)",
              minWidth: 160,
            }}
          >
            <div className="text-[9px] uppercase tracking-[0.15em] text-[rgba(255,255,255,0.4)] font-mono mb-1">
              Live Data Layers
            </div>
            {vizTypes.map(([type, { color, count }]) => (
              <div key={type} className="flex items-center gap-2">
                <div style={{ width: 8, height: 8, borderRadius: 2, background: color, boxShadow: `0 0 6px ${color}88` }} />
                <span className="text-[11px] text-white/60 font-medium capitalize">{type}</span>
                <span className="text-[9px] text-[rgba(255,255,255,0.2)] font-mono ml-auto">{count}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {clickHintOpacity > 0 && (
        <div
          className="fixed z-35 pointer-events-none"
          style={{
            bottom: "50%",
            left: "50%",
            transform: "translateX(-50%)",
            opacity: clickHintOpacity * (hintDismissed ? 0 : 1),
            transition: "opacity 0.3s ease",
          }}
        >
          <div className="flex flex-col items-center gap-1">
            <motion.div
              className="text-[10px] sm:text-xs font-mono tracking-[0.12em] uppercase px-4 py-2 rounded-full"
              style={{
                color: "rgba(255,255,255,0.4)",
                background: "rgba(0,0,0,0.6)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <span className="inline-flex items-center gap-2">
                <span style={{ color: "#ffd700", fontSize: 12 }}>✦</span>
                Click any marker to investigate
                <span style={{ color: "#ffd700", fontSize: 12 }}>✦</span>
              </span>
            </motion.div>
          </div>
        </div>
      )}

      {legendOpacity > 0 && !hidden && (
        <div
          className="fixed z-30 pointer-events-none"
          style={{ bottom: 32, right: 32, opacity: legendOpacity, transition: "opacity 0.5s ease" }}
        >
          <div
            className="flex flex-col gap-1 px-3 py-2.5 rounded-lg"
            style={{
              background: "rgba(0,0,0,0.75)",
              backdropFilter: "blur(16px) saturate(1.5)",
              WebkitBackdropFilter: "blur(16px) saturate(1.5)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <div className="text-[9px] uppercase tracking-[0.15em] text-[rgba(255,255,255,0.4)] font-mono mb-1.5">
              Crime Incidents
            </div>
            {(Object.keys(TYPE_LABELS) as Array<keyof typeof TYPE_LABELS>).map((type) => (
              <div key={type} className="flex items-center gap-2.5">
                <div
                  className="flex-shrink-0 flex items-center justify-center rounded-full text-white text-[8px] font-mono font-bold"
                  style={{ width: 16, height: 16, background: TYPE_COLORS[type], boxShadow: "0 0 6px " + TYPE_COLORS[type] + "88" }}
                >
                  {TYPE_ABBREV[type]}
                </div>
                <span className="text-[11px] text-white/70 font-medium leading-none">{TYPE_LABELS[type]}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
