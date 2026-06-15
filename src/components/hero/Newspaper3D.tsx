"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const START_POS = new THREE.Vector3(0, 2.5, 7);
const END_POS = new THREE.Vector3(0, 0, 1.5);
const START_SCALE = 0.02;
const END_SCALE = 2.4;

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

// ==================== PAPER TEXTURE ====================

function generatePaperTexture(w: number, h: number): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;

  // Base newsprint colour
  ctx.fillStyle = "#f0ead4";
  ctx.fillRect(0, 0, w, h);

  // Subtle overall grain (large noise)
  const imageData = ctx.getImageData(0, 0, w, h);
  const data = imageData.data;
  for (let i = 0; i < data.length; i += 4) {
    const grain = (Math.random() - 0.5) * 14;
    data[i] = Math.max(0, Math.min(255, data[i] + grain));
    data[i + 1] = Math.max(0, Math.min(255, data[i + 1] + grain));
    data[i + 2] = Math.max(0, Math.min(255, data[i + 2] + grain));
  }
  ctx.putImageData(imageData, 0, 0);

  // Ink bleed spots (small dark speckles)
  for (let s = 0; s < 500; s++) {
    const sx = Math.random() * w;
    const sy = Math.random() * h;
    const sr = 1 + Math.random() * 4;
    const alpha = Math.random() * 0.08;
    ctx.fillStyle = `rgba(30,25,20,${alpha})`;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Worn edges – vignette
  const grad = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.35, w / 2, h / 2, Math.max(w, h) * 0.7);
  grad.addColorStop(0, "rgba(240,234,212,0)");
  grad.addColorStop(0.7, "rgba(180,160,130,0.02)");
  grad.addColorStop(0.9, "rgba(140,120,90,0.06)");
  grad.addColorStop(1, "rgba(100,80,60,0.14)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Darker edge borders
  ctx.fillStyle = "rgba(80,65,50,0.06)";
  ctx.fillRect(0, 0, w, 3);
  ctx.fillRect(0, h - 3, w, 3);
  ctx.fillRect(0, 0, 3, h);
  ctx.fillRect(w - 3, 0, 3, h);

  // Crease marks
  for (let k = 0; k < 3; k++) {
    const cy = (k + 1) * h / 4 + (Math.random() - 0.5) * 20;
    ctx.strokeStyle = "rgba(80,70,55,0.04)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(10, cy);
    for (let lx = 10; lx < w - 10; lx += 8) {
      ctx.lineTo(lx, cy + Math.sin(lx * 0.05) * 2);
    }
    ctx.stroke();
  }

  // Slight yellow-age unevenness
  for (let a = 0; a < 20; a++) {
    const ax = Math.random() * w;
    const ay = Math.random() * h;
    const ar = 30 + Math.random() * 80;
    const ag = ctx.createRadialGradient(ax, ay, 0, ax, ay, ar);
    ag.addColorStop(0, `rgba(210,190,160,${Math.random() * 0.03})`);
    ag.addColorStop(1, "rgba(210,190,160,0)");
    ctx.fillStyle = ag;
    ctx.fillRect(ax - ar, ay - ar, ar * 2, ar * 2);
  }

  return c;
}

// ==================== TEXT HELPERS ====================

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines?: number,
) {
  const words = text.split(" ");
  let line = "";
  let ly = y;
  let linesDrawn = 0;
  for (const word of words) {
    const test = line ? line + " " + word : word;
    const m = ctx.measureText(test);
    if (m.width > maxWidth && line) {
      ctx.fillText(line, x, ly);
      linesDrawn++;
      if (maxLines && linesDrawn >= maxLines) return ly;
      line = word;
      ly += lineHeight;
    } else {
      line = test;
    }
  }
  if (line && (!maxLines || linesDrawn < maxLines)) {
    ctx.fillText(line, x, ly);
  }
  return ly + lineHeight;
}

