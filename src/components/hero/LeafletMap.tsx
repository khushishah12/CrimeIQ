"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const INDIA_CENTER: [number, number] = [20.5937, 78.9629];
const KARNATAKA_CENTER: [number, number] = [15.3173, 75.7139];

export default function LeafletMap({ phase = 0 }: { phase?: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);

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

    L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
      maxZoom: 19,
    }).addTo(map);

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
    const eased = 1 - Math.pow(1 - p, 2);
    const zoom = 4 + eased * 7;
    const lat = INDIA_CENTER[0] + (KARNATAKA_CENTER[0] - INDIA_CENTER[0]) * eased;
    const lng = INDIA_CENTER[1] + (KARNATAKA_CENTER[1] - INDIA_CENTER[1]) * eased;

    map.setView([lat, lng], zoom, { animate: true, duration: 0.4, easeLinearity: 0.2 });
  }, [phase]);

  const opacity = Math.max(0, Math.min(1, (phase - 0.1) / 0.6)) * (1 - Math.max(0, Math.min(1, (phase - 0.85) / 0.15)));

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 25, opacity, transition: "opacity 0.5s ease" }}
    />
  );
}
