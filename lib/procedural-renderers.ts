export interface PlaygroundState {
  // mgd-ocular-morphometrics: 0..4 expert severity grade, segmentation masks, Grad-CAM validation
  severityGrade: number;
  showMasks: boolean;
  showGradCam: boolean;
  // disease-gene-nlp: confidence threshold, temporal gene alias merging, polarity filter
  relationConfidence: number;
  mergeAliases: boolean;
  polarityFilter: 'ALL' | 'CAUSAL' | 'NON_CAUSAL';
  // thallus-social-simulation: OASIS simulation round, agent scale (K), shock event
  simulationRound: number;
  agentScaleK: number;
  shockActive: boolean;
  // pluto-visual-pipeline: active IPython kernel node (0..3), selected model node
  executionProgress: number;
  selectedModel: 'XGBoost' | 'PyTorch' | 'RandomForest';
  // enterprise-private-rag: RBAC role + BYOM / Platform model mode
  userRole: 'EXECUTIVE' | 'ANALYST' | 'AUDITOR';
  modelMode: 'BYOM' | 'PLATFORM';
}

export const INITIAL_PG_STATE: PlaygroundState = {
  severityGrade: 2,
  showMasks: true,
  showGradCam: true,
  relationConfidence: 0.72,
  mergeAliases: true,
  polarityFilter: 'ALL',
  simulationRound: 1,
  agentScaleK: 250,
  shockActive: true,
  executionProgress: 2,
  selectedModel: 'XGBoost',
  userRole: 'EXECUTIVE',
  modelMode: 'BYOM'
};

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