function wrapTextJustified(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines?: number,
) {
  const words = text.split(" ");
  let line: string[] = [];
  let ly = y;
  let linesDrawn = 0;

  for (const word of words) {
    const test = [...line, word].join(" ");
    if (ctx.measureText(test).width > maxWidth && line.length > 0) {
      // Draw line justified
      const lineText = line.join(" ");
      const lineWidth = ctx.measureText(lineText).width;
      const gap = maxWidth - lineWidth;
      const spaces = line.length - 1;
      const extraPerSpace = spaces > 0 && linesDrawn < (maxLines ?? Infinity) - 1 ? gap / spaces : 0;

      let cx = x;
      for (let wi = 0; wi < line.length; wi++) {
        ctx.fillText(line[wi], cx, ly);
        if (wi < line.length - 1) {
          cx += ctx.measureText(line[wi]).width + extraPerSpace + ctx.measureText(" ").width;
        }
      }
      linesDrawn++;
      if (maxLines && linesDrawn >= maxLines) return ly;
      line = [word];
      ly += lineHeight;
    } else {
      line.push(word);
    }
  }
  if (line.length > 0 && (!maxLines || linesDrawn < maxLines)) {
    ctx.fillText(line.join(" "), x, ly);
  }
  return ly + lineHeight;
}

// ==================== NEWSPAPER LAYOUT ====================

