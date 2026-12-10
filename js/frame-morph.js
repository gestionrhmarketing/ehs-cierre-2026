/**
 * Motor visual continuo (60fps en Safari) — EHS Integral | Cierre anual 2026
 * Réplica 1:1 de la arquitectura visual de 12 capítulos:
 * - UN SOLO marco persistente (#persistentFrame) de borde a borde, sin blur ni bordes de color.
 * - Paleta grafito (#11141A/#181C24), azul corporativo oficial EHS Integral (#1C5E98/#143B63/#3F70B2),
 *   blanco puro (#FFFFFF) y grises neutros (#A3AAB6/#747C8A) para 2025.
 * - Las 2 barras de Facturación (cap. 2) se separan y viajan físicamente hasta formar
 *   las 12 parejas mensuales (cap. 3).
 * - Cap. 5 (Metas 2026): barra gris debajo de Base 2025 (100%) que cambia completa a azul EHS al cruzarla.
 * - Cap. 7 (Quiénes somos): texto narrativo limpio sin cuadros.
 * - Cap. 8 (Personas): puntos que se encienden uno por uno con el scroll (6 → 10).
 * - Cap. 10 (Crecimiento): 4 barras principales sin utilidad ni margen.
 * - Cap. 12 (Cierre): 3 líneas convergentes en azul EHS.
 */

const SVG_NS = 'http://www.w3.org/2000/svg';
const NUM_FONT = '"DM Sans", -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif';

function clamp(v, min = 0, max = 1) {
  return v < min ? min : v > max ? max : v;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function band(t, enterStart, enterEnd, exitStart, exitEnd) {
  const enter = smoothstep(enterStart, enterEnd, t);
  const exit = exitStart === null ? 1 : 1 - smoothstep(exitStart, exitEnd, t);
  return clamp(enter * exit);
}

function el(tag, attrs = {}, parent = null) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    node.setAttribute(k, String(v));
  }
  if (parent) parent.appendChild(node);
  return node;
}

export function formatMXN(value, decimals = 2) {
  return (
    '$' +
    value.toLocaleString('es-MX', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })
  );
}

export function formatCompactK(value) {
  if (value >= 1000000) {
    return '$' + (value / 1000000).toFixed(2) + 'M';
  }
  return '$' + Math.round(value / 1000) + 'k';
}

