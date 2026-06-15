"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import Navbar from "../ui/Navbar";
import StatusIndicators from "../ui/StatusIndicators";
import GridOverlay from "../ui/GridOverlay";
import ScrollIndicator from "../ui/ScrollIndicator";
import HeroCanvas from "./HeroCanvas";
import NewspaperOverlay from "./NewspaperOverlay";
import NotificationCards from "./NotificationCards";
import DensityClimaxOverlay from "./DensityClimaxOverlay";
import NationalTransitionOverlay from "./NationalTransitionOverlay";
import DistrictConnectionLines from "./DistrictConnectionLines";
import ChallengeOverlay from "./ChallengeOverlay";
import NarrativeLine from "./NarrativeLine";
import DataParadox from "./DataParadox";
import AIThinkingOverlay from "./AIThinkingOverlay";
import KarnatakaTypewriter from "./KarnatakaTypewriter";
import DataPanel from "./DataPanel";
import HeatParticles from "./HeatParticles";
import CaseInvestigation from "./CaseInvestigation";
import CaseFolder from "./CaseFolder";
import EvidenceRoom from "./EvidenceRoom";
import InvestigationScene from "./InvestigationScene";
import dynamic from "next/dynamic";

const LeafletMap = dynamic(() => import("./LeafletMap"), { ssr: false });