function drawNewspaper(): HTMLCanvasElement {
  const W = 1600;
  const H = 2240;
  const ctx = document.createElement("canvas").getContext("2d")!;
  ctx.canvas.width = W;
  ctx.canvas.height = H;

  // ---- Paper base ----
  ctx.drawImage(generatePaperTexture(W, H), 0, 0);

  const ML = 50; // margin left
  const MR = 50; // margin right
  const MT = 30;
  const CW = W - ML - MR; // content width
  const COLS = 6;
  const GAP = 14;
  const COL_W = (CW - GAP * (COLS - 1)) / COLS;

  // ---- Masthead ----
  const mastY = 30;
  ctx.textAlign = "center";

  // Decorative top line
  ctx.strokeStyle = "#1a1a1a";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(ML, mastY);
  ctx.lineTo(W - MR, mastY);
  ctx.stroke();

  // Newspaper name
  ctx.font = 'bold 58px Georgia, "Times New Roman", serif';
  ctx.fillStyle = "#1a1a1a";
  ctx.fillText("THE CRIME CHRONICLE", W / 2, mastY + 60);

  // Decorative line under name
  ctx.strokeStyle = "#1a1a1a";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(ML + 80, mastY + 72);
  ctx.lineTo(W - MR - 80, mastY + 72);
  ctx.stroke();

  // Date and edition line
  ctx.font = '10px Georgia, "Times New Roman", serif';
  ctx.fillStyle = "#333";
  ctx.textAlign = "left";
  ctx.fillText("MONDAY, JUNE 15, 2026", ML, mastY + 94);
  ctx.textAlign = "right";
  ctx.fillText("BENGALURU EDITION | ISSUE 42,187", W - MR, mastY + 94);

  // Thin line under date
  ctx.strokeStyle = "#666";
  ctx.lineWidth = 0.5;
  ctx.beginPath();
  ctx.moveTo(ML, mastY + 100);
  ctx.lineTo(W - MR, mastY + 100);
  ctx.stroke();

  // ---- Tagline ----
  ctx.textAlign = "center";
  ctx.font = 'italic 8px Georgia, serif';
  ctx.fillStyle = "#444";
  ctx.fillText("YOUR TRUSTED SOURCE FOR CRIME ANALYTICS AND PUBLIC SAFETY REPORTING SINCE 1954", W / 2, mastY + 114);

  ctx.strokeStyle = "#888";
  ctx.lineWidth = 0.5;
  ctx.beginPath();
  ctx.moveTo(ML, mastY + 120);
  ctx.lineTo(W - MR, mastY + 120);
  ctx.stroke();

  const topY = mastY + 130;

  // ==================== LAYOUT GRID ====================
  // Top section: main story spans columns 0-3, sidebar spans columns 4-5
  // Bottom section: two stories side by side (cols 0-2 and 3-5)

  function colX(col: number) { return ML + col * (COL_W + GAP); }

  // ---------- MAIN HEADLINE (cols 0-3) ----------
  ctx.textAlign = "left";
  ctx.font = 'bold 34px Georgia, "Times New Roman", serif';
  ctx.fillStyle = "#111";
  const headline = "Karnataka Generates Thousands of Crime Data Points";
  const hw = COL_W * 4 + GAP * 3;
  const headlineY = topY;

  // Headline might need two lines
  const hWords = headline.split(" ");
  let hLine1 = "";
  let hLine2 = "";
  let onSecond = false;
  for (const w of hWords) {
    const test = onSecond ? hLine2 + " " + w : hLine1 + " " + w;
    const tw = ctx.measureText(test).width;
    if (tw > hw - 10 && !onSecond) {
      hLine1 = hLine1 ? hLine1 : hLine2;
      hLine2 = w;
      onSecond = true;
    } else if (tw > hw - 10 && onSecond) {
      hLine2 += " " + w;
    } else {
      if (onSecond) hLine2 = test; else hLine1 = test;
    }
  }
  if (hLine1) ctx.fillText(hLine1, colX(0), headlineY);
  const h2Y = headlineY + 36;
  if (hLine2) ctx.fillText(hLine2, colX(0), h2Y);
  const headlineBottomY = hLine2 ? h2Y + 10 : headlineY + 10;

  // ---------- BYLINE ----------
  ctx.font = 'italic 10px Georgia, serif';
  ctx.fillStyle = "#333";
  ctx.fillText("By Our Staff Reporter", colX(0), headlineBottomY + 16);
  ctx.font = '9px Georgia, serif';
  ctx.fillStyle = "#555";
  ctx.fillText("BENGALURU, JUNE 15", colX(0), headlineBottomY + 28);

  // ---------- MAIN STORY TEXT (cols 0-3) ----------
  const storyY = headlineBottomY + 40;
  ctx.font = '11px Georgia, "Times New Roman", serif';
  ctx.fillStyle = "#222";
  const lineH = 15;

  // Lead paragraph (larger)
  ctx.font = '12px Georgia, "Times New Roman", serif';
  ctx.fillStyle = "#111";
  const leadText = "In a landmark achievement for data-driven governance, the Karnataka State Crime Records Bureau has announced the generation of over 2.3 million crime data points across the state, marking a significant leap in digital law enforcement infrastructure.";
  wrapTextJustified(ctx, leadText, colX(0), storyY, hw, lineH + 1, 4);

  ctx.font = '11px Georgia, "Times New Roman", serif';
  ctx.fillStyle = "#222";
  const mainText = [
    "The initiative, launched under the Smart Policing programme, integrates real-time data from all 30 districts of the state, including traffic violations, cybercrime complaints, forensic reports, and FIR registrations. Officials said the system has already improved response times by nearly 40 per cent.",
    "Speaking at a press conference in Vidhana Soudha, Director General of Police (DGP) R. Srikumar stated that the data ecosystem would revolutionise the way law enforcement agencies approach crime prevention. \"We are moving from reactive policing to predictive intelligence,\" he said. \"Every data point represents a citizen's trust in our systems.\"",
    "The Crime Data Management System (CDMS) aggregates information from police stations, surveillance networks, and public grievance portals. Machine learning algorithms now analyse patterns across districts, identifying emerging crime hotspots before they escalate. Bengaluru alone contributes over 800,000 data points annually, including inputs from the city's extensive CCTV network.",
    "Civil liberties groups have welcomed the transparency but raised concerns about privacy safeguards. The state government has assured that all data is anonymised and protected under the Karnataka Data Security Act. A review committee comprising retired High Court judges and technical experts will oversee compliance.",
    "The initiative has attracted attention from neighbouring states and international delegations. A team from the United Nations Office on Drugs and Crime is expected to visit Bengaluru next month to study the implementation as a potential model for developing nations.",
  ];
  let my = storyY + lineH * 3 + 8;
  for (const para of mainText) {
    my = wrapTextJustified(ctx, para, colX(0), my, hw, lineH, 8) + 6;
    if (my > topY + 920) break;
  }

  // ---------- PULL QUOTE (cols 0-3, middle) ----------
  const pqY = Math.max(my + 10, topY + 480);
  // Draw a left bar
  ctx.fillStyle = "#8b2020";
  ctx.fillRect(colX(0), pqY - 4, 4, 56);
  ctx.font = 'italic 16px Georgia, "Times New Roman", serif';
  ctx.fillStyle = "#8b2020";
  ctx.textAlign = "left";
  const pqText = '"Every data point represents a citizen\'s trust in our systems"';
  wrapText(ctx, pqText, colX(0) + 14, pqY + 6, hw - 40, 20);
  ctx.font = 'italic 9px Georgia, serif';
  ctx.fillStyle = "#555";
  ctx.fillText("— DGP R. Srikumar addressing the press", colX(0) + 14, pqY + 52);

  const afterPqY = pqY + 60;

  // Continue text after pull quote
  const postPullText = [
    "The financial allocation for the project has been set at ₹84 crore over three years, with ₹32 crore already disbursed. Technology partners include the Indian Institute of Science and multiple startups specialising in AI-driven analytics.",
    "Citizens can now access non-sensitive crime statistics through a public dashboard, allowing for greater community awareness and participation in neighbourhood safety initiatives. The portal recorded over 50,000 visits in its first week.",
  ];
  my = afterPqY + 4;
  ctx.font = '11px Georgia, "Times New Roman", serif';
  ctx.fillStyle = "#222";
  for (const para of postPullText) {
    my = wrapTextJustified(ctx, para, colX(0), my, hw, lineH, 10) + 6;
  }

  // ---------- SIDEBAR STORY (cols 4-5) ----------
  const sw = COL_W * 2 + GAP;
  const sidebarY = topY;

  // Photo area with caption
  const photoX = colX(4);
  const photoW = sw;
  const photoH = 140;

  // Photo background - crime data visualisation (abstract)
  const photoBg = ctx.createLinearGradient(photoX, sidebarY, photoX + photoW, sidebarY + photoH);
  photoBg.addColorStop(0, "#2a3a4a");
  photoBg.addColorStop(0.3, "#1a2a3a");
  photoBg.addColorStop(0.6, "#3a4a5a");
  photoBg.addColorStop(1, "#1a2a3a");
  ctx.fillStyle = photoBg;
  ctx.fillRect(photoX, sidebarY, photoW, photoH);

  // Abstract data visualization: dots and lines
  ctx.strokeStyle = "rgba(74,154,255,0.3)";
  ctx.lineWidth = 0.5;
  for (let d = 0; d < 20; d++) {
    ctx.beginPath();
    const dx1 = photoX + Math.random() * photoW;
    const dy1 = sidebarY + Math.random() * photoH;
    const dx2 = photoX + Math.random() * photoW;
    const dy2 = sidebarY + Math.random() * photoH;
    ctx.moveTo(dx1, dy1);
    ctx.lineTo(dx2, dy2);
    ctx.stroke();
  }
  for (let d = 0; d < 80; d++) {
    ctx.fillStyle = `rgba(${100 + Math.random() * 155},${150 + Math.random() * 105},255,${0.2 + Math.random() * 0.4})`;
    ctx.beginPath();
    ctx.arc(photoX + Math.random() * photoW, sidebarY + Math.random() * photoH, 1 + Math.random() * 3, 0, Math.PI * 2);
    ctx.fill();
  }

  // "Photo" label overlay
  ctx.fillStyle = "rgba(255,255,255,0.12)";
  ctx.fillRect(photoX, sidebarY + photoH - 22, photoW, 22);
  ctx.font = 'italic 8px Georgia, serif';
  ctx.fillStyle = "rgba(255,255,255,0.7)";
  ctx.textAlign = "left";
  ctx.fillText("Crime data visualisation dashboard, Bengaluru", photoX + 6, sidebarY + photoH - 8);

  // Sidebar headline
  const sideHeadY = sidebarY + photoH + 14;
  ctx.font = 'bold 16px Georgia, "Times New Roman", serif';
  ctx.fillStyle = "#111";
  ctx.textAlign = "left";
  ctx.fillText("Cybercrime Surge Prompts New Unit", photoX, sideHeadY);

  // Sidebar byline
  ctx.font = 'italic 9px Georgia, serif';
  ctx.fillStyle = "#444";
  ctx.fillText("By Digital Desk", photoX, sideHeadY + 16);

  // Sidebar text
  ctx.font = '10px Georgia, "Times New Roman", serif';
  ctx.fillStyle = "#222";
  const sideText = [
    "The Karnataka Cyber Crime Coordination Cell has reported a 34 per cent increase in cyber fraud cases this year compared to the same period last year. In response, the state government has announced the formation of a dedicated Cyber Crime Investigative Unit comprising 120 specially trained officers.",
    "Bengaluru alone accounted for over 12,000 cybercrime complaints in the first five months of 2026, with phishing attacks and digital arrest scams being the most prevalent. The new unit will be headquartered in Electronics City and will operate a toll-free helpline in Kannada, English, and Hindi.",
    "Commissioner of Police B. Dayananda said the unit would collaborate with the Reserve Bank of India and major banks to track suspicious transactions in real time. \"Cyber criminals are becoming increasingly sophisticated, and our response must match that sophistication,\" he stated.",
    "The unit will also run a public awareness campaign titled 'Surakshita' (Safe) targeting vulnerable demographics including senior citizens and small business owners. Workshops will be conducted in all 198 assembly constituencies over the next six months.",
    "Meanwhile, the number of registered cybercrime volunteers in the state has crossed the 5,000 mark, with citizens trained to identify and report phishing attempts, fake loan apps, and social media scams.",
  ];
  let sy = sideHeadY + 26;
  for (const para of sideText) {
    sy = wrapTextJustified(ctx, para, photoX, sy, sw, 13, 7) + 4;
    if (sy > topY + 900) break;
  }

  // ---------- DIVIDER ----------
  const divY = Math.max(my + 8, sy + 8, topY + 880);
  ctx.strokeStyle = "#444";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(ML, divY);
  ctx.lineTo(W - MR, divY);
  ctx.stroke();

  // ---------- BOTTOM LEFT STORY (cols 0-2) ----------
  const botY = divY + 14;

  // Photo 2 - cityscape abstract
  const botPhotoX = colX(0);
  const botPhotoW = COL_W * 3 + GAP * 2;
  const botPhotoH = 110;

  const photoBg2 = ctx.createLinearGradient(botPhotoX, botY, botPhotoX + botPhotoW, botY + botPhotoH);
  photoBg2.addColorStop(0, "#1a1a2a");
  photoBg2.addColorStop(0.5, "#2a2a3a");
  photoBg2.addColorStop(1, "#0a0a1a");
  ctx.fillStyle = photoBg2;
  ctx.fillRect(botPhotoX, botY, botPhotoW, botPhotoH);

  // Abstract city glow
  for (let g = 0; g < 30; g++) {
    const gx = botPhotoX + Math.random() * botPhotoW;
    const gy = botY + botPhotoH * 0.3 + Math.random() * botPhotoH * 0.6;
    const gr = 2 + Math.random() * 5;
    ctx.fillStyle = `rgba(255,${150 + Math.random() * 105},${50 + Math.random() * 100},${0.15 + Math.random() * 0.25})`;
    ctx.beginPath();
    ctx.arc(gx, gy, gr, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = "rgba(255,255,255,0.1)";
  ctx.fillRect(botPhotoX, botY + botPhotoH - 22, botPhotoW, 22);
  ctx.font = 'italic 8px Georgia, serif';
  ctx.fillStyle = "rgba(255,255,255,0.7)";
  ctx.textAlign = "left";
  ctx.fillText("Night-time patrol operations across Bengaluru's southern corridor", botPhotoX + 6, botY + botPhotoH - 8);

  // Bottom left headline
  const blHeadY = botY + botPhotoH + 12;
  ctx.font = 'bold 16px Georgia, "Times New Roman", serif';
  ctx.fillStyle = "#111";
  ctx.fillText("Night Patrols Intensified in Southern Corridor", botPhotoX, blHeadY);
  ctx.font = 'italic 9px Georgia, serif';
  ctx.fillStyle = "#444";
  ctx.fillText("By Crime Bureau Correspondent", botPhotoX, blHeadY + 15);

  ctx.font = '10px Georgia, "Times New Roman", serif';
  ctx.fillStyle = "#222";
  const blText = [
    "In response to a series of chain-snatching incidents reported along the NICE Road corridor, Bengaluru Police have doubled night patrols between 10 PM and 5 AM. Additional CCTV cameras with facial recognition capabilities have been installed at 22 strategic locations. The initiative has already led to a 28 per cent reduction in night-time crime across the affected zones, according to Deputy Commissioner of Police (South) Meera K.",
    "Residents have formed neighbourhood watch groups in collaboration with the police, sharing real-time updates through a dedicated WhatsApp channel. The programme is being monitored by the Bengaluru Smart City Limited and may be extended to other parts of the city based on outcomes over the next quarter.",
  ];
  sy = blHeadY + 24;
  for (const para of blText) {
    sy = wrapTextJustified(ctx, para, botPhotoX, sy, botPhotoW, 13, 10) + 4;
  }

  // ---------- BOTTOM RIGHT STORY (cols 3-5) ----------
  const brX = colX(3);
  const brW = COL_W * 3 + GAP * 2;

  // Photo 3 - abstract fingerprint/pattern
  const brPhotoY = botY;
  const brPhotoH = botPhotoH;
  const photoBg3 = ctx.createRadialGradient(brX + brW / 2, brPhotoY + brPhotoH / 2, 5, brX + brW / 2, brPhotoY + brPhotoH / 2, brPhotoH * 0.6);
  photoBg3.addColorStop(0, "#2a3a2a");
  photoBg3.addColorStop(0.5, "#1a2a1a");
  photoBg3.addColorStop(1, "#0a1a0a");
  ctx.fillStyle = photoBg3;
  ctx.fillRect(brX, brPhotoY, brW, brPhotoH);

  // Fingerprint-like pattern
  ctx.strokeStyle = "rgba(100,200,100,0.15)";
  ctx.lineWidth = 0.5;
  for (let r = 0; r < 8; r++) {
    ctx.beginPath();
    ctx.arc(brX + brW / 2, brPhotoY + brPhotoH / 2, 8 + r * 8, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.fillStyle = "rgba(255,255,255,0.1)";
  ctx.fillRect(brX, brPhotoY + brPhotoH - 22, brW, 22);
  ctx.font = 'italic 8px Georgia, serif';
  ctx.fillStyle = "rgba(255,255,255,0.7)";
  ctx.fillText("Forensic evidence processing, State Lab", brX + 6, brPhotoY + brPhotoH - 8);

  // Bottom right headline
  const brHeadY = brPhotoY + brPhotoH + 12;
  ctx.font = 'bold 16px Georgia, "Times New Roman", serif';
  ctx.fillStyle = "#111";
  ctx.fillText("Forensic Lab Clears Backlog of 4,500 Cases", brX, brHeadY);
  ctx.font = 'italic 9px Georgia, serif';
  ctx.fillStyle = "#444";
  ctx.fillText("By Science Correspondent", brX, brHeadY + 15);

  ctx.font = '10px Georgia, "Times New Roman", serif';
  ctx.fillStyle = "#222";
  const brText = [
    "The Karnataka State Forensic Science Laboratory has cleared a backlog of 4,500 pending cases, thanks to the induction of 45 new forensic experts and the installation of advanced DNA sequencing equipment. The laboratory, which processes evidence for over 12,000 cases annually, had been grappling with delays averaging eight months.",
    "Director of the lab, Dr. S. Vasundhara, said the new automated systems have reduced the turnaround time for DNA analysis from six weeks to just ten days. \"Technology has been a game-changer for forensic science in Karnataka,\" she remarked. \"We are now among the fastest forensic labs in the country.\"",
  ];
  sy = brHeadY + 24;
  for (const para of brText) {
    sy = wrapTextJustified(ctx, para, brX, sy, brW, 13, 10) + 4;
  }

  // ---------- BOTTOM DIVIDER + FOOTER ----------
  const footerY = Math.max(sy + 10, botY + 600, H - 50);
  ctx.strokeStyle = "#444";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(ML, footerY);
  ctx.lineTo(W - MR, footerY);
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.font = '8px Georgia, serif';
  ctx.fillStyle = "#666";
  ctx.fillText("Published by The Crime Chronicle Printing Press, 84, M.G. Road, Bengaluru 560001 | Phone: 080-22334455 | www.crimechronicle.co.in", W / 2, footerY + 14);
  ctx.fillText("Editor: P. Ramachandran | RNI No. KAR/ENG/1954/12345 | Postal Regd. No. BNG/123/2024-26", W / 2, footerY + 24);
  ctx.fillText("Monday, June 15, 2026 | 12 Pages | Price: ₹5.00", W / 2, footerY + 34);

  return ctx.canvas;
}

// ==================== COMPONENT ====================

export default function Newspaper3D({ phase, dissolve = 0 }: { phase: number; dissolve?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const origRef = useRef<Float32Array | null>(null);
  const matRef = useRef<THREE.MeshPhysicalMaterial>(null);

  const canvas = useMemo(() => drawNewspaper(), []);
  const texture = useMemo(() => {
    const t = new THREE.CanvasTexture(canvas);
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.magFilter = THREE.LinearFilter;
    t.generateMipmaps = true;
    t.anisotropy = 8;
    return t;
  }, [canvas]);

  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(1, 1.4, 16, 20);
    return geo;
  }, []);

  useFrame(({ clock }) => {
    const mesh = meshRef.current;
    const mat = matRef.current;
    if (!mesh) return;

    const t = Math.max(0, Math.min(1, phase));
    const et = easeInOutCubic(t);

    if (mat) {
      mat.opacity = Math.max(0, 1 - dissolve * 1.5);
      mat.transparent = dissolve > 0.01 || t < 1;
    }

    mesh.position.lerpVectors(START_POS, END_POS, et);

    const s = START_SCALE + (END_SCALE - START_SCALE) * et;
    mesh.scale.setScalar(s);

    if (t < 0.6) {
      mesh.rotation.x = Math.sin(t * Math.PI * 5) * 0.5 * (1 - t);
      mesh.rotation.y = t * Math.PI * 4 + Math.sin(t * Math.PI * 2) * 0.3;
      mesh.rotation.z = Math.cos(t * Math.PI * 3.5) * 0.4 * (1 - t);
    } else {
      const settleT = (t - 0.6) / 0.4;
      const st = easeOutCubic(settleT);
      mesh.rotation.x *= 0.95;
      mesh.rotation.y += (Math.PI - mesh.rotation.y) * 0.05;
      mesh.rotation.z *= 0.95;
      mesh.position.y += Math.sin(clock.getElapsedTime() * 0.5) * 0.003 * (1 - st);
    }

    const geo = mesh.geometry as THREE.PlaneGeometry;
    const pos = geo.attributes.position.array as Float32Array;
    if (!origRef.current) {
      origRef.current = new Float32Array(pos);
    }
    const orig = origRef.current;
    const time = clock.getElapsedTime();

    for (let i = 0; i < pos.length / 3; i++) {
      const i3 = i * 3;
      const ox = orig[i3];
      const oy = orig[i3 + 1];
      const fold = Math.sin(ox * 5 + time * 1.2) * 0.025 * (1 - t * 0.6);
      const flutter = Math.sin(oy * 6 + time * 1.8) * 0.012 * Math.max(0, 1 - t * 1.2);
      const wind = Math.sin(ox * 3 + oy * 2 + time * 0.6) * 0.008;
      pos[i3] = ox;
      pos[i3 + 1] = oy;
      pos[i3 + 2] = fold + flutter + wind;
    }
    geo.attributes.position.needsUpdate = true;
    geo.computeVertexNormals();
  });

  return (
    <mesh ref={meshRef} geometry={geometry} castShadow receiveShadow>
      <meshPhysicalMaterial
        ref={matRef}
        map={texture}
        roughness={0.75}
        metalness={0}
        side={THREE.DoubleSide}
        clearcoat={0.02}
        clearcoatRoughness={0.9}
        envMapIntensity={0.2}
        transparent
      />
    </mesh>
  );
}