export function renderProjectSimulation(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  projectId: string,
  t: number,
  isPlayground: boolean,
  state: PlaygroundState
) {
  const time = t * 0.001;

  // Deep obsidian canvas backdrop
  ctx.fillStyle = '#08090B';
  ctx.fillRect(0, 0, w, h);

  // Subtle calibration grid (research) or dot-matrix (tech)
  const isResearch =
    projectId === 'mgd-ocular-morphometrics' || projectId === 'disease-gene-nlp';

  if (isResearch) {
    ctx.strokeStyle = 'rgba(240, 237, 230, 0.04)';
    ctx.lineWidth = 1;
    const gStep = isPlayground ? 32 : 22;
    for (let x = gStep; x < w; x += gStep) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = gStep; y < h; y += gStep) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
  } else {
    // Crisp IDE dot-matrix for tech systems
    ctx.fillStyle = 'rgba(240, 237, 230, 0.11)';
    const dStep = isPlayground ? 24 : 18;
    for (let x = dStep; x < w; x += dStep) {
      for (let y = dStep; y < h; y += dStep) {
        ctx.fillRect(x - 0.5, y - 0.5, 1, 1);
      }
    }
  }

  // =========================================================================
  // 1: OCULAR MORPHOMETRICS AI: Clinical IR Meibography + Segmentation + Grad-CAM
  // =========================================================================
  if (projectId === 'mgd-ocular-morphometrics') {
    const grade = isPlayground ? (state.severityGrade ?? 2) : 2;
    const showMasks = isPlayground ? (state.showMasks ?? true) : true;
    const showGradCam = isPlayground ? (state.showGradCam ?? true) : true;
    const degradation = grade / 4; // 0.0 -> 1.0

    // Clinical millimeter ruler along top & left in playground
    if (isPlayground) {
      ctx.strokeStyle = 'rgba(240, 237, 230, 0.18)';
      ctx.fillStyle = 'rgba(240, 237, 230, 0.45)';
      ctx.font = '8px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      for (let i = 0; i <= 10; i++) {
        const rx = w * 0.14 + (w * 0.68) * (i / 10);
        const tickH = i % 2 === 0 ? 6 : 3;
        ctx.beginPath();
        ctx.moveTo(rx, h * 0.09);
        ctx.lineTo(rx, h * 0.09 + tickH);
        ctx.stroke();
        if (i % 2 === 0) {
          ctx.fillText(`${i * 2}mm`, rx, h * 0.07);
        }
      }
    }

    // Infrared tarsal plate soft illumination gradient
    const irCx = w * 0.48;
    const irCy = h * 0.56;
    const irGrad = ctx.createRadialGradient(irCx, irCy, h * 0.05, irCx, irCy, w * 0.42);
    irGrad.addColorStop(0, 'rgba(220, 224, 230, 0.10)');
    irGrad.addColorStop(0.65, 'rgba(180, 188, 200, 0.04)');
    irGrad.addColorStop(1, 'rgba(8, 9, 11, 0)');
    ctx.fillStyle = irGrad;
    ctx.fillRect(0, 0, w, h);

    // Eyelid ROI spline helper
    const traceEyelid = () => {
      ctx.beginPath();
      ctx.moveTo(w * 0.14, h * 0.76);
      ctx.bezierCurveTo(w * 0.25, h * 0.15, w * 0.71, h * 0.15, w * 0.82, h * 0.76);
      ctx.quadraticCurveTo(w * 0.48, h * 0.86, w * 0.14, h * 0.76);
    };

    // Clip IR tissue shading inside eyelid ROI
    ctx.save();
    traceEyelid();
    ctx.clip();

    // Subtle IR tarsal texture noise bands
    for (let b = 0; b < 8; b++) {
      const by = h * 0.2 + b * (h * 0.08);
      ctx.fillStyle = b % 2 === 0 ? 'rgba(255,255,255,0.018)' : 'rgba(0,0,0,0.06)';
      ctx.fillRect(w * 0.12, by, w * 0.74, h * 0.04);
    }

    // Multi-stop Scientific Grad-CAM Heatmap over degraded / dropout zones
    if (showGradCam && grade > 0) {
      const camRegions = [
        { x: w * 0.34, y: h * 0.48, r: (isPlayground ? 74 : 42) * (0.45 + degradation * 0.65), w: 0.9 },
        { x: w * 0.53, y: h * 0.42, r: (isPlayground ? 86 : 48) * (0.5 + degradation * 0.7), w: 1.0 },
        { x: w * 0.68, y: h * 0.52, r: (isPlayground ? 68 : 38) * (0.45 + degradation * 0.6), w: 0.85 }
      ];
      camRegions.forEach((hs, idx) => {
        const pulse = 1 + Math.sin(time * 2.0 + idx) * 0.04;
        const grad = ctx.createRadialGradient(hs.x, hs.y, 1, hs.x, hs.y, hs.r * pulse);
        const alpha = (0.18 + degradation * 0.36) * hs.w;
        grad.addColorStop(0.0, `rgba(255, 59, 0, ${alpha})`);
        grad.addColorStop(0.35, `rgba(251, 146, 60, ${alpha * 0.7})`);
        grad.addColorStop(0.68, `rgba(56, 189, 248, ${alpha * 0.32})`);
        grad.addColorStop(1.0, 'rgba(15, 23, 42, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(hs.x, hs.y, hs.r * pulse, 0, Math.PI * 2);
        ctx.fill();
      });
    }
    ctx.restore();

    // Draw Eyelid ROI Segmentation Mask Boundary + anchor vertices
    traceEyelid();
    ctx.strokeStyle = showMasks
      ? 'rgba(56, 189, 248, 0.72)'
      : 'rgba(240, 237, 230, 0.2)';
    ctx.setLineDash(showMasks ? [5, 4] : []);
    ctx.lineWidth = showMasks ? 1.5 : 1;
    ctx.stroke();
    ctx.setLineDash([]);

    if (showMasks && isPlayground) {
      const anchors = [
        [w * 0.14, h * 0.76],
        [w * 0.32, h * 0.32],
        [w * 0.48, h * 0.25],
        [w * 0.64, h * 0.32],
        [w * 0.82, h * 0.76]
      ];
      anchors.forEach(([ax, ay]) => {
        ctx.fillStyle = '#38BDF8';
        ctx.fillRect(ax - 2.5, ay - 2.5, 5, 5);
      });
    }

    // Segmented Meibomian Glands (IR hyper-reflective acini + skeleton overlay + dropout mask)
    const glandCount = 14;
    let intactCount = 0;
    let totalTortuosity = 0;

    for (let i = 0; i < glandCount; i++) {
      const frac = (i + 0.5) / glandCount;
      const gx = w * (0.2 + frac * 0.56);
      const archTop = h * (0.27 + Math.pow((frac - 0.5) * 2, 2) * 0.25);
      const archBot = h * 0.76;

      // Realistic regional gland susceptibility (central-temporal glands atrophy earlier)
      const susceptibility =
        0.25 +
        (Math.sin(i * 1.7 + 0.4) + 1) * 0.25 +
        (i >= 5 && i <= 11 ? 0.28 : 0.04);
      const isEradicated = degradation > 0.2 && susceptibility * degradation > 0.54;
      const isBroken = !isEradicated && degradation > 0.15 && susceptibility * degradation > 0.31;
      if (!isEradicated) intactCount++;

      const dropoutRatio = isEradicated ? 0.84 : degradation * susceptibility * 0.58;
      const effectiveTop = archTop + (archBot - archTop) * Math.min(0.84, dropoutRatio);
      const twistAmp = (isPlayground ? 2.6 : 1.6) + degradation * (isPlayground ? 11.5 : 7.0);
      totalTortuosity += 1.04 + (twistAmp / 12) * 0.75;

      // Highlight dropout void polygon if gland is shortened/eradicated and masks are ON
      if (showMasks && (isEradicated || dropoutRatio > 0.22)) {
        ctx.fillStyle = 'rgba(255, 59, 0, 0.08)';
        ctx.strokeStyle = 'rgba(255, 59, 0, 0.38)';
        ctx.lineWidth = 0.8;
        ctx.setLineDash([2, 2]);
        ctx.fillRect(gx - 5, archTop, 10, Math.max(8, effectiveTop - archTop));
        ctx.strokeRect(gx - 5, archTop, 10, Math.max(8, effectiveTop - archTop));
        ctx.setLineDash([]);
      }

      const drawAciniSegment = (pStart: number, pEnd: number) => {
        const pts: { x: number; y: number }[] = [];
        const steps = 14;
        for (let s = 0; s <= steps; s++) {
          const p = pStart + (pEnd - pStart) * (s / steps);
          const y = effectiveTop + (archBot - effectiveTop) * p;
          const bend =
            Math.sin(p * Math.PI * (1.8 + degradation * 2.8) + i * 1.35 + time * 0.6) *
            twistAmp;
          pts.push({ x: gx + bend, y });
        }

        // 1. IR luminous gland body
        ctx.beginPath();
        pts.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
        ctx.strokeStyle = isEradicated
          ? 'rgba(240, 237, 230, 0.12)'
          : isBroken
          ? 'rgba(255, 59, 0, 0.72)'
          : 'rgba(240, 237, 230, 0.58)';
        ctx.lineWidth = isEradicated ? 2 : isPlayground ? 7 : 4.5;
        ctx.lineCap = 'round';
        ctx.stroke();

        // 2. Medial-axis morphological skeleton centerline
        if (showMasks && !isEradicated) {
          ctx.beginPath();
          pts.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
          ctx.strokeStyle = isBroken || degradation >= 0.5 ? '#FF3B00' : '#38BDF8';
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      };

      if (isBroken) {
        drawAciniSegment(0, 0.36);
        drawAciniSegment(0.56, 1);
      } else {
        drawAciniSegment(0, 1);
      }
    }

    // Calibrated Grad-CAM Colorbar Legend on right edge in playground
    if (isPlayground) {
      const barX = w * 0.91;
      const barY = h * 0.22;
      const barW = 10;
      const barH = h * 0.52;
      const cbGrad = ctx.createLinearGradient(0, barY + barH, 0, barY);
      cbGrad.addColorStop(0.0, '#0F172A');
      cbGrad.addColorStop(0.35, '#38BDF8');
      cbGrad.addColorStop(0.7, '#FB923C');
      cbGrad.addColorStop(1.0, '#FF3B00');
      ctx.fillStyle = cbGrad;
      ctx.fillRect(barX, barY, barW, barH);
      ctx.strokeStyle = 'rgba(240, 237, 230, 0.35)';
      ctx.lineWidth = 1;
      ctx.strokeRect(barX, barY, barW, barH);

      ctx.font = '8px "JetBrains Mono", monospace';
      ctx.fillStyle = 'rgba(240, 237, 230, 0.75)';
      ctx.textAlign = 'center';
      ctx.fillText('CAM', barX + barW / 2, barY - 7);
      ctx.fillText('1.0', barX + barW / 2, barY + 9);
      ctx.fillText('0.0', barX + barW / 2, barY + barH + 10);

      // Scientific morphometric telemetry footer
      const dropoutPct = Math.min(94, Math.round((1 - intactCount / glandCount) * 100 + degradation * 16));
      const meanTort = (totalTortuosity / glandCount).toFixed(2);
      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillStyle = 'rgba(240, 237, 230, 0.88)';
      ctx.fillText(
        `EXPERT CONSENSUS (n≥5): GRADE ${grade}/4 · DROPOUT AREA: ${dropoutPct}% · TORTUOSITY τ=${meanTort}`,
        w * 0.06,
        h * 0.93
      );
      ctx.textAlign = 'right';
      ctx.fillStyle = showGradCam ? '#FF3B00' : '#38BDF8';
      ctx.fillText(
        `SEG MASK: ${showMasks ? 'EYELID+GLANDS' : 'RAW IR'} · GRAD-CAM: ${showGradCam ? 'ON' : 'OFF'}`,
        w * 0.94,
        h * 0.93
      );
    }
  }

  // =========================================================================
  // 2: DISEASE-GENE LITERATURE NLP
  // Medical Journal Sentence Extraction -> Polarity NLP -> Temporal HGNC Alias Merge -> Lookup DB
  // =========================================================================
  else if (projectId === 'disease-gene-nlp') {
    const minConf = isPlayground ? (state.relationConfidence ?? 0.72) : 0.65;
    const mergeAliases = isPlayground ? (state.mergeAliases ?? true) : true;
    const polFilter = isPlayground ? (state.polarityFilter ?? 'ALL') : 'ALL';

    const col1X = w * 0.19; // PubMed Sentence Extracts
    const col2X = w * 0.5;  // Temporal HGNC Alias Resolver
    const col3X = w * 0.82; // Canonical Disease Lookup DB

    const corpus = [
      {
        year: '2017',
        pmid: 'PMID:2841',
        alias: 'GPR54',
        canonical: 'KISS1R',
        hgnc: 'HGNC:4510',
        snippet: 'GPR54 loss → CHH',
        y: h * 0.21,
        disIdx: 0,
        causal: true,
        conf: 0.94
      },
      {
        year: '2023',
        pmid: 'PMID:3719',
        alias: 'KISS1R',
        canonical: 'KISS1R',
        hgnc: 'HGNC:4510',
        snippet: 'KISS1R mut → CHH',
        y: h * 0.35,
        disIdx: 0,
        causal: true,
        conf: 0.97
      },
      {
        year: '2018',
        pmid: 'PMID:2984',
        alias: 'MLL2',
        canonical: 'KMT2D',
        hgnc: 'HGNC:7133',
        snippet: 'MLL2 trunc → Kabuki',
        y: h * 0.51,
        disIdx: 1,
        causal: true,
        conf: 0.89
      },
      {
        year: '2020',
        pmid: 'PMID:3210',
        alias: 'PARK2',
        canonical: 'PRKN',
        hgnc: 'HGNC:8607',
        snippet: 'PARK2 excl ↛ Ataxia',
        y: h * 0.67,
        disIdx: 2,
        causal: false,
        conf: 0.84
      },
      {
        year: '2024',
        pmid: 'PMID:3855',
        alias: 'PRKN',
        canonical: 'PRKN',
        hgnc: 'HGNC:8607',
        snippet: 'PRKN neg ↛ Ataxia',
        y: h * 0.81,
        disIdx: 2,
        causal: false,
        conf: 0.78
      }
    ];

    const canonicalGenes = [
      { symbol: 'KISS1R', hgnc: 'HGNC:4510', y: h * 0.28 },
      { symbol: 'KMT2D', hgnc: 'HGNC:7133', y: h * 0.51 },
      { symbol: 'PRKN', hgnc: 'HGNC:8607', y: h * 0.74 }
    ];

    const diseases = [
      { label: 'HYPOGONADISM', code: 'OMIM:146110', y: h * 0.28 },
      { label: 'KABUKI SYND.', code: 'OMIM:147920', y: h * 0.51 },
      { label: 'CEREB. ATAXIA', code: 'OMIM:164400', y: h * 0.74 }
    ];

    // Column Headers
    if (isPlayground) {
      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.fillStyle = 'rgba(240, 237, 230, 0.5)';
      ctx.textAlign = 'center';
      ctx.fillText('01 / SCRAPED SENTENCES', col1X, h * 0.08);
      ctx.fillText(
        mergeAliases ? '02 / HGNC TEMPORAL MERGE' : '02 / UNMERGED SYMBOLS',
        col2X,
        h * 0.08
      );
      ctx.fillText('03 / CANONICAL LOOKUP DB', col3X, h * 0.08);

      // Vertical temporal axis line
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.16)';
      ctx.setLineDash([2, 4]);
      ctx.beginPath();
      ctx.moveTo(col2X, h * 0.13);
      ctx.lineTo(col2X, h * 0.87);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Draw edges from abstracts -> symbol resolver -> disease DB
    corpus.forEach((doc, idx) => {
      const targetCanon = canonicalGenes.find((c) => c.symbol === doc.canonical)!;
      const midY = mergeAliases ? targetCanon.y : doc.y;
      const boxW = isPlayground ? 168 : 74;
      const boxH = isPlayground ? 28 : 15;

      // Left -> Center spline
      ctx.beginPath();
      ctx.moveTo(col1X + boxW * 0.5, doc.y);
      ctx.bezierCurveTo(
        (col1X + col2X) * 0.52,
        doc.y,
        (col1X + col2X) * 0.52,
        midY,
        col2X - (isPlayground ? 52 : 24),
        midY
      );
      const isRenamed = doc.alias !== doc.canonical;
      ctx.strokeStyle =
        mergeAliases && isRenamed
          ? 'rgba(56, 189, 248, 0.7)'
          : 'rgba(240, 237, 230, 0.25)';
      ctx.setLineDash(mergeAliases && isRenamed ? [4, 3] : []);
      ctx.lineWidth = mergeAliases && isRenamed ? 1.4 : 1;
      ctx.stroke();
      ctx.setLineDash([]);

      // Abstract Sentence Card
      drawRoundedRect(ctx, col1X - boxW * 0.5, doc.y - boxH * 0.5, boxW, boxH, 3);
      ctx.fillStyle = '#121318';
      ctx.fill();
      ctx.strokeStyle =
        mergeAliases && isRenamed
          ? 'rgba(56, 189, 248, 0.65)'
          : 'rgba(240, 237, 230, 0.2)';
      ctx.lineWidth = 1;
      ctx.stroke();

      if (isPlayground) {
        ctx.font = '8px "JetBrains Mono", monospace';
        ctx.textAlign = 'left';
        ctx.fillStyle = isRenamed ? '#38BDF8' : 'rgba(240, 237, 230, 0.55)';
        ctx.fillText(`${doc.year} · ${doc.pmid}`, col1X - boxW * 0.5 + 8, doc.y - 2);
        ctx.fillStyle = '#F0EDE6';
        ctx.fillText(doc.snippet, col1X - boxW * 0.5 + 8, doc.y + 9);
      }

      // Center -> Right Polarity Relation Arc
      const polMatch =
        polFilter === 'ALL' ||
        (polFilter === 'CAUSAL' && doc.causal) ||
        (polFilter === 'NON_CAUSAL' && !doc.causal);
      const active = doc.conf >= minConf && polMatch;
      const dis = diseases[doc.disIdx];

      if (!mergeAliases || idx === 0 || idx === 2 || idx === 3) {
        const sx = col2X + (isPlayground ? 52 : 24);
        const ex = col3X - (isPlayground ? 66 : 30);
        ctx.beginPath();
        ctx.moveTo(sx, midY);
        ctx.lineTo(ex, dis.y);
        ctx.strokeStyle = !active
          ? 'rgba(240, 237, 230, 0.08)'
          : doc.causal
          ? 'rgba(255, 59, 0, 0.85)'
          : 'rgba(56, 189, 248, 0.8)';
        ctx.setLineDash(doc.causal ? [] : [5, 4]);
        ctx.lineWidth = active ? 1.8 : 0.8;
        ctx.stroke();
        ctx.setLineDash([]);

        if (active) {
          const p = (time * 0.5 + idx * 0.24) % 1;
          const px = sx + (ex - sx) * p;
          const py = midY + (dis.y - midY) * p;
          ctx.beginPath();
          ctx.arc(px, py, isPlayground ? 3.5 : 2.5, 0, Math.PI * 2);
          ctx.fillStyle = doc.causal ? '#FF3B00' : '#38BDF8';
          ctx.fill();

          if (isPlayground) {
            ctx.font = '8px "JetBrains Mono", monospace';
            ctx.fillStyle = doc.causal ? '#FF3B00' : '#38BDF8';
            ctx.textAlign = 'center';
            ctx.fillText(
              doc.causal
                ? `CAUSED BY (${doc.conf.toFixed(2)})`
                : `NOT CAUSED BY (${doc.conf.toFixed(2)})`,
              (sx + ex) * 0.5,
              (midY + dis.y) * 0.5 - 7
            );
          }
        }
      }
    });

    // Middle Canonical / Unmerged Gene Nodes
    const middleItems = mergeAliases
      ? canonicalGenes.map((g) => ({ label: g.symbol, sub: g.hgnc, y: g.y, merged: true }))
      : corpus.map((d) => ({ label: d.alias, sub: d.year, y: d.y, merged: false }));

    middleItems.forEach((node) => {
      const bw = isPlayground ? 104 : 48;
      const bh = isPlayground ? (node.merged ? 32 : 24) : 16;
      drawRoundedRect(ctx, col2X - bw * 0.5, node.y - bh * 0.5, bw, bh, 3);
      ctx.fillStyle = node.merged ? 'rgba(56, 189, 248, 0.14)' : '#141417';
      ctx.fill();
      ctx.strokeStyle = node.merged ? '#38BDF8' : 'rgba(240, 237, 230, 0.35)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      if (isPlayground) {
        ctx.font = '9px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#F0EDE6';
        ctx.fillText(node.label, col2X, node.y + (node.merged ? -1 : 3));
        if (node.merged) {
          ctx.font = '8px "JetBrains Mono", monospace';
          ctx.fillStyle = '#38BDF8';
          ctx.fillText(node.sub, col2X, node.y + 10);
        }
      }
    });

    // Right Disease Lookup DB Nodes
    diseases.forEach((dn) => {
      const bw = isPlayground ? 132 : 60;
      const bh = isPlayground ? 32 : 17;
      drawRoundedRect(ctx, col3X - bw * 0.5, dn.y - bh * 0.5, bw, bh, 3);
      ctx.fillStyle = 'rgba(255, 59, 0, 0.12)';
      ctx.fill();
      ctx.strokeStyle = '#FF3B00';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      if (isPlayground) {
        ctx.font = '9px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#F0EDE6';
        ctx.fillText(dn.label, col3X, dn.y - 1);
        ctx.font = '8px "JetBrains Mono", monospace';
        ctx.fillStyle = 'rgba(255, 59, 0, 0.9)';
        ctx.fillText(dn.code, col3X, dn.y + 10);
      }
    });

    if (isPlayground) {
      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillStyle = 'rgba(240, 237, 230, 0.72)';
      ctx.fillText(
        `CORPUS: GOLD-STD MEDICAL JOURNALS · ALIAS RESOLUTION: ${mergeAliases ? 'MERGED TO LATEST SYMBOL' : 'UNMERGED'}`,
        w * 0.04,
        h * 0.94
      );
    }
  }

  // =========================================================================
  // 3: THALLUS: OASIS MULTI-AGENT SOCIAL SIMULATION ENGINE
  // Seed World -> Sharded Orgs -> Layoff Cascade -> Emergent Sentiment Sparkline
  // =========================================================================
  else if (projectId === 'thallus-social-simulation') {
    const round = isPlayground ? (state.simulationRound ?? 1) : 2;
    const scaleK = isPlayground ? (state.agentScaleK ?? 250) : 250;
    const shock = isPlayground ? (state.shockActive ?? true) : true;

    const simH = isPlayground ? h * 0.74 : h;
    const clusters = [
      { name: 'ORG-A [SEED / LAYOFF]', cx: w * 0.22, cy: simH * 0.5, color: '#FF3B00' },
      { name: 'PARTNER ORGS', cx: w * 0.52, cy: simH * 0.34, color: '#38BDF8' },
      { name: 'PUBLIC DISCOURSE', cx: w * 0.79, cy: simH * 0.56, color: '#F0EDE6' }
    ];

    // Seed Doc Node feeding OASIS world
    if (isPlayground) {
      drawRoundedRect(ctx, w * 0.03, simH * 0.12, 114, 34, 3);
      ctx.fillStyle = '#121318';
      ctx.fill();
      ctx.strokeStyle = 'rgba(240, 237, 230, 0.25)';
      ctx.stroke();
      ctx.font = '8px "JetBrains Mono", monospace';
      ctx.fillStyle = '#38BDF8';
      ctx.textAlign = 'left';
      ctx.fillText('SEED DOCS → OASIS', w * 0.04, simH * 0.12 + 13);
      ctx.fillStyle = 'rgba(240, 237, 230, 0.7)';
      ctx.fillText('RBAC: MULTI-TENANT', w * 0.04, simH * 0.12 + 25);

      ctx.beginPath();
      ctx.moveTo(w * 0.03 + 114, simH * 0.12 + 17);
      ctx.lineTo(clusters[0].cx - 32, clusters[0].cy - 32);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
      ctx.setLineDash([3, 3]);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Inter-org social feed channels
    const links = [
      [0, 1],
      [1, 2],
      [0, 2]
    ];
    links.forEach(([a, b], idx) => {
      const c1 = clusters[a];
      const c2 = clusters[b];
      ctx.beginPath();
      ctx.moveTo(c1.cx, c1.cy);
      ctx.lineTo(c2.cx, c2.cy);
      ctx.strokeStyle = shock ? 'rgba(255, 59, 0, 0.32)' : 'rgba(56, 189, 248, 0.22)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Multiple social feed message packets per channel
      for (let k = 0; k < 2; k++) {
        const p = (time * 0.42 + idx * 0.31 + k * 0.5 + round * 0.12) % 1;
        const px = c1.cx + (c2.cx - c1.cx) * p;
        const py = c1.cy + (c2.cy - c1.cy) * p;
        ctx.beginPath();
        ctx.arc(px, py, isPlayground ? 3 : 2, 0, Math.PI * 2);
        ctx.fillStyle = shock ? '#FF3B00' : '#38BDF8';
        ctx.fill();
      }
    });

    // Propagating layoff shockwave
    if (shock) {
      for (let i = 0; i < 3; i++) {
        const maxR = Math.min(w, simH) * 0.55;
        const r = (time * 46 + i * (maxR / 3)) % maxR;
        ctx.beginPath();
        ctx.arc(clusters[0].cx, clusters[0].cy, r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 59, 0, ${0.42 * (1 - r / maxR)})`;
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }
    }

    // Sharded agent mesh inside each cluster
    const count = Math.min(22, Math.max(8, Math.round(scaleK / 55) + 6));
    clusters.forEach((c, cIdx) => {
      const rad = isPlayground ? 52 : 30;

      // Dashed shard perimeter
      ctx.beginPath();
      ctx.arc(c.cx, c.cy, rad + 9, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(240, 237, 230, 0.14)';
      ctx.setLineDash([3, 3]);
      ctx.stroke();
      ctx.setLineDash([]);

      const pts: { x: number; y: number; hot: boolean }[] = [];
      for (let a = 0; a < count; a++) {
        const ang = (a / count) * Math.PI * 2 + time * (0.14 + cIdx * 0.04) + round * 0.35;
        const rOff = rad * (0.38 + ((a * 11) % 7) / 10);
        const hot = shock && (cIdx === 0 || (a + round) % 3 === 0);
        pts.push({
          x: c.cx + Math.cos(ang) * rOff,
          y: c.cy + Math.sin(ang) * rOff,
          hot
        });
      }

      // Internal mesh links
      ctx.strokeStyle = 'rgba(240, 237, 230, 0.1)';
      ctx.lineWidth = 0.7;
      for (let a = 0; a < pts.length; a++) {
        const n1 = pts[a];
        const n2 = pts[(a + 3) % pts.length];
        ctx.beginPath();
        ctx.moveTo(n1.x, n1.y);
        ctx.lineTo(n2.x, n2.y);
        ctx.stroke();
      }

      // Agent nodes
      pts.forEach((pt) => {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, isPlayground ? 3 : 2, 0, Math.PI * 2);
        ctx.fillStyle = pt.hot ? '#FF3B00' : c.color;
        ctx.fill();
      });

      if (isPlayground) {
        ctx.font = '8px "JetBrains Mono", monospace';
        ctx.fillStyle = '#F0EDE6';
        ctx.textAlign = 'center';
        ctx.fillText(c.name, c.cx, c.cy + rad + 22);
      }
    });

    // Bottom Live Emergent Sentiment Telemetry Chart (Playground)
    if (isPlayground) {
      const chartX = w * 0.04;
      const chartY = h * 0.76;
      const chartW = w * 0.92;
      const chartH = h * 0.18;

      drawRoundedRect(ctx, chartX, chartY, chartW, chartH, 3);
      ctx.fillStyle = 'rgba(18, 19, 24, 0.92)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(240, 237, 230, 0.16)';
      ctx.stroke();

      // Sparkline curves: Org-A Morale vs Public Polarization
      const samples = 32;
      const drawCurve = (color: string, phase: number, amp: number, bias: number) => {
        ctx.beginPath();
        for (let s = 0; s <= samples; s++) {
          const frac = s / samples;
          const x = chartX + 12 + (chartW - 24) * frac;
          const wave =
            Math.sin(frac * Math.PI * 3 + time * 1.4 + phase + round * 0.5) * amp +
            Math.cos(frac * Math.PI * 6 - time) * (amp * 0.35);
          const y = chartY + chartH * bias + wave;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      };

      drawCurve('#FF3B00', 0, shock ? 11 : 5, shock ? 0.48 : 0.62);
      drawCurve('#38BDF8', 1.7, 6, 0.62);

      const scaleLabel = scaleK >= 1000 ? '1,000,000' : `${scaleK},000`;
      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillStyle = '#F0EDE6';
      ctx.fillText(
        `OASIS ENGINE · AGENTS: ${scaleLabel} · ROUND: ${round} · THROUGHPUT: ${(scaleK * 0.18).toFixed(1)}K MSG/S`,
        chartX + 10,
        chartY + 14
      );
      ctx.textAlign = 'right';
      ctx.fillStyle = shock ? '#FF3B00' : '#38BDF8';
      ctx.fillText(
        shock ? 'EMERGENT CASCADE: LAYOFF SHOCK PROPAGATING' : 'EMERGENT STATE: EQUILIBRIUM',
        chartX + chartW - 10,
        chartY + 14
      );
    }
  }

  // =========================================================================
  // 4: PLUTO: BLENDER-STYLE VISUAL ML WORKFLOW EDITOR + IPYTHON KERNEL
  // Multi-branch DAG (Dataset -> Split -> FeatureEng + Model -> Eval & Python CodeGen)
  // =========================================================================
  else if (projectId === 'pluto-visual-pipeline') {
    const activeStep = isPlayground ? (state.executionProgress ?? 2) % 4 : 2;
    const modelName = isPlayground ? (state.selectedModel ?? 'XGBoost') : 'XGBoost';

    const nodeW = isPlayground ? 126 : 66;
    const nodeH = isPlayground ? 66 : 36;
    const graphH = isPlayground ? h * 0.72 : h;

    const nodes = [
      { id: 0, title: 'CSVDataset', io: 'df: DataFrame', param: 'rows=48,200', x: w * 0.05, y: graphH * 0.42 },
      { id: 1, title: 'FeaturePipeline', io: 'X_tr, X_te', param: 'StandardScaler()', x: w * 0.28, y: graphH * 0.26 },
      { id: 2, title: modelName, io: 'clf: Estimator', param: modelName === 'PyTorch' ? 'epochs=40 · adam' : 'n_est=200 · cv=5', x: w * 0.53, y: graphH * 0.48 },
      { id: 3, title: 'IPythonKernel', io: 'pipeline.py', param: 'local://8888', x: w * 0.77, y: graphH * 0.3 }
    ];

    const wires = [
      [0, 1],
      [1, 2],
      [2, 3],
      [1, 3] // residual validation wire to IPython eval
    ];

    wires.forEach(([a, b], wIdx) => {
      const n1 = nodes[a];
      const n2 = nodes[b];
      const sx = n1.x + nodeW;
      const sy = n1.y + nodeH * (wIdx === 3 ? 0.34 : 0.56);
      const ex = n2.x;
      const ey = n2.y + nodeH * (wIdx === 3 ? 0.34 : 0.56);
      const mx = (sx + ex) * 0.5;

      const isActiveWire = a < activeStep;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.bezierCurveTo(mx, sy, mx, ey, ex, ey);
      ctx.strokeStyle = isActiveWire
        ? '#FF3B00'
        : wIdx === 3
        ? 'rgba(56, 189, 248, 0.35)'
        : 'rgba(240, 237, 230, 0.28)';
      ctx.setLineDash(wIdx === 3 ? [4, 3] : []);
      ctx.lineWidth = isActiveWire ? 1.8 : 1.2;
      ctx.stroke();
      ctx.setLineDash([]);

      const p = (time * 0.7 + wIdx * 0.25) % 1;
      const u = 1 - p;
      const px = u * u * u * sx + 3 * u * u * p * mx + 3 * u * p * p * mx + p * p * p * ex;
      const py = u * u * u * sy + 3 * u * u * p * sy + 3 * u * p * p * ey + p * p * p * ey;

      ctx.beginPath();
      ctx.arc(px, py, isPlayground ? 3.5 : 2.2, 0, Math.PI * 2);
      ctx.fillStyle = isActiveWire || a === activeStep ? '#FF3B00' : '#38BDF8';
      ctx.fill();
    });

    // Draw Node Cards
    nodes.forEach((n) => {
      const isCur = n.id === activeStep;
      const isDone = n.id < activeStep;

      drawRoundedRect(ctx, n.x, n.y, nodeW, nodeH, 4);
      ctx.fillStyle = '#121318';
      ctx.fill();
      ctx.strokeStyle = isCur ? '#FF3B00' : isDone ? '#38BDF8' : 'rgba(240, 237, 230, 0.28)';
      ctx.lineWidth = isCur ? 1.8 : 1;
      ctx.stroke();

      // Header bar
      ctx.fillStyle = isCur ? '#FF3B00' : isDone ? 'rgba(56, 189, 248, 0.32)' : 'rgba(240, 237, 230, 0.12)';
      ctx.fillRect(n.x + 1, n.y + 1, nodeW - 2, isPlayground ? 18 : 10);

      // Typed sockets
      ctx.beginPath();
      ctx.arc(n.x, n.y + nodeH * 0.56, isPlayground ? 4 : 2.5, 0, Math.PI * 2);
      ctx.arc(n.x + nodeW, n.y + nodeH * 0.56, isPlayground ? 4 : 2.5, 0, Math.PI * 2);
      ctx.fillStyle = isCur ? '#FF3B00' : '#38BDF8';
      ctx.fill();

      if (isPlayground) {
        ctx.font = '9px "JetBrains Mono", monospace';
        ctx.fillStyle = '#FFFFFF';
        ctx.textAlign = 'center';
        ctx.fillText(n.title, n.x + nodeW * 0.5, n.y + 13);

        ctx.font = '8px "JetBrains Mono", monospace';
        ctx.fillStyle = '#38BDF8';
        ctx.fillText(n.io, n.x + nodeW * 0.5, n.y + 34);

        ctx.fillStyle = 'rgba(240, 237, 230, 0.65)';
        ctx.fillText(n.param, n.x + nodeW * 0.5, n.y + 47);

        ctx.fillStyle = isCur ? '#FF3B00' : isDone ? '#38BDF8' : 'rgba(240, 237, 230, 0.4)';
        ctx.fillText(
          isCur ? '● EXEC KERNEL' : isDone ? '✓ CACHED' : 'IDLE',
          n.x + nodeW * 0.5,
          n.y + nodeH - 7
        );
      }
    });

    // Live Generated Python + IPython Kernel Inspector
    if (isPlayground) {
      const pyLines = [
        `df = pd.read_csv("dataset.csv"); X, y = df.drop("target", axis=1), df["target"]`,
        `X_tr, X_te, y_tr, y_te = train_test_split(StandardScaler().fit_transform(X), y)`,
        `model = ${modelName === 'PyTorch' ? 'MLPClassifier(epochs=40)' : modelName === 'RandomForest' ? 'RandomForestClassifier(n_estimators=200)' : 'XGBClassifier(n_estimators=200)'}.fit(X_tr, y_tr)`,
        `score = model.score(X_te, y_te)  # Out[${activeStep + 1}]: F1=0.941 · exported pipeline.py`
      ];

      const boxX = w * 0.05;
      const boxY = h * 0.74;
      const boxW = w * 0.9;
      const boxH = h * 0.21;

      drawRoundedRect(ctx, boxX, boxY, boxW, boxH, 3);
      ctx.fillStyle = 'rgba(16, 17, 22, 0.95)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(240, 237, 230, 0.16)';
      ctx.stroke();

      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillStyle = '#38BDF8';
      ctx.fillText(`GENERATED PYTHON · IPYTHON KERNEL [CONNECTED · IN ${activeStep + 1}]`, boxX + 12, boxY + 16);

      pyLines.forEach((line, idx) => {
        const active = idx === activeStep;
        ctx.fillStyle = active ? '#FF3B00' : 'rgba(240, 237, 230, 0.48)';
        ctx.fillText(`${active ? '▶' : ' '} ${line}`, boxX + 12, boxY + 33 + idx * 13);
      });
    }
  }

  // =========================================================================
  // 5: PRIVATERAG: ENTERPRISE EXECUTIVE AI PLATFORM
  // Connectors -> Vector Embedding Lattice -> RBAC Policy Gate -> BYOM / Platform Agent
  // =========================================================================
  else {
    const role = isPlayground ? (state.userRole ?? 'EXECUTIVE') : 'EXECUTIVE';
    const modelMode = isPlayground ? (state.modelMode ?? 'BYOM') : 'BYOM';

    const connX = w * 0.14;
    const vecX = w * 0.42;
    const gateX = w * 0.61;
    const agentX = w * 0.84;

    const sources = [
      { label: 'BOARD & M&A', tier: 'EXECUTIVE', y: h * 0.23 },
      { label: 'ERP / FINANCE', tier: 'ANALYST', y: h * 0.41 },
      { label: 'SLACK / CRM', tier: 'ANALYST', y: h * 0.59 },
      { label: 'AUDIT VAULT', tier: 'AUDITOR', y: h * 0.77 }
    ];

    const isAllowed = (tier: string) => {
      if (role === 'EXECUTIVE') return true;
      if (role === 'ANALYST') return tier === 'ANALYST';
      return tier === 'AUDITOR';
    };

    // Header labels
    if (isPlayground) {
      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(240, 237, 230, 0.5)';
      ctx.fillText('01 / CONNECTORS', connX, h * 0.09);
      ctx.fillText('02 / EMBEDDED VECTOR DB', vecX, h * 0.09);
      ctx.fillStyle = '#FF3B00';
      ctx.fillText(`03 / RBAC [${role}]`, gateX, h * 0.09);
      ctx.fillStyle = '#38BDF8';
      ctx.fillText(`04 / ${modelMode} AGENT`, agentX, h * 0.09);
    }

    sources.forEach((src, idx) => {
      const allowed = isAllowed(src.tier);
      const bw = isPlayground ? 104 : 46;
      const bh = isPlayground ? 26 : 14;

      // Connector Box
      drawRoundedRect(ctx, connX - bw * 0.5, src.y - bh * 0.5, bw, bh, 3);
      ctx.fillStyle = '#121318';
      ctx.fill();
      ctx.strokeStyle = allowed ? 'rgba(56, 189, 248, 0.65)' : 'rgba(255, 59, 0, 0.4)';
      ctx.lineWidth = 1;
      ctx.stroke();

      if (isPlayground) {
        ctx.font = '8px "JetBrains Mono", monospace';
        ctx.fillStyle = allowed ? '#F0EDE6' : 'rgba(240, 237, 230, 0.4)';
        ctx.textAlign = 'center';
        ctx.fillText(src.label, connX, src.y + 3);
      }

      // Connector -> Vector DB line
      ctx.beginPath();
      ctx.moveTo(connX + bw * 0.5, src.y);
      ctx.lineTo(vecX - (isPlayground ? 32 : 16), src.y);
      ctx.strokeStyle = 'rgba(240, 237, 230, 0.2)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Embedded Vector Matrix (4x2 mini tensor cells)
      const cols = isPlayground ? 4 : 3;
      for (let v = 0; v < cols; v++) {
        const vx = vecX - (cols - 1) * 7 + v * 14;
        ctx.fillStyle = allowed ? 'rgba(56, 189, 248, 0.28)' : 'rgba(255, 59, 0, 0.22)';
        ctx.strokeStyle = allowed ? '#38BDF8' : '#FF3B00';
        ctx.fillRect(vx - 4.5, src.y - 5, 9, 10);
        ctx.strokeRect(vx - 4.5, src.y - 5, 9, 10);
      }

      // Vector -> RBAC Policy Gate -> Agent
      const vecEnd = vecX + (cols - 1) * 7 + 8;
      ctx.beginPath();
      ctx.moveTo(vecEnd, src.y);
      if (allowed) {
        ctx.lineTo(gateX, src.y);
        ctx.lineTo(agentX - (isPlayground ? 26 : 14), h * 0.5);
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.72)';
        ctx.lineWidth = 1.4;
      } else {
        ctx.lineTo(gateX - 8, src.y);
        ctx.strokeStyle = 'rgba(255, 59, 0, 0.5)';
        ctx.setLineDash([3, 3]);
        ctx.lineWidth = 1;
      }
      ctx.stroke();
      ctx.setLineDash([]);

      if (isPlayground) {
        ctx.font = '8px "JetBrains Mono", monospace';
        ctx.textAlign = 'right';
        ctx.fillStyle = allowed ? '#38BDF8' : '#FF3B00';
        ctx.fillText(allowed ? 'ALLOW ✓' : 'DENY ✕', gateX - 6, src.y - 6);
      }

      if (allowed) {
        const p = (time * 0.52 + idx * 0.21) % 1;
        const ax = agentX - (isPlayground ? 26 : 14);
        const px = vecEnd + (ax - vecEnd) * p;
        const py =
          px <= gateX
            ? src.y
            : src.y + (h * 0.5 - src.y) * ((px - gateX) / Math.max(1, ax - gateX));
        ctx.beginPath();
        ctx.arc(px, py, isPlayground ? 3.2 : 2.2, 0, Math.PI * 2);
        ctx.fillStyle = '#38BDF8';
        ctx.fill();
      }
    });

    // Vertical RBAC Enforcement Barrier
    ctx.beginPath();
    ctx.moveTo(gateX, h * 0.14);
    ctx.lineTo(gateX, h * 0.86);
    ctx.strokeStyle = '#FF3B00';
    ctx.setLineDash([5, 4]);
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.setLineDash([]);

    // BYOM / Platform Agent Core
    const ay = h * 0.5;
    const coreR = isPlayground ? 24 : 14;
    ctx.beginPath();
    ctx.arc(agentX, ay, coreR, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 59, 0, 0.18)';
    ctx.fill();
    ctx.strokeStyle = '#FF3B00';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    const pulseR = ((time * 30) % (isPlayground ? 54 : 30)) + coreR;
    ctx.beginPath();
    ctx.arc(agentX, ay, pulseR, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(255, 59, 0, ${0.42 * (1 - (pulseR - coreR) / 54)})`;
    ctx.lineWidth = 1;
    ctx.stroke();

    if (isPlayground) {
      ctx.font = '8px "JetBrains Mono", monospace';
      ctx.fillStyle = '#F0EDE6';
      ctx.textAlign = 'center';
      ctx.fillText(modelMode === 'BYOM' ? 'BYOM VPC' : 'PLATFORM', agentX, ay + 3);

      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillStyle = 'rgba(240, 237, 230, 0.78)';
      ctx.fillText(
        `EXECUTION CONTEXT: ${modelMode === 'BYOM' ? 'CUSTOMER VPC MODEL' : 'BUILT-IN ENTERPRISE LLM'} · CLEARANCE: ${role}`,
        w * 0.05,
        h * 0.93
      );
    }
  }
}