export function createFrameMorph(svgEl, data) {
  svgEl.innerHTML = '';
  svgEl.setAttribute('viewBox', '0 0 1600 900');
  svgEl.setAttribute('preserveAspectRatio', 'xMidYMid slice');

  const chFact = data.chapters[1];
  const chMensual = data.chapters[2];
  const chIng = data.chapters[3];
  const chServ = data.chapters[4];
  const chMetas26 = data.chapters[5];
  const chCartera = data.chapters[6];
  const chPersonas = data.chapters[7];
  const chAprend = data.chapters[8];
  const chCrec = data.chapters[9];
  const chMetas27 = data.chapters[10];
  const chCierre = data.chapters[11];

  // ---------- Defs: solo gradientes GPU (CERO feGaussianBlur) ----------
  const defs = el('defs', {}, svgEl);

  const gridPattern = el('pattern', { id: 'panelGrid', width: '72', height: '72', patternUnits: 'userSpaceOnUse' }, defs);
  el('path', { d: 'M 72 0 L 0 0 0 72', fill: 'none', stroke: 'rgba(255, 255, 255, 0.05)', 'stroke-width': '1' }, gridPattern);

  const gCoverBase = el('linearGradient', { id: 'gradCoverBase', x1: '0%', y1: '100%', x2: '100%', y2: '0%' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#11141a' }, gCoverBase);
  el('stop', { offset: '52%', 'stop-color': '#181c24' }, gCoverBase);
  el('stop', { offset: '84%', 'stop-color': '#132a45' }, gCoverBase);
  el('stop', { offset: '100%', 'stop-color': '#143b63' }, gCoverBase);

  const gCoverBloom = el('radialGradient', { id: 'gradCoverBloom', cx: '85%', cy: '18%', r: '58%' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#1c5e98', 'stop-opacity': '0.52' }, gCoverBloom);
  el('stop', { offset: '40%', 'stop-color': '#143b63', 'stop-opacity': '0.32' }, gCoverBloom);
  el('stop', { offset: '74%', 'stop-color': '#1b1f28', 'stop-opacity': '0.08' }, gCoverBloom);
  el('stop', { offset: '100%', 'stop-color': '#11141a', 'stop-opacity': '0' }, gCoverBloom);

  const gDiagSoft = el('linearGradient', { id: 'gradDiagSoft', x1: '0%', y1: '20%', x2: '100%', y2: '58%' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#1c5e98', 'stop-opacity': '0' }, gDiagSoft);
  el('stop', { offset: '34%', 'stop-color': '#1c5e98', 'stop-opacity': '0.09' }, gDiagSoft);
  el('stop', { offset: '50%', 'stop-color': '#3f70b2', 'stop-opacity': '0.2' }, gDiagSoft);
  el('stop', { offset: '66%', 'stop-color': '#143b63', 'stop-opacity': '0.09' }, gDiagSoft);
  el('stop', { offset: '100%', 'stop-color': '#11141a', 'stop-opacity': '0' }, gDiagSoft);

  const gGrayBar = el('linearGradient', { id: 'gradGrayBar', x1: '0%', y1: '0%', x2: '0%', y2: '100%' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#a3aab6' }, gGrayBar);
  el('stop', { offset: '100%', 'stop-color': '#747c8a' }, gGrayBar);

  const gBrandBar = el('linearGradient', { id: 'gradBrandBar', x1: '0%', y1: '0%', x2: '0%', y2: '100%' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#3f70b2' }, gBrandBar);
  el('stop', { offset: '50%', 'stop-color': '#1c5e98' }, gBrandBar);
  el('stop', { offset: '100%', 'stop-color': '#0f3052' }, gBrandBar);

  const gLineMerge = el('linearGradient', { id: 'gradLineMerge', gradientUnits: 'userSpaceOnUse', x1: '860', y1: '0', x2: '1480', y2: '0' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#143b63', 'stop-opacity': '0.72' }, gLineMerge);
  el('stop', { offset: '62%', 'stop-color': '#1c5e98', 'stop-opacity': '0.96' }, gLineMerge);
  el('stop', { offset: '100%', 'stop-color': '#ffffff', 'stop-opacity': '1' }, gLineMerge);

  // ========================================================================
  // 0. UN SOLO MARCO PERSISTENTE DE BORDE A BORDE
  // ========================================================================
  const gPersistentFrame = el('g', { id: 'persistentFrame' }, svgEl);
  const frameBase = el('rect', { x: '0', y: '0', width: '1600', height: '900', rx: '0', fill: 'url(#gradCoverBase)' }, gPersistentFrame);
  const frameGrid = el('rect', { x: '0', y: '0', width: '1600', height: '900', rx: '0', fill: 'url(#panelGrid)' }, gPersistentFrame);
  const frameBloom = el('rect', { x: '0', y: '0', width: '1600', height: '900', rx: '0', fill: 'url(#gradCoverBloom)' }, gPersistentFrame);
  const frameDark = el('rect', { x: '0', y: '0', width: '1600', height: '900', rx: '0', fill: '#101319', opacity: '0' }, gPersistentFrame);

  const gCoverLight = el('g', {}, svgEl);
  const coverBeam1 = el('polygon', { points: '880,0 1340,0 860,900 400,900', fill: 'url(#gradDiagSoft)' }, gCoverLight);
  const coverBeam2 = el('polygon', { points: '1200,0 1600,0 1180,900 860,900', fill: 'url(#gradDiagSoft)', opacity: '0.72' }, gCoverLight);
  const coverGuideLine = el('line', { x1: '1160', y1: '0', x2: '700', y2: '900', stroke: 'rgba(255, 255, 255, 0.22)', 'stroke-width': '1.4' }, gCoverLight);

  // ========================================================================
  // 1 & 2. FACTURACIÓN (2 barras anchas) <-> MES POR MES (12 pares)
  // ========================================================================
  const vBox = { x: 0, y: 418, w: 1600, h: 272 };
  const vTrackX = 90;
  const vTrackW = 1420;
  const bar1Y = 446;
  const bar2Y = 562;
  const barH = 98;
  const ratio2025 = chFact.revenue.previous / chFact.revenue.current;

  const rBox = { x: 744, y: 0, w: 856, h: 900 };
  const mL = 824;
  const mR = 1510;
  const mT = 228;
  const mB = 648;
  const mH = mB - mT;
  const mMax = chMensual.scaleMax;
  const mSlot = (mR - mL) / chMensual.months.length;

  const gFactTracks = el('g', { opacity: '0' }, svgEl);
  el('rect', { x: vTrackX, y: bar1Y, width: vTrackW, height: barH, rx: '10', fill: 'rgba(32, 37, 47, 0.86)' }, gFactTracks);
  el('rect', { x: vTrackX, y: bar2Y, width: vTrackW, height: barH, rx: '10', fill: 'rgba(32, 37, 47, 0.86)' }, gFactTracks);

  const gMonthlyChrome = el('g', { opacity: '0' }, svgEl);
  el('rect', { x: mL, y: '166', width: '12', height: '12', rx: '3', fill: '#1c5e98' }, gMonthlyChrome);
  el('text', { x: mL + 20, y: '177', fill: '#ffffff', 'font-size': '14', 'font-weight': '600', 'font-family': NUM_FONT }, gMonthlyChrome).textContent = '2026';
  el('rect', { x: mL + 82, y: '166', width: '12', height: '12', rx: '3', fill: '#9ca3af' }, gMonthlyChrome);
  el('text', { x: mL + 102, y: '177', fill: '#d7dbe2', 'font-size': '14', 'font-weight': '500', 'font-family': NUM_FONT }, gMonthlyChrome).textContent = '2025';
  el('text', { x: mR, y: '177', 'text-anchor': 'end', fill: '#d7dbe2', 'font-size': '14', 'font-weight': '600' }, gMonthlyChrome).textContent = '4 meses de 2026 arriba de $1M';

  [0, 300000, 600000, 900000, 1200000].forEach((tick) => {
    const y = mB - (tick / mMax) * mH;
    el('line', { x1: mL, y1: y, x2: mR, y2: y, stroke: tick === 0 ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.09)' }, gMonthlyChrome);
    el('text', { x: mL - 14, y: y + 4, 'text-anchor': 'end', fill: '#98a0ae', 'font-size': '12.5', 'font-family': NUM_FONT, style: 'font-variant-numeric: tabular-nums;' }, gMonthlyChrome).textContent = tick === 0 ? '$0' : tick >= 1000000 ? `$${(tick / 1000000).toFixed(1)}M` : `$${tick / 1000}k`;
  });

  const gMorphBars = el('g', { id: 'sharedMorphBars', opacity: '0' }, svgEl);
  const totalMonths = chMensual.months.length;
  const segW25 = (vTrackW * ratio2025) / totalMonths;
  const segW26 = vTrackW / totalMonths;

  const morphItems = chMensual.months.map((m, i) => {
    const cx = mL + mSlot * i + mSlot / 2;
    const v25 = { x: vTrackX + segW25 * i, y: bar1Y, w: segW25 + 0.9, h: barH };
    const v26 = { x: vTrackX + segW26 * i, y: bar2Y, w: segW26 + 0.9, h: barH };
    const mh25 = Math.max(4, (m.y2025 / mMax) * mH);
    const mh26 = Math.max(4, (m.y2026 / mMax) * mH);
    const m25 = { x: cx - 16, y: mB - mh25, w: 14, h: mh25 };
    const m26 = { x: cx + 2, y: mB - mh26, w: 17, h: mh26 };

    const r25 = el('rect', { x: v25.x, y: v25.y, width: v25.w, height: v25.h, rx: '0', fill: 'url(#gradGrayBar)' }, gMorphBars);
    const r26 = el('rect', { x: v26.x, y: v26.y, width: v26.w, height: v26.h, rx: '0', fill: 'url(#gradBrandBar)' }, gMorphBars);

    el('text', { x: cx, y: mB + 26, 'text-anchor': 'middle', fill: m.highlight ? '#ffffff' : '#98a0ae', 'font-size': '13', 'font-weight': m.highlight ? '700' : '500' }, gMonthlyChrome).textContent = m.short;
    if (m.y2026 < m.y2025) {
      el('circle', { cx: cx, cy: mB + 40, r: '2.8', fill: '#98a0ae', opacity: '0.8' }, gMonthlyChrome);
    }
    if (m.highlight) {
      el('rect', { x: cx - 34, y: m26.y - 36, width: '84', height: '26', rx: '6', fill: '#1b2029' }, gMonthlyChrome);
      el('text', { x: cx + 8, y: m26.y - 19, 'text-anchor': 'middle', fill: '#ffffff', 'font-size': '12', 'font-weight': '700', 'font-family': NUM_FONT, style: 'font-variant-numeric: tabular-nums;' }, gMonthlyChrome).textContent = formatCompactK(m.y2026);
    }
    return { v25, v26, m25, m26, r25, r26 };
  });

  el('text', { x: (mL + mR) / 2, y: '726', 'text-anchor': 'middle', fill: '#98a0ae', 'font-size': '12.5' }, gMonthlyChrome).textContent = 'Enero–diciembre · Misma escala MXN · Picos 2026 en Mayo ($1.02M) y Octubre ($1.15M)';

  // Etiquetas sobre las 2 barras de Facturación
  const gFactLabels = el('g', { opacity: '0' }, svgEl);
  el('text', { x: vTrackX + 28, y: bar1Y + 61, fill: '#11141a', 'font-size': '34', 'font-weight': '700', 'font-family': NUM_FONT, style: 'font-variant-numeric: tabular-nums;' }, gFactLabels).textContent = formatMXN(chFact.revenue.previous);
  el('text', { x: vTrackX + vTrackW - 28, y: bar1Y + 46, 'text-anchor': 'end', fill: '#d7dbe2', 'font-size': '18', 'font-weight': '600' }, gFactLabels).textContent = '2025 · Facturado anual';
  el('text', { x: vTrackX + vTrackW - 28, y: bar1Y + 71, 'text-anchor': 'end', fill: '#98a0ae', 'font-size': '15' }, gFactLabels).textContent = 'Base comparativa (MXN)';

  el('text', { x: vTrackX + 28, y: bar2Y + 62, fill: '#ffffff', 'font-size': '38', 'font-weight': '700', 'font-family': NUM_FONT, style: 'font-variant-numeric: tabular-nums;' }, gFactLabels).textContent = formatMXN(chFact.revenue.current) + ' MXN';
  el('text', { x: vTrackX + vTrackW - 28, y: bar2Y + 46, 'text-anchor': 'end', fill: '#ffffff', 'font-size': '20', 'font-weight': '700' }, gFactLabels).textContent = '2026 · Facturado anual';
  el('text', { x: vTrackX + vTrackW - 28, y: bar2Y + 71, 'text-anchor': 'end', fill: '#d7e3f2', 'font-size': '15', 'font-weight': '500' }, gFactLabels).textContent = 'Enero–diciembre';

  const metaX = vTrackX + vTrackW * ratio2025;
  const gFactMeta = el('g', { opacity: '0' }, gFactLabels);
  el('line', { x1: metaX, y1: bar1Y - 12, x2: metaX, y2: bar2Y + barH + 12, stroke: '#ffffff', 'stroke-width': '1.5', 'stroke-dasharray': '5 5', opacity: '0.7' }, gFactMeta);
  el('rect', { x: metaX - 84, y: bar1Y - 36, width: '168', height: '24', rx: '6', fill: '#1b2029' }, gFactMeta);
  el('text', { x: metaX, y: bar1Y - 20, 'text-anchor': 'middle', fill: '#d7dbe2', 'font-size': '12.5', 'font-weight': '600' }, gFactMeta).textContent = 'Referencia 2025 (100%)';

  // ========================================================================
  // 2B. INGRESOS 2025 VS 2026 (MES POR MES · COBRANZA EHS ENE–NOV)
  // ========================================================================
  const gIng = el('g', { opacity: '0' }, svgEl);
  el('rect', { x: mL, y: '166', width: '12', height: '12', rx: '3', fill: '#1c5e98' }, gIng);
  el('text', { x: mL + 20, y: '177', fill: '#ffffff', 'font-size': '14', 'font-weight': '600', 'font-family': NUM_FONT }, gIng).textContent = '2026';
  el('rect', { x: mL + 82, y: '166', width: '12', height: '12', rx: '3', fill: '#9ca3af' }, gIng);
  el('text', { x: mL + 102, y: '177', fill: '#d7dbe2', 'font-size': '14', 'font-weight': '500', 'font-family': NUM_FONT }, gIng).textContent = '2025';
  el('text', { x: mR, y: '177', 'text-anchor': 'end', fill: '#d7dbe2', 'font-size': '14', 'font-weight': '600' }, gIng).textContent = '7 de 11 meses arriba de 2025';

  const ingMax = chIng.scaleMax;
  const ingSlot = (mR - mL) / chIng.months.length;
  [0, 500000, 1000000, 1500000].forEach((tick) => {
    const y = mB - (tick / ingMax) * mH;
    el('line', { x1: mL, y1: y, x2: mR, y2: y, stroke: tick === 0 ? 'rgba(255,255,255,0.28)' : 'rgba(255,255,255,0.09)' }, gIng);
    el('text', { x: mL - 14, y: y + 4, 'text-anchor': 'end', fill: '#98a0ae', 'font-size': '12.5', 'font-family': NUM_FONT, style: 'font-variant-numeric: tabular-nums;' }, gIng).textContent = tick === 0 ? '$0' : tick >= 1000000 ? `$${(tick / 1000000).toFixed(1)}M` : `$${tick / 1000}k`;
  });

  const ingBars = chIng.months.map((m, i) => {
    const cx = mL + ingSlot * i + ingSlot / 2;
    const h25 = Math.max(4, (m.y2025 / ingMax) * mH);
    const h26 = Math.max(4, (m.y2026 / ingMax) * mH);
    const r25 = el('rect', { x: (cx - 16).toFixed(1), y: mB, width: '14', height: '0', rx: '4', fill: 'url(#gradGrayBar)' }, gIng);
    const r26 = el('rect', { x: (cx + 2).toFixed(1), y: mB, width: '17', height: '0', rx: '4', fill: 'url(#gradBrandBar)' }, gIng);
    el('text', { x: cx, y: mB + 26, 'text-anchor': 'middle', fill: m.highlight ? '#ffffff' : '#98a0ae', 'font-size': '13', 'font-weight': m.highlight ? '700' : '500' }, gIng).textContent = m.short;
    if (m.y2026 < m.y2025) {
      el('circle', { cx: cx, cy: mB + 40, r: '2.8', fill: '#98a0ae', opacity: '0.8' }, gIng);
    }
    if (m.highlight) {
      el('rect', { x: cx - 34, y: mB - h26 - 36, width: '84', height: '26', rx: '6', fill: '#1b2029' }, gIng);
      el('text', { x: cx + 8, y: mB - h26 - 19, 'text-anchor': 'middle', fill: '#ffffff', 'font-size': '12', 'font-weight': '700', 'font-family': NUM_FONT, style: 'font-variant-numeric: tabular-nums;' }, gIng).textContent = formatCompactK(m.y2026);
    }
    return { r25, r26, h25, h26 };
  });

  el('text', { x: (mL + mR) / 2, y: '726', 'text-anchor': 'middle', fill: '#98a0ae', 'font-size': '12.5' }, gIng).textContent = 'Enero–noviembre · Solo EHS · Picos 2026 en Junio ($901k) y Octubre ($1.37M)';

  // ========================================================================
  // 3. NÚMERO DE SERVICIOS (Cursos 262 vs 273 + Servicios 133 vs 195 + Pendientes)
  // ========================================================================
  const gServ = el('g', { opacity: '0' }, svgEl);
  el('text', { x: '816', y: '170', fill: '#98a0ae', 'font-size': '13.5', 'font-weight': '600', 'letter-spacing': '1.6' }, gServ).textContent = 'CURSOS IMPARTIDOS · 2025 VS. 2026';
  el('rect', { x: '816', y: '198', width: '680', height: '42', rx: '8', fill: 'rgba(255,255,255,0.06)' }, gServ);
  const sBar25 = el('rect', { x: '816', y: '198', width: '0', height: '42', rx: '8', fill: 'url(#gradGrayBar)' }, gServ);
  el('text', { x: '834', y: '225', fill: '#11141a', 'font-size': '19', 'font-weight': '700', 'font-family': NUM_FONT }, gServ).textContent = '2025 · 262 cursos';

  el('rect', { x: '816', y: '254', width: '680', height: '52', rx: '8', fill: 'rgba(255,255,255,0.06)' }, gServ);
  const sBar26 = el('rect', { x: '816', y: '254', width: '0', height: '52', rx: '8', fill: 'url(#gradBrandBar)' }, gServ);
  el('text', { x: '834', y: '287', fill: '#ffffff', 'font-size': '22', 'font-weight': '700', 'font-family': NUM_FONT }, gServ).textContent = '2026 · 273 cursos (+11)';

  el('text', { x: '816', y: '364', fill: '#98a0ae', 'font-size': '13.5', 'font-weight': '600', 'letter-spacing': '1.6' }, gServ).textContent = 'SERVICIOS, NORMAS Y CARTERA (2025 VS. 2026)';
  const servCards = [
    { x: 816, y: 386, w: 328, h: 148, big: '195', lbl: 'Servicios 2026 (vs. 133 en 2025)', accent: true },
    { x: 1168, y: 386, w: 328, h: 148, big: '63', lbl: 'Clientes atendidos en 2026', accent: false },
    { x: 816, y: 554, w: 212, h: 122, big: '32', lbl: 'Clientes nuevos', accent: false },
    { x: 1050, y: 554, w: 212, h: 122, big: '—', lbl: 'Normas entregadas', accent: false },
    { x: 1284, y: 554, w: 212, h: 122, big: '—', lbl: 'Clientes de RH', accent: false },
  ];
  servCards.forEach((c) => {
    el('rect', { x: c.x, y: c.y, width: c.w, height: c.h, rx: '10', fill: c.accent ? 'rgba(28,94,152,0.26)' : 'rgba(28,33,43,0.9)' }, gServ);
    el('text', { x: c.x + 24, y: c.y + (c.h > 130 ? 74 : 62), fill: c.big === '—' ? '#98a0ae' : '#ffffff', 'font-size': c.h > 130 ? '54' : '42', 'font-weight': '700', 'font-family': NUM_FONT, style: 'font-variant-numeric: tabular-nums;' }, gServ).textContent = c.big;
    el('text', { x: c.x + 24, y: c.y + c.h - 24, fill: '#d7dbe2', 'font-size': '14', 'font-weight': '500' }, gServ).textContent = c.lbl;
  });
  el('rect', { x: '816', y: '696', width: '680', height: '66', rx: '10', fill: 'rgba(24,28,36,0.9)' }, gServ);
  el('text', { x: '840', y: '735', fill: '#d7dbe2', 'font-size': '15', 'font-weight': '500' }, gServ).textContent = 'Normas entregadas y Clientes de RH: rubros reservados pendientes de captura.';

  // ========================================================================
  // 4. METAS 2026 (barra gris debajo de Meta 100%; al cruzarla, toda cambia a azul EHS)
  // ========================================================================
  const gMetas26 = el('g', { opacity: '0' }, svgEl);
  el('text', { x: '816', y: '188', fill: '#98a0ae', 'font-size': '13.5', 'font-weight': '600', 'letter-spacing': '1.6' }, gMetas26).textContent = 'FACTURACIÓN 2026 FRENTE A BASE 2025 (META 100%)';
  el('rect', { x: '816', y: '218', width: '680', height: '72', rx: '10', fill: 'rgba(255,255,255,0.06)' }, gMetas26);
  const m26GoalW = 680 * ratio2025;
  const m26LineX = 816 + m26GoalW;
  const m26FactGray = el('rect', { x: '816', y: '218', width: '0', height: '72', rx: '10', fill: 'url(#gradGrayBar)' }, gMetas26);
  const m26FactBrand = el('rect', { x: '816', y: '218', width: '0', height: '72', rx: '10', fill: 'url(#gradBrandBar)', opacity: '0' }, gMetas26);
  el('line', { x1: m26LineX, y1: '206', x2: m26LineX, y2: '302', stroke: '#ffffff', 'stroke-width': '1.6', 'stroke-dasharray': '5 5', opacity: '0.85' }, gMetas26);
  const m26PctTxt = el('text', { x: '842', y: '264', fill: '#11141a', 'font-size': '28', 'font-weight': '700', 'font-family': NUM_FONT, style: 'font-variant-numeric: tabular-nums;' }, gMetas26);
  m26PctTxt.textContent = 'Superada';
  el('text', { x: '1472', y: '262', 'text-anchor': 'end', fill: '#ffffff', 'font-size': '18', 'font-weight': '700', 'font-family': NUM_FONT, style: 'font-variant-numeric: tabular-nums;' }, gMetas26).textContent = '$8,683,747.15 MXN';
  el('text', { x: m26LineX, y: '322', 'text-anchor': 'middle', fill: '#d7dbe2', 'font-size': '13', 'font-family': NUM_FONT }, gMetas26).textContent = 'Meta 100% · Base 2025 ($6,018,911.20)';

  el('rect', { x: '816', y: '366', width: '680', height: '164', rx: '12', fill: 'rgba(28,33,43,0.92)' }, gMetas26);
  el('text', { x: '846', y: '406', fill: '#98a0ae', 'font-size': '13', 'font-weight': '600', 'letter-spacing': '1.5' }, gMetas26).textContent = 'CARTERA Y POSICIONAMIENTO';
  el('text', { x: '846', y: '448', fill: '#ffffff', 'font-size': '18', 'font-weight': '600' }, gMetas26).textContent = '01 · Crecimiento con nuevos clientes de prestigio.';
  el('text', { x: '846', y: '486', fill: '#d7dbe2', 'font-size': '18', 'font-weight': '500' }, gMetas26).textContent = '02 · Desarrollo de clientes cautivos y potenciales.';

  el('rect', { x: '816', y: '550', width: '680', height: '190', rx: '12', fill: 'rgba(24,28,36,0.9)' }, gMetas26);
  el('text', { x: '846', y: '590', fill: '#98a0ae', 'font-size': '13', 'font-weight': '600', 'letter-spacing': '1.5' }, gMetas26).textContent = 'OPERACIÓN Y CALIDAD CONSULTIVA';
  el('text', { x: '846', y: '630', fill: '#ffffff', 'font-size': '17.5', 'font-weight': '600' }, gMetas26).textContent = '03 · Disminución de los tiempos de entrega de los estudios.';
  el('text', { x: '846', y: '666', fill: '#d7dbe2', 'font-size': '17.5', 'font-weight': '500' }, gMetas26).textContent = '04 · Se mejoró la calidad de los entregables (más ejecutivo).';
  el('text', { x: '846', y: '702', fill: '#d7dbe2', 'font-size': '17.5', 'font-weight': '500' }, gMetas26).textContent = '05 · Mayor diversificación de los servicios de consultoría.';

  // ========================================================================
  // 5. VOLUMEN Y CARTERA ATENDIDA EN 2026
  // ========================================================================
  const gCartera = el('g', { opacity: '0' }, svgEl);
  const cartTop = [
    { x: 816, val: '175', lbl: 'Servicios otorgados', accent: true },
    { x: 1050, val: '63', lbl: 'Clientes atendidos', accent: false },
    { x: 1284, val: '32', lbl: 'Clientes nuevos', accent: false },
  ];
  cartTop.forEach((c) => {
    el('rect', { x: c.x, y: '184', width: '212', height: '154', rx: '12', fill: c.accent ? 'rgba(28,94,152,0.26)' : 'rgba(28,33,43,0.92)' }, gCartera);
    el('text', { x: c.x + 24, y: '266', fill: '#ffffff', 'font-size': '64', 'font-weight': '700', 'font-family': NUM_FONT, style: 'font-variant-numeric: tabular-nums;' }, gCartera).textContent = c.val;
    el('text', { x: c.x + 24, y: '312', fill: '#d7dbe2', 'font-size': '14.5', 'font-weight': '500' }, gCartera).textContent = c.lbl;
  });

  el('text', { x: '816', y: '404', fill: '#98a0ae', 'font-size': '13.5', 'font-weight': '600', 'letter-spacing': '1.6' }, gCartera).textContent = 'VOLUMEN OPERATIVO REPORTADO (2026)';
  const areaBars = chCartera.volumeBars.map((a, idx) => {
    const y = 434 + idx * 106;
    el('text', { x: '816', y: y, fill: '#ffffff', 'font-size': '16', 'font-weight': '600' }, gCartera).textContent = a.name;
    el('text', { x: '1496', y: y, 'text-anchor': 'end', fill: '#d7dbe2', 'font-size': '16', 'font-weight': '700', 'font-family': NUM_FONT, style: 'font-variant-numeric: tabular-nums;' }, gCartera).textContent = `${a.count} · ${a.note}`;
    el('rect', { x: '816', y: y + 16, width: '680', height: '30', rx: '7', fill: 'rgba(255,255,255,0.07)' }, gCartera);
    const bar = el('rect', { x: '816', y: y + 16, width: '0', height: '30', rx: '7', fill: idx === 0 ? 'url(#gradBrandBar)' : idx === 1 ? '#355a92' : 'url(#gradGrayBar)' }, gCartera);
    return { bar, targetW: Math.max(24, 680 * (a.sharePct / 100)) };
  });

  // ========================================================================
  // 6. CUÁNTAS PERSONAS ÉRAMOS EN 2025 Y CUÁNTAS SOMOS EN 2026 (puntos progresivos)
  // ========================================================================
  const gPersonas = el('g', { opacity: '0' }, svgEl);
  el('rect', { x: '816', y: '198', width: '326', height: '390', rx: '14', fill: 'rgba(28,33,43,0.92)' }, gPersonas);
  el('text', { x: '979', y: '252', 'text-anchor': 'middle', fill: '#98a0ae', 'font-size': '16', 'font-weight': '700', 'letter-spacing': '2' }, gPersonas).textContent = 'EQUIPO 2025';
  el('text', { x: '979', y: '382', 'text-anchor': 'middle', fill: '#d7dbe2', 'font-size': '108', 'font-weight': '700', 'font-family': NUM_FONT, style: 'font-variant-numeric: tabular-nums;' }, gPersonas).textContent = chPersonas.y2025.display;
  el('text', { x: '979', y: '430', 'text-anchor': 'middle', fill: '#98a0ae', 'font-size': '16' }, gPersonas).textContent = 'colaboradores';
  // 10 espacios (2 filas x 5): se encienden 6 puntos grises uno por uno
  const dots2025 = [];
  for (let i = 0; i < 10; i++) {
    const col = i % 5;
    const row = Math.floor(i / 5);
    const cx = 889 + col * 45;
    const cy = 486 + row * 40;
    el('circle', { cx, cy, r: '11', fill: 'rgba(163,170,182,0.16)' }, gPersonas);
    if (i < chPersonas.y2025.count) {
      dots2025.push(el('circle', { cx, cy, r: '11', fill: '#a3aab6', opacity: '0' }, gPersonas));
    }
  }

  el('rect', { x: '1170', y: '198', width: '326', height: '390', rx: '14', fill: 'rgba(28,94,152,0.26)' }, gPersonas);
  el('text', { x: '1333', y: '252', 'text-anchor': 'middle', fill: '#ffffff', 'font-size': '16', 'font-weight': '700', 'letter-spacing': '2' }, gPersonas).textContent = 'EQUIPO 2026';
  el('text', { x: '1333', y: '382', 'text-anchor': 'middle', fill: '#ffffff', 'font-size': '116', 'font-weight': '700', 'font-family': NUM_FONT, style: 'font-variant-numeric: tabular-nums;' }, gPersonas).textContent = chPersonas.y2026.display;
  el('text', { x: '1333', y: '430', 'text-anchor': 'middle', fill: '#d7e3f2', 'font-size': '16', 'font-weight': '600' }, gPersonas).textContent = 'colaboradores';
  const dots2026 = [];
  for (let i = 0; i < chPersonas.y2026.count; i++) {
    const col = i % 5;
    const row = Math.floor(i / 5);
    const cx = 1243 + col * 45;
    const cy = 486 + row * 40;
    el('circle', { cx, cy, r: '11', fill: 'rgba(255,255,255,0.16)' }, gPersonas);
    dots2026.push(el('circle', { cx, cy, r: '11', fill: '#3f70b2', opacity: '0' }, gPersonas));
  }

  el('rect', { x: '816', y: '616', width: '680', height: '66', rx: '10', fill: 'rgba(24,28,36,0.9)' }, gPersonas);
  el('text', { x: '1156', y: '655', 'text-anchor': 'middle', fill: '#d7dbe2', 'font-size': '15' }, gPersonas).textContent = 'De 3 colaboradores en 2025 a 10 colaboradores en 2026 (+7 integrantes).';

  // ========================================================================
  // 8. QUÉ APRENDIMOS EN EL 2026 (4 aprendizajes)
  // ========================================================================
  const gAprend = el('g', { opacity: '0' }, svgEl);
  chAprend.pillars.forEach((p, idx) => {
    const y = 188 + idx * 134;
    el('rect', { x: '816', y: y, width: '680', height: '112', rx: '10', fill: 'rgba(28,33,43,0.9)' }, gAprend);
    el('rect', { x: '816', y: y, width: '5', height: '112', fill: '#1c5e98' }, gAprend);
    el('text', { x: '844', y: y + 42, fill: '#ffffff', 'font-size': '18.5', 'font-weight': '700' }, gAprend).textContent = `${String(idx + 1).padStart(2, '0')} · ${p.name}`;
    el('text', { x: '844', y: y + 76, fill: '#d7dbe2', 'font-size': '14.5' }, gAprend).textContent = p.desc;
  });

  // ========================================================================
  // 9. PORCENTAJE DE CRECIMIENTO VS. EL AÑO ANTERIOR (4 barras sin utilidad/margen)
  // ========================================================================
  const gCrec = el('g', { opacity: '0' }, svgEl);
  el('text', { x: '816', y: '192', fill: '#98a0ae', 'font-size': '13.5', 'font-weight': '600', 'letter-spacing': '1.6' }, gCrec).textContent = 'VARIACIÓN 2026 VS. 2025 · INDICADORES PRINCIPALES';
  const crecBars = chCrec.metrics.map((m, idx) => {
    const y = 248 + idx * 124;
    el('text', { x: '816', y: y, fill: '#d7dbe2', 'font-size': '17', 'font-weight': '500' }, gCrec).textContent = m.label;
    el('text', { x: '1496', y: y, 'text-anchor': 'end', fill: '#ffffff', 'font-size': '20', 'font-weight': '700', 'font-family': NUM_FONT, style: 'font-variant-numeric: tabular-nums;' }, gCrec).textContent = m.value;
    el('rect', { x: '816', y: y + 18, width: '680', height: '32', rx: '7', fill: 'rgba(255,255,255,0.07)' }, gCrec);
    const b = el('rect', { x: '816', y: y + 18, width: '0', height: '32', rx: '7', fill: 'url(#gradBrandBar)' }, gCrec);
    return { b, targetW: 680 * (m.pctBar / 100) };
  });

  // ========================================================================
  // 10. METAS PARA EL 2027 (6 bloques en cuadrícula limpia 2x3)
  // ========================================================================
  const gMetas27 = el('g', { opacity: '0' }, svgEl);
  el('text', { x: '816', y: '164', fill: '#98a0ae', 'font-size': '13.5', 'font-weight': '600', 'letter-spacing': '1.6' }, gMetas27).textContent = 'EJES DE CUMPLIMIENTO · 2027';
  chMetas27.areaPriorities.forEach((item, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 816 + col * 350;
    const y = 192 + row * 190;
    el('rect', { x: x, y: y, width: '330', height: '168', rx: '12', fill: 'rgba(28,33,43,0.92)' }, gMetas27);
    el('rect', { x: x, y: y, width: '330', height: '4', fill: '#1c5e98' }, gMetas27);
    el('text', { x: x + 22, y: y + 44, fill: '#ffffff', 'font-size': '18', 'font-weight': '700' }, gMetas27).textContent = item.area;
    const words = item.goal.split(' ');
    const mid = Math.ceil(words.length / 2);
    el('text', { x: x + 22, y: y + 84, fill: '#d7dbe2', 'font-size': '14' }, gMetas27).textContent = words.slice(0, mid).join(' ');
    el('text', { x: x + 22, y: y + 108, fill: '#d7dbe2', 'font-size': '14' }, gMetas27).textContent = words.slice(mid).join(' ');
  });

  // ========================================================================
  // 11. CIERRE (3 líneas convergentes en azul EHS)
  // ========================================================================
  const gClose = el('g', { opacity: '0' }, svgEl);
  const closeLines = [
    { d: 'M860 280 C 1060 280, 1180 445, 1340 450 L 1480 450', label: chCierre.areas[0], y: 258 },
    { d: 'M860 451 C 1060 449, 1180 451, 1340 450 L 1480 450', label: chCierre.areas[1], y: 428 },
    { d: 'M860 620 C 1060 620, 1180 455, 1340 450 L 1480 450', label: chCierre.areas[2], y: 598 },
  ].map((p) => {
    const pe = el('path', { d: p.d, fill: 'none', stroke: 'url(#gradLineMerge)', 'stroke-width': '3.5', 'stroke-linecap': 'round' }, gClose);
    pe.setAttribute('stroke-dasharray', '720');
    el('text', { x: '860', y: p.y, fill: '#d7dbe2', 'font-size': '16', 'font-weight': '600' }, gClose).textContent = p.label;
    return pe;
  });
  el('circle', { cx: '1480', cy: '450', r: '8', fill: '#ffffff', stroke: '#1c5e98', 'stroke-width': '3' }, gClose);
  el('text', { x: '1480', y: '496', 'text-anchor': 'end', fill: '#d7dbe2', 'font-size': '15', 'font-weight': '700', 'letter-spacing': '2.4' }, gClose).textContent = 'EHS INTEGRAL · 2027';

  // Helper del marco persistente
  const frameRects = [frameBase, frameGrid, frameBloom, frameDark];
  function setFrameRect(x, y, w, h) {
    const xs = x.toFixed(1), ys = y.toFixed(1), ws = w.toFixed(1), hs = h.toFixed(1);
    for (let i = 0; i < frameRects.length; i++) {
      frameRects[i].setAttribute('x', xs);
      frameRects[i].setAttribute('y', ys);
      frameRects[i].setAttribute('width', ws);
      frameRects[i].setAttribute('height', hs);
    }
  }

  // ========================================================================
  // RENDER DETERMINISTA POR SCROLL t ∈ [0, 12]
  // ========================================================================
  function render(t) {
    const pToV = smoothstep(0.42, 1.04, t);
    const vToR = smoothstep(1.72, 2.24, t);
    const frameExit = 1 - smoothstep(10.82, 11.18, t);

    let fx = lerp(0, vBox.x, pToV);
    let fy = lerp(0, vBox.y, pToV);
    let fw = lerp(1600, vBox.w, pToV);
    let fh = lerp(900, vBox.h, pToV);

    if (vToR > 0) {
      fx = lerp(fx, rBox.x, vToR);
      fy = lerp(fy, rBox.y, vToR);
      fw = lerp(fw, rBox.w, vToR);
      fh = lerp(fh, rBox.h, vToR);
    }

    setFrameRect(fx, fy, fw, fh);
    gPersistentFrame.setAttribute('opacity', frameExit.toFixed(3));
    frameDark.setAttribute('opacity', lerp(0.0, 0.9, smoothstep(0.55, 1.05, t)).toFixed(3));
    frameBloom.setAttribute('opacity', lerp(1.0, 0.14, smoothstep(0.55, 1.08, t)).toFixed(3));
    frameGrid.setAttribute('opacity', lerp(1.0, 0.22, smoothstep(0.65, 1.12, t)).toFixed(3));

    // Portada luz diagonal
    const coverLightOp = 1 - smoothstep(0.58, 1.02, t);
    gCoverLight.setAttribute('opacity', coverLightOp.toFixed(3));
    if (coverLightOp > 0.001) {
      const shift = lerp(0, -160, smoothstep(0.0, 1.0, t));
      coverBeam1.setAttribute('transform', `translate(${shift.toFixed(1)}, 0)`);
      coverBeam2.setAttribute('transform', `translate(${(shift * 0.6).toFixed(1)}, 0)`);
      const lineOpen = smoothstep(0.35, 0.98, t);
      coverGuideLine.setAttribute('x1', lerp(1160, vTrackX, lineOpen).toFixed(1));
      coverGuideLine.setAttribute('y1', lerp(0, bar1Y + barH, lineOpen).toFixed(1));
      coverGuideLine.setAttribute('x2', lerp(700, vTrackX + vTrackW, lineOpen).toFixed(1));
      coverGuideLine.setAttribute('y2', lerp(900, bar2Y, lineOpen).toFixed(1));
    }

    // 1 & 2. Facturación <-> Mes a mes (24 barras compartidas)
    const barsOpen = smoothstep(0.68, 1.18, t);
    const morphToMonthly = smoothstep(1.74, 2.26, t);
    const barsExit = 1 - smoothstep(2.82, 3.08, t);
    const barsVis = smoothstep(0.64, 0.92, t) * barsExit;

    gMorphBars.setAttribute('opacity', barsVis.toFixed(3));
    gFactTracks.setAttribute('opacity', (smoothstep(0.76, 1.06, t) * (1 - smoothstep(1.72, 1.98, t))).toFixed(3));
    gFactLabels.setAttribute('opacity', (smoothstep(0.96, 1.22, t) * (1 - smoothstep(1.7, 1.92, t))).toFixed(3));
    gFactMeta.setAttribute('opacity', (smoothstep(1.32, 1.56, t) * (1 - smoothstep(1.72, 1.9, t))).toFixed(3));
    gMonthlyChrome.setAttribute('opacity', (smoothstep(2.04, 2.32, t) * barsExit).toFixed(3));

    if (barsVis > 0.001) {
      const rxCur = lerp(0, 4, smoothstep(0.05, 0.45, morphToMonthly));
      for (let i = 0; i < morphItems.length; i++) {
        const it = morphItems[i];
        const vx25 = vTrackX + (it.v25.x - vTrackX) * barsOpen;
        const vw25 = it.v25.w * barsOpen;
        const vx26 = vTrackX + (it.v26.x - vTrackX) * barsOpen;
        const vw26 = it.v26.w * barsOpen;

        it.r25.setAttribute('x', lerp(vx25, it.m25.x, morphToMonthly).toFixed(1));
        it.r25.setAttribute('y', lerp(it.v25.y, it.m25.y, morphToMonthly).toFixed(1));
        it.r25.setAttribute('width', Math.max(0, lerp(vw25, it.m25.w, morphToMonthly)).toFixed(1));
        it.r25.setAttribute('height', Math.max(0, lerp(it.v25.h, it.m25.h, morphToMonthly)).toFixed(1));
        it.r25.setAttribute('rx', rxCur.toFixed(1));

        it.r26.setAttribute('x', lerp(vx26, it.m26.x, morphToMonthly).toFixed(1));
        it.r26.setAttribute('y', lerp(it.v26.y, it.m26.y, morphToMonthly).toFixed(1));
        it.r26.setAttribute('width', Math.max(0, lerp(vw26, it.m26.w, morphToMonthly)).toFixed(1));
        it.r26.setAttribute('height', Math.max(0, lerp(it.v26.h, it.m26.h, morphToMonthly)).toFixed(1));
        it.r26.setAttribute('rx', rxCur.toFixed(1));
      }
    }

    // 2B. Ingresos 2025 vs 2026 (Cobranza EHS)
    const ingOp = band(t, 2.86, 3.16, 3.82, 4.08);
    gIng.setAttribute('opacity', ingOp.toFixed(3));
    if (ingOp > 0.001) {
      const ig = smoothstep(2.92, 3.36, t);
      ingBars.forEach((b) => {
        const ch25 = b.h25 * ig;
        const ch26 = b.h26 * ig;
        b.r25.setAttribute('y', (mB - ch25).toFixed(1));
        b.r25.setAttribute('height', ch25.toFixed(1));
        b.r26.setAttribute('y', (mB - ch26).toFixed(1));
        b.r26.setAttribute('height', ch26.toFixed(1));
      });
    }

    // 3. Servicios
    const sOp = band(t, 3.86, 4.16, 4.82, 5.08);
    gServ.setAttribute('opacity', sOp.toFixed(3));
    if (sOp > 0.001) {
      const sg = smoothstep(3.92, 4.34, t);
      sBar25.setAttribute('width', (680 * (chServ.courses.previous / chServ.courses.current) * sg).toFixed(1));
      sBar26.setAttribute('width', (680 * sg).toFixed(1));
    }

    // 4. Metas 2026: barra gris debajo de Meta 100%; al cruzarla, toda cambia a azul EHS
    const m26Op = band(t, 4.86, 5.16, 5.82, 6.08);
    gMetas26.setAttribute('opacity', m26Op.toFixed(3));
    if (m26Op > 0.001) {
      const totalProg = smoothstep(4.92, 5.44, t) * 680;
      const wStr = totalProg.toFixed(1);
      m26FactGray.setAttribute('width', wStr);
      m26FactBrand.setAttribute('width', wStr);
      const passedGoal = smoothstep(m26GoalW - 6, m26GoalW + 6, totalProg);
      m26FactBrand.setAttribute('opacity', passedGoal.toFixed(3));
      m26PctTxt.setAttribute('fill', passedGoal >= 0.5 ? '#ffffff' : '#11141a');
    }

    // 5. Volumen y Cartera
    const cartOp = band(t, 5.86, 6.16, 6.82, 7.08);
    gCartera.setAttribute('opacity', cartOp.toFixed(3));
    if (cartOp > 0.001) {
      const cg = smoothstep(5.92, 6.36, t);
      areaBars.forEach((a) => a.bar.setAttribute('width', (a.targetW * cg).toFixed(1)));
    }

    // 6. Personas 2025 vs 2026: puntos se encienden uno por uno al avanzar el scroll
    const perOp = band(t, 6.86, 7.16, 7.82, 8.08);
    gPersonas.setAttribute('opacity', perOp.toFixed(3));
    if (perOp > 0.001) {
      dots2025.forEach((dot, idx) => {
        const start = 6.96 + idx * 0.055;
        dot.setAttribute('opacity', smoothstep(start, start + 0.06, t).toFixed(3));
      });
      dots2026.forEach((dot, idx) => {
        const start = 7.14 + idx * 0.042;
        dot.setAttribute('opacity', smoothstep(start, start + 0.06, t).toFixed(3));
      });
    }

    // 7. Qué aprendimos
    gAprend.setAttribute('opacity', band(t, 7.86, 8.16, 8.82, 9.08).toFixed(3));

    // 8. Porcentaje de crecimiento (3 barras principales)
    const crOp = band(t, 8.86, 9.16, 9.82, 10.08);
    gCrec.setAttribute('opacity', crOp.toFixed(3));
    if (crOp > 0.001) {
      const cg = smoothstep(8.92, 9.38, t);
      crecBars.forEach((c) => c.b.setAttribute('width', (c.targetW * cg).toFixed(1)));
    }

    // 9. Metas 2027
    gMetas27.setAttribute('opacity', band(t, 9.86, 10.16, 10.82, 11.08).toFixed(3));

    // 10. Cierre (3 líneas convergentes)
    const clOp = smoothstep(10.86, 11.18, t);
    gClose.setAttribute('opacity', clOp.toFixed(3));
    if (clOp > 0.001) {
      const ld = smoothstep(10.94, 11.56, t);
      closeLines.forEach((pe) => pe.setAttribute('stroke-dashoffset', (720 * (1 - ld)).toFixed(1)));
    }
  }

  return { render };
}
