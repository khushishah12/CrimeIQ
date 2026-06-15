"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { CASE_RECORDS } from "./CaseData";

export default function CaseFolder({ incidentIndex = 0, onClose }: { incidentIndex?: number; onClose?: () => void }) {
  const [page, setPage] = useState(0);
  const [turning, setTurning] = useState(false);
  const [turnDir, setTurnDir] = useState<1 | -1>(1);
  const [closed, setClosed] = useState(false);
  const [closing, setClosing] = useState(false);

  const total = CASE_RECORDS.length;
  const record = CASE_RECORDS[page];
  const isLast = page === total - 1;

  const turnPage = useCallback((dir: 1 | -1) => {
    if (turning || closing) return;
    const next = page + dir;
    if (next < 0 || next > total) {
      if (dir === 1 && isLast) {
        // Start closing animation
        setClosing(true);
        setTimeout(() => setClosed(true), 1600);
        return;
      }
      return;
    }
    setTurnDir(dir);
    setTurning(true);
    setTimeout(() => {
      setPage(next);
      setTurning(false);
    }, 400);
  }, [page, turning, closing, isLast, total]);

  const reopen = () => {
    setClosed(false);
    setClosing(false);
    setPage(0);
    setTurning(false);
  };

  if (!record) return null;

  const c = record.typeColor;
  const content = (
    <>
      {/* Page header */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <span style={{ width: 5, height: 5, borderRadius: "50%", background: c, boxShadow: `0 0 8px ${c}cc` }} />
            <span style={{ fontSize: 9, color: "rgba(255,255,255,0.2)", fontFamily: "monospace", letterSpacing: "0.12em" }}>
              {record.caseNum}
            </span>
            <span style={{ fontSize: 9, color: "rgba(255,255,255,0.1)" }}>·</span>
            <span style={{ fontSize: 8, color: `${c}bb`, fontFamily: "monospace", padding: "1px 6px", borderRadius: 3, background: `${c}12`, border: `1px solid ${c}22` }}>
              {record.typeLabel.toUpperCase()}
            </span>
          </div>
          <h2 style={{ fontSize: 16, color: "#fff", fontWeight: 600, margin: 0 }}>{record.city}, {record.district}</h2>
          <p style={{ fontSize: 10, color: "rgba(255,255,255,0.18)", fontFamily: "monospace", margin: "1px 0 0" }}>
            {record.date} · {record.time} · {record.status}
          </p>
        </div>
        <div style={{ padding: "2px 8px", borderRadius: 4, background: "rgba(220,38,38,0.06)", border: "1px solid rgba(220,38,38,0.1)", fontSize: 8, color: "rgba(220,38,38,0.4)", fontFamily: "monospace" }}>
          CLASSIFIED
        </div>
      </div>

      {/* Summary + Photo row */}
      <div className="flex gap-3 mb-3">
        <div style={{ flex: 1 }}>
          <div style={{ padding: "7px 10px", borderRadius: 6, background: "rgba(255,255,255,0.015)", border: "1px solid rgba(255,255,255,0.04)", marginBottom: 6 }}>
            <span style={{ fontSize: 7, color: "rgba(255,255,255,0.12)", fontFamily: "monospace", letterSpacing: "0.1em" }}>INCIDENT SUMMARY</span>
            <p style={{ fontSize: 10.5, color: "rgba(255,255,255,0.5)", lineHeight: 1.5, margin: "3px 0 0" }}>{record.summary}</p>
          </div>
          {/* Suspect */}
          <div style={{ padding: "7px 10px", borderRadius: 6, background: "rgba(255,255,255,0.015)", border: "1px solid rgba(255,255,255,0.04)" }}>
            <div className="flex items-center gap-2 mb-1">
              <span style={{ fontSize: 7, color: "rgba(255,255,255,0.12)", fontFamily: "monospace", letterSpacing: "0.1em" }}>SUSPECT</span>
            </div>
            <div style={{ fontSize: 10.5, color: "rgba(255,255,255,0.5)", lineHeight: 1.4 }}>
              <strong style={{ color: `${c}aa` }}>{record.suspect.name}</strong>
              {record.suspect.age !== "—" && <span style={{ color: "rgba(255,255,255,0.25)" }}> · Age: {record.suspect.age}</span>}
              <div style={{ color: "rgba(255,255,255,0.35)", marginTop: 2 }}>{record.suspect.description}</div>
            </div>
          </div>
        </div>
        {/* Photo */}
        <div style={{ width: 100, flexShrink: 0 }}>
          <div style={{ borderRadius: 6, overflow: "hidden", border: "1px solid rgba(255,255,255,0.05)", background: `${c}06`, aspectRatio: "3/4", position: "relative" }}>
            <div style={{ position: "absolute", inset: 4, borderRadius: 3, background: `radial-gradient(ellipse at 40% 30%, rgba(60,60,80,0.2) 0%, transparent 60%), ${c}06`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" style={{ opacity: 0.15 }}>
                <rect x="2" y="4" width="20" height="16" rx="2" stroke="rgba(255,255,255,0.5)" strokeWidth="1.2" />
                <circle cx="12" cy="13" r="3" stroke="rgba(255,255,255,0.5)" strokeWidth="1.2" />
                <path d="M2 9l4-4M22 9l-4-4" stroke="rgba(255,255,255,0.3)" strokeWidth="0.8" />
              </svg>
              <span style={{ fontSize: 6, color: "rgba(255,255,255,0.12)", fontFamily: "monospace", marginTop: 4, textAlign: "center", padding: "0 4px" }}>{record.photoLabel.substring(0, 30)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Evidence + Forensics row */}
      <div className="flex gap-3 mb-3">
        <div style={{ flex: 1.2 }}>
          <div className="flex items-center gap-2 mb-1.5">
            <span style={{ fontSize: 7, color: "rgba(255,255,255,0.12)", fontFamily: "monospace", letterSpacing: "0.1em" }}>EVIDENCE LOG</span>
            <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.03)" }} />
          </div>
          <div className="flex flex-col gap-0.5">
            {record.evidence.map((item, i) => (
              <div key={i} className="flex items-start gap-1.5" style={{ padding: "3px 6px 3px 4px", borderRadius: 3, background: i === 0 ? `${c}06` : "transparent", borderLeft: `2px solid ${i === 0 ? c : "rgba(255,255,255,0.03)"}` }}>
                <span style={{ fontSize: 6.5, color: i === 0 ? c : "rgba(255,255,255,0.1)", fontFamily: "monospace", marginTop: 1, flexShrink: 0 }}>{String(i + 1).padStart(2, "0")}</span>
                <span style={{ fontSize: 9.5, color: "rgba(255,255,255,0.4)", fontFamily: "monospace", lineHeight: 1.35 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ flex: 1 }}>
          <div className="flex items-center gap-2 mb-1.5">
            <span style={{ fontSize: 7, color: "rgba(255,255,255,0.12)", fontFamily: "monospace", letterSpacing: "0.1em" }}>FORENSICS</span>
            <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.03)" }} />
          </div>
          <div style={{ padding: "6px 8px", borderRadius: 5, background: "rgba(255,255,255,0.01)", border: "1px solid rgba(255,255,255,0.03)", marginBottom: 6 }}>
            <div style={{ fontSize: 8.5, color: "rgba(255,255,255,0.3)", fontFamily: "monospace", lineHeight: 1.6 }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}><span>DNA:</span><span style={{ color: record.forensics.dna.includes("Processing") ? "#eab30888" : record.forensics.dna === "N/A" ? "rgba(255,255,255,0.15)" : "#22c55e88" }}>{record.forensics.dna}</span></div>
              <div style={{ display: "flex", justifyContent: "space-between" }}><span>Fingerprint:</span><span style={{ color: record.forensics.fingerprint.includes("match") ? "#22c55e88" : "rgba(255,255,255,0.25)" }}>{record.forensics.fingerprint}</span></div>
              <div style={{ display: "flex", justifyContent: "space-between" }}><span>Digital:</span><span style={{ color: "rgba(59,130,246,0.5)" }}>{record.forensics.digital}</span></div>
            </div>
          </div>
          {/* Witnesses */}
          <div className="flex items-center gap-2 mb-1">
            <span style={{ fontSize: 7, color: "rgba(255,255,255,0.12)", fontFamily: "monospace", letterSpacing: "0.1em" }}>WITNESSES</span>
            <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.03)" }} />
          </div>
          <div className="flex flex-col gap-0.5">
            {record.witnesses.map((w, i) => (
              <div key={i} className="flex items-start gap-1.5" style={{ padding: "2px 6px", borderLeft: `2px solid ${i === 0 ? "#ffd700" : "rgba(255,255,255,0.03)"}`, background: i === 0 ? "rgba(255,215,0,0.03)" : "transparent", borderRadius: 2 }}>
                <span style={{ fontSize: 6.5, color: i === 0 ? "#ffd700" : "rgba(255,255,255,0.08)", fontFamily: "monospace", marginTop: 1, flexShrink: 0 }}>W{i + 1}</span>
                <span style={{ fontSize: 9, color: "rgba(255,255,255,0.35)", fontFamily: "monospace", lineHeight: 1.35 }}>{w}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Timeline + Call records */}
      <div className="flex gap-3">
        <div style={{ flex: 1 }}>
          <div className="flex items-center gap-2 mb-1">
            <span style={{ fontSize: 7, color: "rgba(255,255,255,0.12)", fontFamily: "monospace", letterSpacing: "0.1em" }}>TIMELINE</span>
            <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.03)" }} />
          </div>
          <div className="flex flex-col gap-0.5">
            {record.timeline.map((t, i) => (
              <div key={i} className="flex items-start gap-1.5" style={{ padding: "1.5px 4px" }}>
                <span style={{ width: 3, height: 3, borderRadius: "50%", background: i < 2 ? c : "rgba(255,255,255,0.08)", flexShrink: 0, marginTop: 3 }} />
                <span style={{ fontSize: 8.5, color: "rgba(255,255,255,0.3)", fontFamily: "monospace", lineHeight: 1.4 }}>{t}</span>
              </div>
            ))}
          </div>
        </div>
        {record.callRecords && (
          <div style={{ width: 130, flexShrink: 0 }}>
            <div className="flex items-center gap-2 mb-1">
              <span style={{ fontSize: 7, color: "rgba(255,255,255,0.12)", fontFamily: "monospace", letterSpacing: "0.1em" }}>CALL LOG</span>
              <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.03)" }} />
            </div>
            <div className="flex flex-col gap-0.5">
              {record.callRecords.map((cr, i) => (
                <div key={i} style={{ padding: "2px 6px", borderRadius: 3, background: i === 0 ? "rgba(59,130,246,0.04)" : "transparent", borderLeft: `1.5px solid ${i === 0 ? "#3b82f6" : "transparent"}` }}>
                  <span style={{ fontSize: 8, color: "rgba(255,255,255,0.3)", fontFamily: "monospace", lineHeight: 1.3, display: "block" }}>{cr}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Investigator note */}
      <div style={{ marginTop: 8, padding: "5px 10px", borderRadius: 5, background: "rgba(255,235,200,0.02)", border: "1px solid rgba(255,235,200,0.04)", borderLeft: `3px solid ${c}40` }}>
        <div className="flex items-center gap-1.5 mb-0.5">
          <span style={{ fontSize: 7, color: "rgba(255,235,200,0.15)", fontFamily: "monospace", letterSpacing: "0.08em", textTransform: "uppercase" }}>Investigator's Note</span>
        </div>
        <p style={{ fontSize: 10, color: "rgba(255,235,200,0.35)", fontFamily: "'Brush Script MT','Segoe Script',cursive", fontStyle: "italic", margin: 0, lineHeight: 1.4 }}>{record.note}</p>
      </div>
    </>
  );

  // ===== ARCHIVE CLOSED STATE =====
  if (closed) {
    return (
      <div className="fixed inset-0" style={{ zIndex: 50, pointerEvents: "none" }}>
        <div className="absolute inset-0" style={{ background: "#080604" }} />
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 100% 80% at 50% 60%, rgba(18,14,10,0.98) 0%, #080604 100%)" }} />
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 800px 500px at 30% 45%, rgba(255,200,120,0.03) 0%, transparent 70%), radial-gradient(ellipse 100% 100% at 50% 50%, transparent 30%, rgba(0,0,0,0.5) 100%)" }} />
        <button onClick={() => onClose?.()} className="fixed top-6 right-6 z-60 flex items-center justify-center rounded-full transition-all duration-300 hover:scale-110 hover:bg-white/10" style={{ width: 40, height: 40, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", backdropFilter: "blur(14px)", color: "rgba(255,255,255,0.35)", fontSize: 16, pointerEvents: "auto", cursor: "pointer" }}>✕</button>
        <div className="absolute inset-0 flex items-center justify-center" style={{ pointerEvents: "auto" }}>
          <div style={{ animation: "folder-rise 0.8s cubic-bezier(0.16,1,0.3,1) both", perspective: 1600 }}>
            <div style={{ transform: "rotateX(3deg) rotateY(-1.5deg)", transformStyle: "preserve-3d" }}>
              <div style={{ width: 480, background: "linear-gradient(160deg, rgba(30,24,18,0.92), rgba(16,12,8,0.88))", border: "1px solid rgba(180,140,80,0.12)", borderRadius: 16, boxShadow: "0 40px 120px rgba(0,0,0,0.8), 0 0 60px rgba(180,140,80,0.04)", overflow: "hidden" }}>
                {/* Folder tab */}
                <div className="absolute" style={{ top: -14, left: 48, width: 180, height: 28, background: "linear-gradient(180deg, rgba(40,32,24,0.95), rgba(28,22,16,0.9))", border: "1px solid rgba(180,140,80,0.1)", borderBottom: "none", borderRadius: "10px 10px 0 0", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                  <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#ffd700", boxShadow: "0 0 8px rgba(255,215,0,0.6)" }} />
                  <span style={{ fontSize: 9, color: "rgba(255,255,255,0.2)", fontFamily: "monospace", letterSpacing: "0.15em", textTransform: "uppercase" }}>ARCHIVE</span>
                </div>
                <div style={{ padding: "40px 36px 36px", textAlign: "center" }}>
                  {/* Stamp */}
                  <div style={{ marginBottom: 20, transform: "rotate(-6deg)" }}>
                    <div style={{ display: "inline-block", padding: "6px 20px", border: "3px solid #dc2626", borderRadius: 6, background: "rgba(220,38,38,0.04)" }}>
                      <span style={{ fontSize: 20, fontFamily: "monospace", fontWeight: 800, color: "#dc2626", letterSpacing: "0.15em", opacity: 0.7 }}>ARCHIVE COMPLETED</span>
                    </div>
                  </div>
                  <div style={{ marginBottom: 16, fontSize: 32, color: "rgba(255,215,0,0.3)", fontFamily: "monospace" }}>⟐</div>
                  <p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", fontFamily: "monospace", margin: "0 0 6px", lineHeight: 1.5 }}>
                    10 Records Reviewed Successfully
                  </p>
                  <p style={{ fontSize: 10, color: "rgba(255,255,255,0.15)", fontFamily: "monospace", margin: "0 0 24px" }}>
                    All case files have been processed and archived.
                  </p>
                  <button
                    onClick={reopen}
                    style={{
                      padding: "8px 28px",
                      borderRadius: 20,
                      background: "rgba(255,215,0,0.08)",
                      border: "1px solid rgba(255,215,0,0.15)",
                      color: "rgba(255,215,0,0.5)",
                      fontSize: 11,
                      fontFamily: "monospace",
                      letterSpacing: "0.08em",
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,215,0,0.12)"; e.currentTarget.style.color = "rgba(255,215,0,0.7)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,215,0,0.08)"; e.currentTarget.style.color = "rgba(255,215,0,0.5)"; }}
                  >
                    Reopen Archive →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <style>{`@keyframes folder-rise { 0% { opacity: 0; transform: translateY(50px) scale(0.95); } 100% { opacity: 1; transform: translateY(0) scale(1); } }`}</style>
      </div>
    );
  }

  return (
    <div className="fixed inset-0" style={{ zIndex: 50, pointerEvents: "none" }}>
      {/* Desk backdrop */}
      <div className="absolute inset-0" style={{ background: "#080604" }} />
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 100% 80% at 50% 60%, rgba(18,14,10,0.98) 0%, #080604 100%), repeating-linear-gradient(87deg, transparent, transparent 3px, rgba(139,90,43,0.01) 3px, rgba(139,90,43,0.01) 4px)" }} />
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 800px 500px at 30% 45%, rgba(255,200,120,0.05) 0%, transparent 70%), radial-gradient(ellipse 400px 300px at 60% 55%, rgba(255,160,60,0.02) 0%, transparent 60%), radial-gradient(ellipse 100% 100% at 50% 50%, transparent 30%, rgba(0,0,0,0.5) 100%)" }} />

      <button onClick={() => onClose?.()} className="fixed top-6 right-6 z-60 flex items-center justify-center rounded-full transition-all duration-300 hover:scale-110 hover:bg-white/10" style={{ width: 40, height: 40, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", backdropFilter: "blur(14px)", color: "rgba(255,255,255,0.35)", fontSize: 16, pointerEvents: "auto", cursor: "pointer" }}>✕</button>

      <div className="absolute inset-0 flex items-center justify-center" style={{ pointerEvents: "auto" }}>
        <div className="relative" style={{ perspective: 1600, animation: "folder-rise 0.8s cubic-bezier(0.16,1,0.3,1) both" }}>
          <div className="relative" style={{ transform: closing ? "rotateX(8deg) scale(0.97)" : "rotateX(3deg) rotateY(-1.5deg)", transition: "transform 1.6s cubic-bezier(0.16,1,0.3,1)", transformStyle: "preserve-3d" }}>
            {/* Shadow */}
            <div className="absolute" style={{ width: 820, height: 620, left: -410, top: -310, background: "radial-gradient(ellipse at 50% 100%, rgba(0,0,0,0.7) 0%, transparent 70%)", transform: "translateY(30px) scale(0.9)", filter: "blur(50px)", borderRadius: 20, transition: "opacity 1.6s ease", opacity: closing ? 0.3 : 1 }} />

            {/* Folder body */}
            <div className="relative" style={{ width: 780, background: "linear-gradient(160deg, rgba(30,24,18,0.92), rgba(16,12,8,0.88))", border: "1px solid rgba(180,140,80,0.12)", borderRadius: 16, boxShadow: "0 40px 120px rgba(0,0,0,0.8), 0 0 60px rgba(180,140,80,0.04), inset 0 1px 0 rgba(255,255,255,0.02)", overflow: "hidden" }}>
              {/* Folder tab */}
              <div className="absolute" style={{ top: -14, left: 48, width: 180, height: 28, background: "linear-gradient(180deg, rgba(40,32,24,0.95), rgba(28,22,16,0.9))", border: "1px solid rgba(180,140,80,0.1)", borderBottom: "none", borderRadius: "10px 10px 0 0", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                <span style={{ width: 5, height: 5, borderRadius: "50%", background: c, boxShadow: `0 0 8px ${c}aa` }} />
                <span style={{ fontSize: 9, color: "rgba(255,255,255,0.2)", fontFamily: "monospace", letterSpacing: "0.15em", textTransform: "uppercase" }}>{record.caseNum.substring(0, 7)}</span>
              </div>

              {/* Paper edges */}
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="absolute" style={{ left: 6 + i * 3, top: 6 + i * 3, right: 6 - i * 3, bottom: 6 - i * 3, borderRadius: 14, border: "1px solid rgba(255,255,255,0.02)", background: i === 3 ? "rgba(255,255,255,0.005)" : "transparent", pointerEvents: "none" }} />
              ))}

              {/* ====== PAGE CONTENT ====== */}
              <div style={{ position: "relative" }}>
                {/* Turning page overlay */}
                {turning && (
                  <div style={{
                    position: "absolute", inset: 0, zIndex: 10,
                    background: "linear-gradient(90deg, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.02) 50%, transparent 100%)",
                    animation: turnDir === 1 ? "page-turn-left 0.4s cubic-bezier(0.16,1,0.3,1) both" : "page-turn-right 0.4s cubic-bezier(0.16,1,0.3,1) both",
                    transformOrigin: turnDir === 1 ? "left center" : "right center",
                  }}>
                    <div style={{
                      position: "absolute", right: 0, top: 0, bottom: 0, width: "40%",
                      background: "linear-gradient(90deg, transparent, rgba(0,0,0,0.08))",
                    }} />
                  </div>
                )}
                {/* Closing page overlay — final page folding shut */}
                {closing && (
                  <div style={{
                    position: "absolute", inset: 0, zIndex: 10,
                    background: "linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.05) 30%, transparent 100%)",
                    animation: "page-close 1.6s cubic-bezier(0.16,1,0.3,1) both",
                    transformOrigin: "top center",
                  }} />
                )}
                <div style={{ padding: "24px 28px 20px", opacity: closing ? 0 : 1, transition: "opacity 0.6s ease" }}>
                  {content}
                </div>
              </div>

              {/* ====== FOOTER ====== */}
              {!closing && (
                <div style={{ padding: "0 28px 14px" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: 10, borderTop: "1px solid rgba(255,255,255,0.03)" }}>
                    {/* Navigation */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => turnPage(-1)}
                        disabled={page === 0}
                        style={{
                          padding: "5px 14px", borderRadius: 16, fontSize: 9.5, fontFamily: "monospace", letterSpacing: "0.05em",
                          background: page === 0 ? "rgba(255,255,255,0.02)" : "rgba(255,255,255,0.04)",
                          border: "1px solid rgba(255,255,255,0.06)",
                          color: page === 0 ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.3)",
                          cursor: page === 0 ? "default" : "pointer",
                          transition: "all 0.2s ease",
                        }}
                        onMouseEnter={(e) => { if (page !== 0) { e.currentTarget.style.background = "rgba(255,255,255,0.08)"; e.currentTarget.style.color = "rgba(255,255,255,0.5)"; }}}
                        onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.04)"; e.currentTarget.style.color = "rgba(255,255,255,0.3)"; }}
                      >
                        ← Previous Record
                      </button>
                      <button
                        onClick={() => turnPage(1)}
                        style={{
                          padding: "5px 14px", borderRadius: 16, fontSize: 9.5, fontFamily: "monospace", letterSpacing: "0.05em",
                          background: isLast ? "rgba(220,38,38,0.08)" : "rgba(255,255,255,0.04)",
                          border: `1px solid ${isLast ? "rgba(220,38,38,0.15)" : "rgba(255,255,255,0.06)"}`,
                          color: isLast ? "rgba(220,38,38,0.4)" : "rgba(255,255,255,0.3)",
                          cursor: "pointer",
                          transition: "all 0.2s ease",
                        }}
                        onMouseEnter={(e) => { if (!isLast) { e.currentTarget.style.background = "rgba(255,255,255,0.08)"; e.currentTarget.style.color = "rgba(255,255,255,0.5)"; }}}
                        onMouseLeave={(e) => { if (!isLast) { e.currentTarget.style.background = "rgba(255,255,255,0.04)"; e.currentTarget.style.color = "rgba(255,255,255,0.3)"; }}}
                      >
                        {isLast ? "Close Archive →" : "Next Record →"}
                      </button>
                      <span style={{ width: 1, height: 16, background: "rgba(255,255,255,0.06)", margin: "0 2px" }} />
                      <button
                        onClick={() => onClose?.()}
                        style={{
                          padding: "5px 12px", borderRadius: 16, fontSize: 9, fontFamily: "monospace", letterSpacing: "0.05em",
                          background: "rgba(220,38,38,0.06)",
                          border: "1px solid rgba(220,38,38,0.1)",
                          color: "rgba(220,38,38,0.35)",
                          cursor: "pointer",
                          transition: "all 0.2s ease",
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(220,38,38,0.1)"; e.currentTarget.style.color = "rgba(220,38,38,0.5)"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(220,38,38,0.06)"; e.currentTarget.style.color = "rgba(220,38,38,0.35)"; }}
                      >
                        ✕ Close
                      </button>
                    </div>

                    {/* Page indicator */}
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <span style={{ fontSize: 9, color: "rgba(255,255,255,0.12)", fontFamily: "monospace" }}>
                        Record {page + 1} of {total}
                      </span>
                      <div className="flex gap-1">
                        {Array.from({ length: total }).map((_, i) => (
                          <div key={i} style={{
                            width: i === page ? 14 : 4, height: 4, borderRadius: 2,
                            background: i === page ? c : "rgba(255,255,255,0.06)",
                            transition: "all 0.3s ease",
                          }} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Narrative overlay — right side */}
      <div className="fixed z-50 pointer-events-none" style={{ right: "5%", top: "50%", transform: "translateY(-50%)", maxWidth: 320 }}>
        <motion.div
          className="rounded-lg text-left px-5 py-3.5"
          style={{
            color: "rgba(255,255,255,0.55)",
            fontFamily: "Georgia, serif",
            fontStyle: "italic",
            textShadow: "0 2px 16px rgba(0,0,0,0.8)",
            fontSize: "clamp(11px, 1.3vw, 15px)",
            lineHeight: 1.7,
            background: "rgba(15,23,42,0.75)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
            border: "1px solid rgba(255,215,0,0.08)",
            borderLeft: "3px solid rgba(255,215,0,0.25)",
            boxShadow: "0 4px 32px rgba(0,0,0,0.4), 0 0 20px rgba(255,215,0,0.03)",
          }}
          key={page < 2 ? "early" : page < total - 2 ? "mid" : "late"}
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          {page < 2
            ? "Every case file tells a story. But no single folder holds the whole truth."
            : page < total - 2
            ? "Details accumulate. Patterns begin to whisper as you turn each page."
            : "The last records hold the clues — the ones that tie everything together."}
        </motion.div>
      </div>

      {/* DOF blur edges */}
      <div className="fixed pointer-events-none" style={{ left: 0, right: 0, top: 0, height: "6%", background: "linear-gradient(180deg, rgba(8,6,4,0.5) 0%, transparent 100%)", zIndex: 51 }} />
      <div className="fixed pointer-events-none" style={{ left: 0, right: 0, bottom: 0, height: "6%", background: "linear-gradient(0deg, rgba(8,6,4,0.5) 0%, transparent 100%)", zIndex: 51 }} />

      <style>{`
        @keyframes folder-rise {
          0% { opacity: 0; transform: translateY(50px) scale(0.95); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes page-turn-left {
          0% { transform: perspective(1200px) rotateY(0deg); opacity: 1; }
          100% { transform: perspective(1200px) rotateY(-90deg); opacity: 0.6; }
        }
        @keyframes page-turn-right {
          0% { transform: perspective(1200px) rotateY(0deg); opacity: 1; }
          100% { transform: perspective(1200px) rotateY(90deg); opacity: 0.6; }
        }
        @keyframes page-close {
          0% { transform: perspective(1200px) rotateX(0deg); opacity: 1; }
          100% { transform: perspective(1200px) rotateX(90deg); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
