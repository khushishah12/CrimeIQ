"use client";

export const INCIDENT_TYPES = [
  "phone_theft",
  "vehicle_theft",
  "cyber_fraud",
  "burglary",
  "financial_scam",
  "suspicious_activity",
] as const;

export type IncidentType = (typeof INCIDENT_TYPES)[number];

export interface Incident {
  id: string;
  type: IncidentType;
  district: string;
  city: string;
  lat: number;
  lng: number;
  date: string;
  time: string;
  description: string;
}

export const TYPE_LABELS: Record<IncidentType, string> = {
  phone_theft: "Phone Theft",
  vehicle_theft: "Vehicle Theft",
  cyber_fraud: "Cyber Fraud",
  burglary: "Burglary",
  financial_scam: "Financial Scam",
  suspicious_activity: "Suspicious Activity",
};

export const TYPE_COLORS: Record<IncidentType, string> = {
  phone_theft: "#4aefff",
  vehicle_theft: "#ffb84a",
  cyber_fraud: "#b44aff",
  burglary: "#ff7a45",
  financial_scam: "#ffd700",
  suspicious_activity: "#a855f7",
};

export const TYPE_SHAPES: Record<IncidentType, string> = {
  phone_theft: "circle",
  vehicle_theft: "diamond",
  cyber_fraud: "hexagon",
  burglary: "square",
  financial_scam: "triangle",
  suspicious_activity: "ring",
};

export const INCIDENTS: Incident[] = [
  { id: "INC-001", type: "phone_theft", district: "Bengaluru", city: "MG Road", lat: 12.975, lng: 77.606, date: "15 Jan 2026", time: "14:32", description: "Smartphone snatched near bus stop" },
  { id: "INC-002", type: "vehicle_theft", district: "Mysuru", city: "KRS Road", lat: 12.315, lng: 76.655, date: "15 Jan 2026", time: "09:15", description: "Two-wheeler taken from parking lot" },
  { id: "INC-003", type: "cyber_fraud", district: "Bengaluru", city: "Whitefield", lat: 12.970, lng: 77.750, date: "14 Jan 2026", time: "16:45", description: "Phishing attack on corporate network" },
  { id: "INC-004", type: "burglary", district: "Mangaluru", city: "Kodialbail", lat: 12.865, lng: 74.845, date: "14 Jan 2026", time: "22:10", description: "Shop break-in on main road" },
  { id: "INC-005", type: "financial_scam", district: "Belagavi", city: "Tilakwadi", lat: 15.855, lng: 74.505, date: "14 Jan 2026", time: "11:30", description: "Elderly resident targeted by investment fraud" },
  { id: "INC-006", type: "suspicious_activity", district: "Bengaluru", city: "Indiranagar", lat: 12.978, lng: 77.641, date: "13 Jan 2026", time: "23:05", description: "Unattended bag near metro station" },
  { id: "INC-007", type: "phone_theft", district: "Mangaluru", city: "Hampankatta", lat: 12.870, lng: 74.845, date: "13 Jan 2026", time: "18:20", description: "Phone pickpocketed in crowded market" },
  { id: "INC-008", type: "vehicle_theft", district: "Belagavi", city: "Shahapur", lat: 15.860, lng: 74.520, date: "13 Jan 2026", time: "07:45", description: "Motorcycle stolen from residential area" },
  { id: "INC-009", type: "cyber_fraud", district: "Mysuru", city: "Vijayanagar", lat: 12.318, lng: 76.640, date: "13 Jan 2026", time: "15:10", description: "Online shopping scam reported" },
  { id: "INC-010", type: "burglary", district: "Ballari", city: "Gandhi Nagar", lat: 15.150, lng: 76.935, date: "12 Jan 2026", time: "02:30", description: "House burglary while occupants asleep" },
  { id: "INC-011", type: "financial_scam", district: "Mysuru", city: "Hunsur Road", lat: 12.310, lng: 76.660, date: "12 Jan 2026", time: "12:00", description: "ATM card cloning incident" },
  { id: "INC-012", type: "phone_theft", district: "Kalaburagi", city: "Super Market", lat: 17.330, lng: 76.835, date: "12 Jan 2026", time: "17:40", description: "Phone stolen from auto-rickshaw" },
  { id: "INC-013", type: "suspicious_activity", district: "Mangaluru", city: "Panambur", lat: 12.945, lng: 74.810, date: "12 Jan 2026", time: "06:15", description: "Unknown vehicle circling port area" },
  { id: "INC-014", type: "vehicle_theft", district: "Hubballi", city: "Vidyagiri", lat: 15.370, lng: 75.140, date: "11 Jan 2026", time: "20:30", description: "Car stolen from temple parking" },
  { id: "INC-015", type: "cyber_fraud", district: "Kalaburagi", city: "Brilliant Bazar", lat: 17.325, lng: 76.830, date: "11 Jan 2026", time: "10:25", description: "Fake job offer online scam" },
  { id: "INC-016", type: "burglary", district: "Hassan", city: "Bus Stand Area", lat: 13.005, lng: 76.105, date: "11 Jan 2026", time: "04:00", description: "Cloth store break-in" },
  { id: "INC-017", type: "financial_scam", district: "Kalaburagi", city: "Shah Bazar", lat: 17.340, lng: 76.840, date: "10 Jan 2026", time: "14:50", description: "Credit card fraud at electronics shop" },
  { id: "INC-041", type: "burglary", district: "Davanagere", city: "P B Road", lat: 14.466, lng: 75.925, date: "10 Jan 2026", time: "03:00", description: "Electronics store burglary" },
  { id: "INC-042", type: "cyber_fraud", district: "Udupi", city: "Court Road", lat: 13.341, lng: 74.742, date: "09 Jan 2026", time: "14:10", description: "Online payment fraud at hotel" },
  { id: "INC-043", type: "suspicious_activity", district: "Tumakuru", city: "BH Road", lat: 13.340, lng: 77.100, date: "08 Jan 2026", time: "22:30", description: "Suspicious vehicle near industrial area" },
  { id: "INC-044", type: "vehicle_theft", district: "Vijayapura", city: "Station Road", lat: 16.830, lng: 75.710, date: "07 Jan 2026", time: "19:00", description: "SUV stolen from hotel parking" },
  { id: "INC-045", type: "financial_scam", district: "Raichur", city: "Gunj Road", lat: 16.200, lng: 77.350, date: "06 Jan 2026", time: "11:20", description: "Gold loan fraud at private financier" },
];

export const DISTRICT_CENTERS: Record<string, [number, number]> = {
  Belagavi: [15.855, 74.510],
  Hubballi: [15.370, 75.140],
  Kalaburagi: [17.330, 76.835],
  Shivamogga: [13.925, 75.575],
  Ballari: [15.150, 76.935],
  Davanagere: [14.466, 75.925],
  Mangaluru: [12.870, 74.845],
  Udupi: [13.341, 74.742],
  Hassan: [13.005, 76.105],
  Tumakuru: [13.340, 77.100],
  Mysuru: [12.315, 76.655],
  Bengaluru: [12.970, 77.590],
  Vijayapura: [16.830, 75.710],
  Raichur: [16.200, 77.350],
};