export default function HeroSection({ scrollProgress = 0 }: { scrollProgress?: number }) {
  const [selectedIncident, setSelectedIncident] = useState<number | null>(null);
  const [evidenceRoom, setEvidenceRoom] = useState(false);
  const folderOpen = selectedIncident !== null;
  const overlayPhase = Math.max(0, Math.min(1, (scrollProgress - 0.28) / 0.20));
  const dissolveOverlayPhase = Math.max(0, Math.min(1, (scrollProgress - 0.42) / 0.20));
  const challengePhase = Math.max(0, Math.min(1, (scrollProgress - 0.48) / 0.10));
  const challengeDissolve = Math.max(0, Math.min(1, (scrollProgress - 0.58) / 0.08));

  // Narrative transition lines (pulse in/out)
  const narrCityPhase = Math.max(0, Math.min(1, (scrollProgress - 0.08) / 0.06)) * (1 - Math.max(0, Math.min(1, (scrollProgress - 0.18) / 0.05)));
  const narrTracePhase = Math.max(0, Math.min(1, (scrollProgress - 0.20) / 0.05)) * (1 - Math.max(0, Math.min(1, (scrollProgress - 0.28) / 0.04)));
  const narrPaperPhase = Math.max(0, Math.min(1, (scrollProgress - 0.30) / 0.05)) * (1 - Math.max(0, Math.min(1, (scrollProgress - 0.38) / 0.05)));
  const narrChaosPhase = Math.max(0, Math.min(1, (scrollProgress - 0.40) / 0.04)) * (1 - Math.max(0, Math.min(1, (scrollProgress - 0.46) / 0.04)));
  const narr1Phase = Math.max(0, Math.min(1, (scrollProgress - 0.44) / 0.05)) * (1 - Math.max(0, Math.min(1, (scrollProgress - 0.50) / 0.04)));
  const narr2Phase = Math.max(0, Math.min(1, (scrollProgress - 0.54) / 0.04)) * (1 - Math.max(0, Math.min(1, (scrollProgress - 0.58) / 0.04)));
  const narr3Phase = Math.max(0, Math.min(1, (scrollProgress - 0.67) / 0.05)) * (1 - Math.max(0, Math.min(1, (scrollProgress - 0.73) / 0.05)));
  const narr4Phase = Math.max(0, Math.min(1, (scrollProgress - 0.76) / 0.04)) * (1 - Math.max(0, Math.min(1, (scrollProgress - 0.80) / 0.04)));
  const narr5Phase = Math.max(0, Math.min(1, (scrollProgress - 0.86) / 0.04)) * (1 - Math.max(0, Math.min(1, (scrollProgress - 0.90) / 0.04)));

  // Data paradox overlay (during vizPhase)
  const paradoxPhase = Math.max(0, Math.min(1, (scrollProgress - 0.905) / 0.03));
  const paradoxDissolve = Math.max(0, Math.min(1, (scrollProgress - 0.935) / 0.02));

  const notifPhase = Math.max(0, Math.min(1, (scrollProgress - 0.55) / 0.23));
  const connectionPhase = Math.max(0, Math.min(1, (scrollProgress - 0.60) / 0.18));
  const headlinePhase = Math.max(0, Math.min(1, (scrollProgress - 0.68) / 0.17));
  const densityPhase = Math.max(0, Math.min(1, (scrollProgress - 0.70) / 0.22));
  const leafletPhase = Math.max(0, Math.min(1, (scrollProgress - 0.78) / 0.22));
  const ktPhase = Math.max(0, Math.min(1, (scrollProgress - 0.78) / 0.13));
  const ktFade = Math.max(0, Math.min(1, (scrollProgress - 0.90) / 0.05));
  const vizPhase = Math.max(0, Math.min(1, (scrollProgress - 0.905) / 0.045));
  const cinemaPhase = Math.max(0, Math.min(1, (scrollProgress - 0.95) / 0.05));
  const nationalPhase = Math.max(0, Math.min(1, (scrollProgress - 0.78) / 0.14));
  const headline1Phase = Math.max(0, Math.min(1, (scrollProgress - 0.82) / 0.06));
  const climaxPhase = Math.max(0, Math.min(1, (scrollProgress - 0.90) / 0.10));
  const headline2Phase = Math.max(0, Math.min(1, (scrollProgress - 0.93) / 0.07));
  const uiOpacity = Math.max(0, Math.min(1, 1 - (scrollProgress - 0.1) / 0.3));

  // AI Thinking sequence before InvestigationScene
  const [aiThinking, setAiThinking] = useState(false);

  // Investigation Scene — state-driven, auto-plays after EvidenceRoom closes
  const [investigationActive, setInvestigationActive] = useState(false);
  const [invProgress, setInvProgress] = useState(0);

  useEffect(() => {
    if (!investigationActive) return;
    const startTime = performance.now();
    const duration = 14500;
    let frameId: number;
    const tick = () => {
      const elapsed = performance.now() - startTime;
      const p = Math.min(1, elapsed / duration);
      setInvProgress(p);
      if (p < 1) frameId = requestAnimationFrame(tick);
    };
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [investigationActive]);

  return (
    <>
      <section className="relative w-full h-screen">
        <HeroCanvas scrollProgress={scrollProgress} />

        <GridOverlay />

        <motion.div animate={{ opacity: uiOpacity }} transition={{ duration: 0.3 }}>
          <Navbar />
          <StatusIndicators />
          <ScrollIndicator />
        </motion.div>

        <div className="relative z-10 flex flex-col items-center justify-center h-full px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: uiOpacity, y: uiOpacity === 0 ? -10 : 0 }}
              transition={{ duration: 1.2, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="mb-4"
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase text-[rgba(255,255,255,0.5)] border border-[rgba(255,255,255,0.06)]"
                style={{ background: "rgba(255,255,255,0.03)", backdropFilter: "blur(12px)" }}>
                <span className="w-1.5 h-1.5 rounded-full bg-[#ff7a45] animate-pulse" />
                Karnataka State Police · Crime Intelligence
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: uiOpacity, y: uiOpacity === 0 ? -20 : 0 }}
              transition={{ duration: 1.4, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.05] tracking-tight mb-6"
            >
              <span className="text-gradient-warm">Every district</span>
              <br />
              <span className="text-white">has a pattern.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: Math.max(0, uiOpacity - 0.3), y: uiOpacity < 0.3 ? -10 : 0 }}
              transition={{ duration: 1.2, delay: 1.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg md:text-xl text-[rgba(255,255,255,0.4)] max-w-2xl mx-auto leading-relaxed font-light"
            >
              Across 30 districts, millions of daily incidents generate data, signals, and patterns
              that reveal how crime moves across Karnataka.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: Math.max(0, uiOpacity - 0.5) }}
              transition={{ duration: 0.8, delay: 2.4, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
            >
              <button className="group relative px-8 py-3.5 rounded-full bg-white text-[#0a0a0f] font-medium text-sm transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(255,255,255,0.15)] overflow-hidden">
                <span className="relative z-10">Explore the platform</span>
                <div className="absolute inset-0 bg-gradient-to-r from-white via-[#ffd700] to-white opacity-0 group-hover:opacity-20 transition-opacity duration-500 -translate-x-full group-hover:translate-x-full" />
              </button>
              <button className="px-8 py-3.5 rounded-full text-sm font-medium text-[rgba(255,255,255,0.5)] hover:text-white transition-all duration-300 border border-[rgba(255,255,255,0.08)] hover:border-[rgba(255,255,255,0.2)]"
                style={{ background: "rgba(255,255,255,0.03)", backdropFilter: "blur(12px)" }}>
                Watch the film
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      <NewspaperOverlay phase={overlayPhase} dissolvePhase={dissolveOverlayPhase} />
      <ChallengeOverlay phase={challengePhase} dissolve={challengeDissolve} />
      <NarrativeLine phase={narrCityPhase} text="Karnataka — 30 districts, millions of people. Every movement leaves a trace." />
      <NarrativeLine phase={narrTracePhase} text="Every crime generates data: FIRs, CCTV footage, call records, witness accounts. The trail is always there." />
      <NarrativeLine phase={narrPaperPhase} text="Newspapers capture the headlines. But the real story hides in the connections between them." />
      <NarrativeLine phase={narrChaosPhase} text="A single case is a story. A thousand cases are a pattern waiting to be uncovered." />
      <NarrativeLine phase={narr1Phase} text="Beneath the headlines, a deeper truth: volume without insight is just noise." />
      <NarrativeLine phase={narr2Phase} text="Watch the data flow — every dot, every signal tells a story." />
      <NarrativeLine phase={narr3Phase} text="Every incident is a signal. Every signal wants to be decoded." />
      <NarrativeLine phase={narr4Phase} text="Karnataka zooms into focus — because the answer is in the details." />
      <NarrativeLine phase={narr5Phase} text="Crime never happens in a vacuum. The connections are hidden — but they exist." />
      <DataParadox phase={paradoxPhase} dissolve={paradoxDissolve} />
      <NotificationCards phase={notifPhase} />
      <DistrictConnectionLines phase={connectionPhase} />
      <LeafletMap phase={leafletPhase} vizPhase={vizPhase} cinemaPhase={cinemaPhase} hidden={folderOpen || evidenceRoom || investigationActive} onIncidentClick={(i) => setSelectedIncident(i)} />
      <div style={{ opacity: Math.max(0, 1 - ktFade), transition: "opacity 0.1s linear" }}>
        <KarnatakaTypewriter phase={ktPhase} />
      </div>
      <DataPanel phase={vizPhase} />
      <HeatParticles phase={vizPhase} />
      {folderOpen ? (
        <CaseFolder incidentIndex={selectedIncident} onClose={() => { setSelectedIncident(null); setEvidenceRoom(true); }} />
      ) : evidenceRoom ? (
        <EvidenceRoom onClose={() => { setEvidenceRoom(false); setAiThinking(true); setTimeout(() => { setAiThinking(false); setInvestigationActive(true); setInvProgress(0); }, 1800); }} />
      ) : aiThinking ? (
        <AIThinkingOverlay active={true} />
      ) : investigationActive ? (
        <InvestigationScene
          tablePhase={Math.max(0, Math.min(1, (invProgress - 0.0) / 0.20))}
          zoomPhase={Math.max(0, Math.min(1, (invProgress - 0.20) / 0.10))}
          floatPhase={Math.max(0, Math.min(1, (invProgress - 0.30) / 0.15))}
          patternPhase={Math.max(0, Math.min(1, (invProgress - 0.45) / 0.30))}
          conclusionPhase={Math.max(0, Math.min(1, (invProgress - 0.70) / 0.30))}
        />
      ) : (
        <CaseInvestigation phase={cinemaPhase} />
      )}

      <div className="fixed inset-0 z-20 pointer-events-none flex items-center justify-center">
        <motion.div
          className="text-center max-w-3xl px-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: headlinePhase * (1 - densityPhase * 1.2) }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: headlinePhase * (1 - densityPhase * 1.2), y: headlinePhase > 0 ? 0 : 30 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-gradient-warm">Every day, thousands</span>
            <br />
            <span className="text-white">of reports flow through Karnataka.</span>
          </motion.h2>

          <motion.p
            className="text-base sm:text-lg md:text-xl text-[rgba(255,255,255,0.35)] max-w-xl mx-auto leading-relaxed font-light"
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: Math.max(0, (headlinePhase - 0.3) * (1 - densityPhase * 1.5)),
              y: headlinePhase > 0.3 ? 0 : 20,
            }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            From citizen requests to patrol dispatches, information moves
            continuously across the Karnataka Police network.
          </motion.p>
        </motion.div>
      </div>

      <DensityClimaxOverlay phase={climaxPhase} />
      <NationalTransitionOverlay headline1Phase={headline1Phase} headline2Phase={headline2Phase} />
    </>
  );
}
