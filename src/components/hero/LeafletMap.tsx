"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const INDIA_CENTER: [number, number] = [20.5937, 78.9629];
const KARNATAKA_CENTER: [number, number] = [15.3173, 75.7139];

const KARNATAKA_BOUNDARY: [number, number][] = [
  [15.8, 74.1],
  [15.0, 74.5],
  [13.9, 74.6],
  [13.2, 74.8],
  [12.6, 74.9],
  [12.2, 75.3],
  [11.9, 75.8],
  [11.7, 76.2],
  [11.9, 76.8],
  [12.2, 77.2],
  [12.6, 77.8],
  [13.0, 78.2],
  [13.7, 78.5],
  [14.5, 78.4],
  [15.2, 78.3],
  [15.8, 78.0],
  [16.5, 77.5],
  [17.0, 77.3],
  [17.5, 77.0],
  [18.0, 76.7],
  [18.5, 76.5],
  [18.0, 75.8],
  [17.5, 75.2],
  [17.0, 74.8],
  [16.5, 74.5],
  [15.8, 74.1],
];

export default function LeafletMap({ phase = 0 }: { phase?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const polygonRef = useRef<L.Polygon | null>(null);
  const glowRef = useRef<L.Polygon | null>(null);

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
      color: "#ff7a45",
      weight: 6,
      opacity: 0.2,
      fill: false,
      interactive: false,
    }).addTo(map);
    glowRef.current = glow;

    const outline = L.polygon(KARNATAKA_BOUNDARY, {
      color: "#ffd700",
      weight: 2,
      opacity: 0.8,
      fill: false,
      interactive: false,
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
    if (!map) return;

    const p = Math.max(0, Math.min(1, phase));
    const plateauPhase = Math.max(0, (p - 0.35) / 0.65);
    const eased = 1 - Math.pow(1 - plateauPhase, 2);
    const zoom = 4 + eased * 7;
    const lat = INDIA_CENTER[0] + (KARNATAKA_CENTER[0] - INDIA_CENTER[0]) * eased;
    const lng = INDIA_CENTER[1] + (KARNATAKA_CENTER[1] - INDIA_CENTER[1]) * eased;

    map.setView([lat, lng], zoom, { animate: true, duration: 0.4, easeLinearity: 0.2 });
  }, [phase]);

  const opacity = Math.max(0, Math.min(1, (phase - 0.1) / 0.5)) * 0.55 * (1 - Math.max(0, Math.min(1, (phase - 0.65) / 0.35)));

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 25, opacity, transition: "opacity 0.5s ease" }}
    />
  );
}
