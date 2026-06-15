"use client";

import { useMemo } from "react";
import { INCIDENTS, TYPE_LABELS, TYPE_COLORS } from "./IncidentData";

const EVIDENCE_ITEMS: Record<string, string[]> = {
  phone_theft: ["CCTV still frame (suspect)", "IMEI tracking report", "Phone case DNA swab", "Last location ping data", "SIM card activity log", "Suspect phone tower dump"],
  vehicle_theft: ["Parking lot CCTV footage", "Tire tread cast", "Fingerprint lift — door handle", "GPS tracker signal log", "Owner identification papers", "Suspect vehicle description"],
  cyber_fraud: ["IP address trace report", "Email header analysis", "Bank transaction record", "Chat log export", "VPN connection log", "Malware analysis report"],
  burglary: ["Footprint cast (shoe size 9)", "Window glass fragment", "Tool mark impression", "Latent print card #1", "Jewelry inventory list", "Neighborhood surveillance"],
  financial_scam: ["Bank statement (last 30d)", "Signed cheque photocopy", "Call recording transcript", "Account activity log", "Identity verification docs", "Loan application form"],
  suspicious_activity: ["Field observation report", "Vehicle plate photo", "Wearable cam footage", "License plate lookup result", "Background check summary", "Phone metadata dump"],
};

const WITNESSES: Record<string, string[]> = {
  phone_theft: ["Sh. Ramesh K., eyewitness — saw suspect fleeing south on MG Road", "Smt. Lakshmi Devi, shop owner — heard victim's shout at ~14:30", "Kumar S., auto driver — observed suspect board bus #G-142"],
  vehicle_theft: ["Anita R., passersby — noted suspicious male near parking lot", "Prakash M., security guard — last saw vehicle at 08:50", "Deepa S., nearby vendor — heard engine start unusually fast"],
  cyber_fraud: ["IT admin Suresh — detected unusual outbound traffic at 16:30", "Neha K., finance team — received phishing email with fake invoice", "Ravi T., email security — traced spoofed domain registrar"],
  burglary: ["Sh. Venkatesh, neighbor — heard glass breaking around 02:00", "Smt. Geeta R., opposite resident — saw torch light at 02:15", "Watchman Narayan — observed rear gate ajar at 02:30"],
  financial_scam: ["Bank manager Sh. Gupta — flagged unusual withdrawal pattern", "Victim's daughter Priya — noticed missing documents from drawer", "Branch officer Meena K. — verified signature mismatch on cheque"],
  suspicious_activity: ["Constable Harish — first responder at scene at 23:10", "Tea stall vendor — reported unmarked vehicle circling since 22:00", "Night-shift worker Sameer — took photo of license plate"],
};

const SUSPECTS: Record<string, { name: string; age: string; description: string; knownRecord: string }[]> = {
  phone_theft: [{ name: "Unknown Male #1", age: "~20-25", description: "175cm, slim build, dark jacket, white sneakers", knownRecord: "None on file" }],
  vehicle_theft: [{ name: "Unknown Male #2", age: "~30-40", description: "Medium build, cap, dark shirt, carried backpack", knownRecord: "Possible link to INC-008 (Belagavi)" }],
  cyber_fraud: [{ name: "CyberCell ID: CF-2026-03", age: "—", description: "IP traced to Bengaluru-based VPN endpoint", knownRecord: "Linked to 3 similar complaints" }],
  burglary: [{ name: "Unknown Male #3", age: "~25-35", description: "Tall, agile, used rear window entry", knownRecord: "Modus operandi matches INC-004" }],
  financial_scam: [{ name: "Sh. Vikram M.", age: "45", description: "Claimed agent of 'Apex Investments', well-dressed, persuasive", knownRecord: "Previous complaint in 2024, case closed" }],
  suspicious_activity: [{ name: "Vehicle KL-05-AB-1423", age: "—", description: "White Maruti Swift, tinted windows", knownRecord: "Plate registered in Kerala, reported stolen 2025" }],
};

function randomItems(key: string, n: number): string[] {
  const pool = EVIDENCE_ITEMS[key] || EVIDENCE_ITEMS.phone_theft;
  return [...pool].sort(() => Math.random() - 0.5).slice(0, n);
}

export default function CaseFolder({ incidentIndex = 0, onClose }: { incidentIndex: number; onClose?: () => void }) {
  const inc = INCIDENTS[incidentIndex];
  if (!inc) return null;

  const crimeLabel = TYPE_LABELS[inc.type];
  const crimeColor = TYPE_COLORS[inc.type];
  const evidence = useMemo(() => randomItems(inc.type, 6), [inc.type]);
  const witnesses = useMemo(() => [...(WITNESSES[inc.type] || WITNESSES.phone_theft)].sort(() => Math.random() - 0.5).slice(0, 3), [inc.type]);
  const suspects = SUSPECTS[inc.type] || SUSPECTS.phone_theft;

  return (
    <div className="fixed inset-0" style={{ zIndex: 50, pointerEvents: "none", fontFamily: "system-ui, -apple-system, sans-serif" }}>
      {/* Deep desk background with wood grain */}
      <div className="absolute inset-0" style={{ background: "#080604" }} />
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 100% 80% at 50% 60%, rgba(18,14,10,0.98) 0%, #080604 100%),
            repeating-linear-gradient(87deg, transparent, transparent 3px, rgba(139,90,43,0.012) 3px, rgba(139,90,43,0.012) 4px),
            repeating-linear-gradient(177deg, transparent, transparent 5px, rgba(139,90,43,0.008) 5px, rgba(139,90,43,0.008) 6px)
          `,
        }}
      />

      {/* Cinematic lamp light — warm pool from upper-left */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 800px 500px at 30% 45%, rgba(255,200,120,0.05) 0%, rgba(255,180,80,0.015) 40%, transparent 70%),
            radial-gradient(ellipse 400px 300px at 60% 55%, rgba(255,160,60,0.02) 0%, transparent 60%),
            radial-gradient(ellipse 100% 100% at 50% 50%, transparent 30%, rgba(0,0,0,0.6) 100%)
          `,
        }}
      />

      {/* Close button */}
      <button
        onClick={() => onClose?.()}
        className="fixed top-6 right-6 z-60 flex items-center justify-center rounded-full transition-all duration-300 hover:scale-110 hover:bg-white/10"
        style={{
          width: 40, height: 40,
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.08)",
          backdropFilter: "blur(14px)",
          color: "rgba(255,255,255,0.35)",
          fontSize: 16,
          pointerEvents: "auto",
          cursor: "pointer",
        }}
      >
        ✕
      </button>

      {/* Main folder assembly */}
      <div className="absolute inset-0 flex items-center justify-center" style={{ pointerEvents: "auto" }}>
        <div className="relative" style={{ perspective: 1600, animation: "folder-rise 0.9s cubic-bezier(0.16,1,0.3,1) both" }}>
          <div className="relative" style={{ transform: "rotateX(3deg) rotateY(-1.5deg)", transformStyle: "preserve-3d" }}>
            {/* Drop shadow beneath folder */}
            <div
              className="absolute"
              style={{
                width: 780, height: 580,
                left: -390, top: -290,
                background: "radial-gradient(ellipse at 50% 100%, rgba(0,0,0,0.7) 0%, transparent 70%)",
                transform: "translateY(30px) scale(0.93)",
                filter: "blur(40px)",
                borderRadius: 20,
              }}
            />

            {/* === FOLDER BODY === */}
            <div
              className="relative"
              style={{
                width: 740,
                background: "linear-gradient(160deg, rgba(30,24,18,0.92), rgba(16,12,8,0.88))",
                border: "1px solid rgba(180,140,80,0.12)",
                borderRadius: 16,
                boxShadow: "0 40px 120px rgba(0,0,0,0.8), 0 0 60px rgba(180,140,80,0.04), inset 0 1px 0 rgba(255,255,255,0.02)",
                overflow: "visible",
              }}
            >
              {/* Folder tab */}
              <div
                className="absolute"
                style={{
                  top: -14, left: 48, width: 180, height: 28,
                  background: "linear-gradient(180deg, rgba(40,32,24,0.95), rgba(28,22,16,0.9))",
                  border: "1px solid rgba(180,140,80,0.1)",
                  borderBottom: "none",
                  borderRadius: "10px 10px 0 0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                }}
              >
                <span style={{ width: 5, height: 5, borderRadius: "50%", background: crimeColor, boxShadow: `0 0 8px ${crimeColor}aa` }} />
                <span style={{ fontSize: 9, color: "rgba(255,255,255,0.25)", fontFamily: "monospace", letterSpacing: "0.15em", textTransform: "uppercase" }}>
                  {inc.id}
                </span>
              </div>

              {/* Worn paper edges — multi-layer reveal */}
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="absolute"
                  style={{
                    left: 6 + i * 3,
                    top: 6 + i * 3,
                    right: 6 - i * 3,
                    bottom: 6 - i * 3,
                    borderRadius: 14,
                    border: "1px solid rgba(255,255,255,0.025)",
                    background: i === 3 ? "rgba(255,255,255,0.008)" : "transparent",
                    pointerEvents: "none",
                  }}
                />
              ))}

              {/* ===== CONTENT GRID ===== */}
              <div style={{ padding: "32px 36px 28px", position: "relative" }}>
                {/* CONFIDENTIAL stamp — large, faded */}
                <div className="absolute" style={{ top: 36, right: 40, transform: "rotate(-14deg)", opacity: 0.35, pointerEvents: "none" }}>
                  <div style={{
                    padding: "4px 14px",
                    border: "3px solid #dc2626",
                    borderRadius: 4,
                    background: "rgba(220,38,38,0.05)",
                  }}>
                    <span style={{ fontSize: 14, fontFamily: "monospace", fontWeight: 800, color: "#dc2626", letterSpacing: "0.15em" }}>
                      CONFIDENTIAL
                    </span>
                  </div>
                </div>

                {/* Row 1: Header + Classification */}
                <div className="flex items-start justify-between mb-5">
                  <div className="flex items-start gap-4">
                    <div
                      className="flex-shrink-0 rounded-full flex items-center justify-center"
                      style={{ width: 48, height: 48, background: `${crimeColor}12`, border: `1px solid ${crimeColor}25` }}
                    >
                      <span style={{ fontSize: 22, color: crimeColor, opacity: 0.6 }}>⟐</span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <span style={{ fontSize: 10, color: "rgba(255,255,255,0.2)", fontFamily: "monospace", letterSpacing: "0.1em" }}>
                          CASE FILE #{inc.id}
                        </span>
                        <span style={{ color: "rgba(255,255,255,0.1)", fontSize: 10 }}>·</span>
                        <span style={{
                          fontSize: 9,
                          color: `${crimeColor}cc`,
                          fontFamily: "monospace",
                          letterSpacing: "0.08em",
                          padding: "2px 8px",
                          borderRadius: 4,
                          background: `${crimeColor}12`,
                          border: `1px solid ${crimeColor}20`,
                        }}>
                          {crimeLabel.toUpperCase()}
                        </span>
                      </div>
                      <h2 style={{ fontSize: 20, color: "#ffffff", fontWeight: 600, lineHeight: 1.15, margin: 0 }}>
                        {inc.city}, {inc.district}
                      </h2>
                      <p style={{ fontSize: 11, color: "rgba(255,255,255,0.2)", fontFamily: "monospace", margin: "3px 0 0" }}>
                        Filed: {inc.date} · {inc.time} · Incident #: KA-{inc.id.replace("INC-", "")}-2026
                      </p>
                    </div>
                  </div>
                  {/* Classification badge */}
                  <div style={{
                    padding: "3px 10px",
                    borderRadius: 6,
                    background: "rgba(220,38,38,0.08)",
                    border: "1px solid rgba(220,38,38,0.15)",
                    fontSize: 9,
                    color: "rgba(220,38,38,0.6)",
                    fontFamily: "monospace",
                    letterSpacing: "0.1em",
                  }}>
                    TOP SECRET
                  </div>
                </div>

                {/* Row 2: Three-column detail — Incident Summary | Suspect Profile | Photo */}
                <div className="flex gap-4 mb-4">
                  {/* Incident Summary */}
                  <div className="flex-1" style={{ minWidth: 0 }}>
                    <div className="flex items-center gap-2 mb-2">
                      <span style={{ fontSize: 8, color: "rgba(255,255,255,0.15)", fontFamily: "monospace", letterSpacing: "0.12em" }}>INCIDENT SUMMARY</span>
                      <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.03)" }} />
                    </div>
                    <div style={{
                      padding: "10px 12px",
                      borderRadius: 8,
                      background: "rgba(255,255,255,0.02)",
                      border: "1px solid rgba(255,255,255,0.04)",
                      marginBottom: 10,
                    }}>
                      <p style={{ fontSize: 11.5, color: "rgba(255,255,255,0.5)", lineHeight: 1.55, margin: 0 }}>
                        {inc.description}
                      </p>
                      <div style={{ marginTop: 8, display: "flex", gap: 8, flexWrap: "wrap" }}>
                        <span style={{ fontSize: 9, color: "rgba(255,255,255,0.15)", fontFamily: "monospace", padding: "2px 6px", borderRadius: 4, background: "rgba(255,255,255,0.03)" }}>
                          Lat: {inc.lat.toFixed(3)}
                        </span>
                        <span style={{ fontSize: 9, color: "rgba(255,255,255,0.15)", fontFamily: "monospace", padding: "2px 6px", borderRadius: 4, background: "rgba(255,255,255,0.03)" }}>
                          Lng: {inc.lng.toFixed(3)}
                        </span>
                        <span style={{ fontSize: 9, color: "rgba(255,255,255,0.15)", fontFamily: "monospace", padding: "2px 6px", borderRadius: 4, background: "rgba(255,255,255,0.03)" }}>
                          Beat: {inc.district.substring(0, 4).toUpperCase()}-{(incidentIndex + 1) * 7}
                        </span>
                      </div>
                    </div>
                    {/* Handwritten investigator note */}
                    <div style={{
                      padding: "8px 12px",
                      borderRadius: 6,
                      background: "rgba(255,235,200,0.03)",
                      border: "1px solid rgba(255,235,200,0.06)",
                      borderLeft: `3px solid ${crimeColor}40`,
                    }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                        <span style={{ fontSize: 8, color: "rgba(255,235,200,0.2)", fontFamily: "monospace", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                          Investigator's Note
                        </span>
                        <span style={{ flex: 1, height: 1, background: "rgba(255,235,200,0.04)" }} />
                      </div>
                      <p style={{
                        fontSize: 11.5,
                        color: "rgba(255,235,200,0.45)",
                        lineHeight: 1.5,
                        margin: 0,
                        fontFamily: "'Brush Script MT', 'Segoe Script', cursive",
                        fontStyle: "italic",
                      }}>
                        {inc.type === "phone_theft" && "Preliminary CCTV suggests suspect familiar with bus routes. Check RTC depot cameras."}
                        {inc.type === "vehicle_theft" && "No forced entry — suspect may have used cloned key fob. Requesting dealership logs."}
                        {inc.type === "cyber_fraud" && "IP traces back to a VPN node. Coordinating with cyber cell for warrant."}
                        {inc.type === "burglary" && "Tool marks consistent with pry bar. Matching with INC-004 database."}
                        {inc.type === "financial_scam" && "Suspect used forged ID. Sending to forensic document analysis."}
                        {inc.type === "suspicious_activity" && "Vehicle plates returned stolen status. Coordinate with Kerala Police."}
                        {(!inc.type.startsWith("phone") && !inc.type.startsWith("vehicle") && !inc.type.startsWith("cyber") && !inc.type.startsWith("burglary") && !inc.type.startsWith("financial") && !inc.type.startsWith("suspicious")) && "Follow up with forensics for DNA analysis. Priority: high."}
                      </p>
                    </div>
                  </div>

                  {/* Suspect Profile */}
                  <div className="flex-1" style={{ minWidth: 0 }}>
                    <div className="flex items-center gap-2 mb-2">
                      <span style={{ fontSize: 8, color: "rgba(255,255,255,0.15)", fontFamily: "monospace", letterSpacing: "0.12em" }}>SUSPECT PROFILE</span>
                      <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.03)" }} />
                    </div>
                    <div style={{
                      padding: "10px 12px 12px",
                      borderRadius: 8,
                      background: "rgba(255,255,255,0.02)",
                      border: "1px solid rgba(255,255,255,0.04)",
                      marginBottom: 10,
                    }}>
                      {suspects.map((s, i) => (
                        <div key={i}>
                          <div className="flex items-center gap-2 mb-2">
                            <div style={{ width: 28, height: 28, borderRadius: "50%", background: `${crimeColor}15`, border: `1px solid ${crimeColor}25`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                              <span style={{ fontSize: 12, color: crimeColor, opacity: 0.5 }}>⟐</span>
                            </div>
                            <div>
                              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.65)", fontWeight: 500 }}>{s.name}</div>
                              {s.age !== "—" && <div style={{ fontSize: 9, color: "rgba(255,255,255,0.2)", fontFamily: "monospace" }}>Age: {s.age}</div>}
                            </div>
                          </div>
                          <div style={{ fontSize: 10.5, color: "rgba(255,255,255,0.4)", lineHeight: 1.5, marginBottom: 4 }}>
                            {s.description}
                          </div>
                          <div style={{
                            fontSize: 9,
                            color: "rgba(255,200,50,0.4)",
                            fontFamily: "monospace",
                            padding: "3px 8px",
                            borderRadius: 4,
                            background: "rgba(255,200,50,0.05)",
                            border: "1px solid rgba(255,200,50,0.08)",
                          }}>
                            Record: {s.knownRecord}
                          </div>
                        </div>
                      ))}
                    </div>
                    {/* Fingerprint visual */}
                    <div style={{
                      padding: "8px 12px",
                      borderRadius: 6,
                      background: "rgba(255,255,255,0.015)",
                      border: "1px solid rgba(255,255,255,0.03)",
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                    }}>
                      <div style={{ width: 32, height: 40, position: "relative", flexShrink: 0 }}>
                        <svg viewBox="0 0 24 30" width="32" height="40" style={{ opacity: 0.25 }}>
                          <path d="M12 2C8 2 5 5 5 9c0 2 .5 4 1.5 5.5C5 16 4 18 4 20c0 3 2 6 4 6" stroke="rgba(255,255,255,0.5)" strokeWidth="0.8" fill="none" />
                          <path d="M12 2c4 0 7 3 7 7 0 2-.5 4-1.5 5.5C19 16 20 18 20 20c0 3-2 6-4 6" stroke="rgba(255,255,255,0.5)" strokeWidth="0.8" fill="none" />
                          <path d="M8 26c1-2 2-4 2-6 0-2-1-4-2-6" stroke="rgba(255,255,255,0.3)" strokeWidth="0.6" fill="none" />
                          <path d="M16 26c-1-2-2-4-2-6 0-2 1-4 2-6" stroke="rgba(255,255,255,0.3)" strokeWidth="0.6" fill="none" />
                          <path d="M10 22c2-1 4-1 4-1M10 18c2-1 4-1 4-1" stroke="rgba(255,255,255,0.25)" strokeWidth="0.5" fill="none" />
                        </svg>
                      </div>
                      <div>
                        <span style={{ fontSize: 8, color: "rgba(255,255,255,0.15)", fontFamily: "monospace", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                          Fingerprint Evidence
                        </span>
                        <div style={{ fontSize: 9, color: "rgba(255,255,255,0.25)", fontFamily: "monospace", marginTop: 1 }}>
                          Latent print #FP-{inc.id}-A — Partial match in AFIS
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Evidence Photo */}
                  <div style={{ width: 130, flexShrink: 0 }}>
                    <div className="flex items-center gap-2 mb-2">
                      <span style={{ fontSize: 8, color: "rgba(255,255,255,0.15)", fontFamily: "monospace", letterSpacing: "0.12em" }}>PHOTO</span>
                      <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.03)" }} />
                    </div>
                    <div style={{
                      borderRadius: 8,
                      overflow: "hidden",
                      border: "1px solid rgba(255,255,255,0.06)",
                      position: "relative",
                      aspectRatio: "3/4",
                      background: `linear-gradient(135deg, ${crimeColor}08, ${crimeColor}03)`,
                    }}>
                      {/* Simulated crime scene photograph */}
                      <div style={{ position: "absolute", inset: 0, padding: 6 }}>
                        <div style={{
                          width: "100%",
                          height: "100%",
                          borderRadius: 4,
                          background: `
                            radial-gradient(ellipse at 40% 35%, rgba(60,60,80,0.3) 0%, transparent 60%),
                            radial-gradient(ellipse at 60% 70%, rgba(40,40,60,0.2) 0%, transparent 50%),
                            ${crimeColor}08
                          `,
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 4,
                        }}>
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" style={{ opacity: 0.2 }}>
                            <rect x="2" y="4" width="20" height="16" rx="2" stroke="rgba(255,255,255,0.5)" strokeWidth="1.2" />
                            <circle cx="12" cy="13" r="3" stroke="rgba(255,255,255,0.5)" strokeWidth="1.2" />
                            <path d="M2 9l4-4M22 9l-4-4" stroke="rgba(255,255,255,0.3)" strokeWidth="0.8" />
                          </svg>
                          <span style={{ fontSize: 7, color: "rgba(255,255,255,0.15)", fontFamily: "monospace", letterSpacing: "0.05em" }}>
                            EVID #{inc.id}
                          </span>
                        </div>
                      </div>
                      {/* Photo corner tabs */}
                      <div className="absolute" style={{ top: 4, left: 4, width: 16, height: 16, borderTop: "2px solid rgba(255,255,255,0.08)", borderLeft: "2px solid rgba(255,255,255,0.08)" }} />
                      <div className="absolute" style={{ top: 4, right: 4, width: 16, height: 16, borderTop: "2px solid rgba(255,255,255,0.08)", borderRight: "2px solid rgba(255,255,255,0.08)" }} />
                      {/* Evidence tag */}
                      <div className="absolute" style={{ bottom: 6, left: 6, right: 6 }}>
                        <div style={{
                          padding: "2px 6px",
                          borderRadius: 3,
                          background: "rgba(0,0,0,0.6)",
                          fontSize: 7,
                          color: "rgba(255,255,255,0.35)",
                          fontFamily: "monospace",
                          textAlign: "center",
                        }}>
                          Scene: {inc.city}
                        </div>
                      </div>
                    </div>
                    {/* Evidence tag dangling */}
                    <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 4, padding: "2px 6px" }}>
                      <div style={{ width: 2, height: 8, background: "rgba(255,255,255,0.06)", borderRadius: 1 }} />
                      <span style={{ fontSize: 7, color: "rgba(255,255,255,0.12)", fontFamily: "monospace", letterSpacing: "0.05em" }}>TAG: E-{inc.id.substring(4)}</span>
                    </div>
                  </div>
                </div>

                {/* Connection line highlight between sections */}
                <div style={{ position: "relative", marginBottom: 14 }}>
                  <div style={{
                    position: "absolute",
                    left: "15%",
                    right: "15%",
                    top: 0,
                    height: 1,
                    background: `linear-gradient(90deg, transparent, ${crimeColor}15, ${crimeColor}20, ${crimeColor}15, transparent)`,
                  }} />
                </div>

                {/* Row 3: Evidence Log + Forensics + Statement */}
                <div className="flex gap-4 mb-4">
                  {/* Evidence Log */}
                  <div style={{ flex: 1.2, minWidth: 0 }}>
                    <div className="flex items-center gap-2 mb-2">
                      <span style={{ fontSize: 8, color: "rgba(255,255,255,0.15)", fontFamily: "monospace", letterSpacing: "0.12em" }}>EVIDENCE LOG</span>
                      <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.03)" }} />
                      <span style={{ fontSize: 7, color: "rgba(255,255,255,0.1)", fontFamily: "monospace" }}>{evidence.length} items</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      {evidence.map((item, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-2"
                          style={{
                            padding: "5px 8px 5px 6px",
                            borderRadius: 5,
                            background: i === 0 ? `${crimeColor}06` : "transparent",
                            borderLeft: `2.5px solid ${i === 0 ? crimeColor : "rgba(255,255,255,0.04)"}`,
                          }}
                        >
                          <span style={{
                            fontSize: 7,
                            color: i === 0 ? crimeColor : "rgba(255,255,255,0.15)",
                            fontFamily: "monospace",
                            marginTop: 2,
                            flexShrink: 0,
                            fontWeight: i === 0 ? 600 : 400,
                          }}>
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span style={{ fontSize: 10, color: "rgba(255,255,255,0.45)", fontFamily: "monospace", lineHeight: 1.4 }}>
                            {item}
                          </span>
                          {/* Evidence tag */}
                          <span style={{
                            marginLeft: "auto",
                            fontSize: 6.5,
                            color: "rgba(255,255,255,0.08)",
                            fontFamily: "monospace",
                            padding: "0 4px",
                            flexShrink: 0,
                          }}>
                            EV-{String(i + 1).padStart(3, "0")}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Forensics + Witness */}
                  <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                    {/* Forensic Report */}
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span style={{ fontSize: 8, color: "rgba(255,255,255,0.15)", fontFamily: "monospace", letterSpacing: "0.12em" }}>FORENSIC REPORT</span>
                        <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.03)" }} />
                      </div>
                      <div style={{
                        padding: "8px 10px",
                        borderRadius: 6,
                        background: "rgba(255,255,255,0.015)",
                        border: "1px solid rgba(255,255,255,0.04)",
                      }}>
                        <div className="flex items-center gap-1.5 mb-1">
                          <span style={{ width: 3, height: 3, borderRadius: "50%", background: crimeColor, opacity: 0.5 }} />
                          <span style={{ fontSize: 9, color: "rgba(255,255,255,0.3)", fontFamily: "monospace" }}>
                            Lab Ref: FR-{inc.id.substring(4)}-2026
                          </span>
                        </div>
                        <div style={{ fontSize: 10, color: "rgba(255,255,255,0.35)", fontFamily: "monospace", lineHeight: 1.5 }}>
                          <div style={{ display: "flex", justifyContent: "space-between", padding: "1px 0" }}>
                            <span>DNA swab (item #01):</span>
                            <span style={{ color: "rgba(34,197,94,0.4)" }}>Processing</span>
                          </div>
                          <div style={{ display: "flex", justifyContent: "space-between", padding: "1px 0" }}>
                            <span>Fingerprint lift:</span>
                            <span style={{ color: "rgba(234,179,8,0.4)" }}>Partial match</span>
                          </div>
                          <div style={{ display: "flex", justifyContent: "space-between", padding: "1px 0" }}>
                            <span>Digital forensics:</span>
                            <span style={{ color: "rgba(59,130,246,0.4)" }}>In progress</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Witness Statement */}
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span style={{ fontSize: 8, color: "rgba(255,255,255,0.15)", fontFamily: "monospace", letterSpacing: "0.12em" }}>WITNESS STATEMENTS</span>
                        <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.03)" }} />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        {witnesses.map((w, i) => (
                          <div
                            key={i}
                            className="flex items-start gap-2"
                            style={{
                              padding: "4px 8px",
                              borderRadius: 4,
                              borderLeft: `2px solid ${i === 0 ? "#ffd700" : "rgba(255,255,255,0.03)"}`,
                              background: i === 0 ? "rgba(255,215,0,0.03)" : "transparent",
                            }}
                          >
                            <span style={{ fontSize: 7, color: i === 0 ? "#ffd700" : "rgba(255,255,255,0.12)", fontFamily: "monospace", marginTop: 2, flexShrink: 0 }}>
                              W{i + 1}
                            </span>
                            <span style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", fontFamily: "monospace", lineHeight: 1.4 }}>
                              {w}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  paddingTop: 12,
                  borderTop: "1px solid rgba(255,255,255,0.03)",
                }}>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1.5">
                      <span style={{ width: 4, height: 4, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 6px rgba(34,197,94,0.6)" }} />
                      <span style={{ fontSize: 9, color: "rgba(255,255,255,0.2)", fontFamily: "monospace" }}>Active Investigation</span>
                    </div>
                    <span style={{ fontSize: 9, color: "rgba(255,255,255,0.08)", fontFamily: "monospace" }}>
                      {`${14 + (incidentIndex % 6)} docs · ${evidence.length} evidence · ${witnesses.length} witnesses`}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span style={{ fontSize: 8, color: "rgba(255,255,255,0.1)", fontFamily: "monospace" }}>
                      Last updated: {inc.date}
                    </span>
                    <span style={{
                      fontSize: 8,
                      color: `${crimeColor}66`,
                      fontFamily: "monospace",
                      padding: "1px 6px",
                      borderRadius: 3,
                      background: `${crimeColor}10`,
                      border: `1px solid ${crimeColor}20`,
                    }}>
                      VER {incidentIndex % 4 + 2}.{incidentIndex % 3 + 1}
                    </span>
                  </div>
                </div>
              </div>

              {/* === DECORATIVE DETAILS === */}

              {/* Paper clip upper-right */}
              <div className="absolute" style={{ top: 52, right: 90, pointerEvents: "none" }}>
                <svg width="16" height="36" viewBox="0 0 16 36" style={{ opacity: 0.12 }}>
                  <path d="M3 34c-2-2-2-5 0-7l10-10c2-2 2-5 0-7s-5-2-7 0L2 16c-2 2-2 5 0 7" stroke="rgba(180,180,200,0.6)" strokeWidth="2" fill="none" strokeLinecap="round" />
                </svg>
              </div>

              {/* Sticky note — upper left corner of content */}
              <div
                className="absolute"
                style={{
                  top: 20,
                  left: 20,
                  width: 90,
                  padding: "6px 8px",
                  background: "rgba(255,235,150,0.06)",
                  border: "1px solid rgba(255,235,150,0.1)",
                  borderRadius: 4,
                  transform: "rotate(-4deg)",
                  pointerEvents: "none",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                }}
              >
                <p style={{
                  fontSize: 8,
                  color: "rgba(255,235,150,0.3)",
                  fontFamily: "'Brush Script MT', 'Segoe Script', cursive",
                  lineHeight: 1.4,
                  margin: 0,
                  fontStyle: "italic",
                }}>
                  Check tower dump for 14:30–15:00
                </p>
              </div>

              {/* Second sticky note */}
              <div
                className="absolute"
                style={{
                  bottom: 60,
                  left: 30,
                  width: 80,
                  padding: "5px 7px",
                  background: "rgba(255,150,100,0.04)",
                  border: "1px solid rgba(255,150,100,0.08)",
                  borderRadius: 3,
                  transform: "rotate(3deg)",
                  pointerEvents: "none",
                  boxShadow: "0 2px 6px rgba(0,0,0,0.12)",
                }}
              >
                <p style={{
                  fontSize: 7,
                  color: "rgba(255,150,100,0.25)",
                  fontFamily: "'Brush Script MT', 'Segoe Script', cursive",
                  lineHeight: 1.4,
                  margin: 0,
                  fontStyle: "italic",
                }}>
                  Cross-ref with INC-004
                </p>
              </div>

              {/* Coffee stain — bottom right */}
              <div className="absolute" style={{ bottom: 24, right: 30, pointerEvents: "none" }}>
                <div style={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  background: "radial-gradient(circle at 35% 35%, rgba(139,90,43,0.06) 0%, rgba(139,90,43,0.025) 35%, rgba(139,90,43,0.01) 60%, transparent 75%)",
                  transform: "rotate(20deg)",
                }} />
                {/* Secondary ring */}
                <div style={{
                  position: "absolute",
                  inset: -4,
                  borderRadius: "50%",
                  border: "1px solid rgba(139,90,43,0.04)",
                  transform: "rotate(-10deg)",
                }} />
              </div>

              {/* Worn edge marks — bottom-left corner */}
              <div className="absolute" style={{ bottom: 0, left: 0, width: 80, height: 2, pointerEvents: "none" }}>
                <div style={{ width: "100%", height: "100%", background: "linear-gradient(90deg, rgba(180,140,80,0.04), transparent)" }} />
              </div>
              <div className="absolute" style={{ bottom: 0, left: 0, width: 2, height: 50, pointerEvents: "none" }}>
                <div style={{ width: "100%", height: "100%", background: "linear-gradient(180deg, rgba(180,140,80,0.04), transparent)" }} />
              </div>

              {/* Fold crease marks */}
              <div className="absolute" style={{ top: "50%", left: 0, right: 0, height: 1, pointerEvents: "none" }}>
                <div style={{ width: "100%", height: "100%", background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.008), transparent)" }} />
              </div>

              {/* Depth of field blur edges */}
              <div className="absolute" style={{ inset: -4, borderRadius: 18, pointerEvents: "none", boxShadow: "inset 0 0 20px rgba(8,6,4,0.6)" }} />
            </div>
          </div>
        </div>
      </div>

      {/* Ambient foreground blur (shallow DOF) — blurred top/bottom edges */}
      <div className="fixed pointer-events-none" style={{
        left: 0, right: 0, top: 0, height: "8%",
        background: "linear-gradient(180deg, rgba(8,6,4,0.6) 0%, transparent 100%)",
        zIndex: 51,
      }} />
      <div className="fixed pointer-events-none" style={{
        left: 0, right: 0, bottom: 0, height: "8%",
        background: "linear-gradient(0deg, rgba(8,6,4,0.6) 0%, transparent 100%)",
        zIndex: 51,
      }} />

      <style>{`
        @keyframes folder-rise {
          0% { opacity: 0; transform: translateY(50px) scale(0.95); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
}
