/**
 * Motor visual continuo (60fps en Safari) — EHS Integral | Cierre anual 2026
 *
 * Un solo marco arquitectónico persistente (#persistentFrame) + línea de luz azul
 * corporativa que abre la Portada, se desliza al panel derecho en Metas,
 * se expande y divide físicamente en 3 bloques en Alcance, vuelve al panel
 * derecho en Lo que mejoró y Crecimiento, y se abre en un cierre sereno.
 *
 * Cero filtros SVG feGaussianBlur en elementos animados (100% gradientes GPU).
 */

const SVG_NS = 'http://www.w3.org/2000/svg';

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

export function createFrameMorph(svgEl, data) {
  svgEl.innerHTML = '';
  svgEl.setAttribute('viewBox', '0 0 1600 900');
  svgEl.setAttribute('preserveAspectRatio', 'xMidYMid slice');

  const chCierre = data.chapters[5];

  // ---------- Defs: solo gradientes GPU en azul corporativo EHS + neutros ----------
  const defs = el('defs', {}, svgEl);

  const gridPattern = el('pattern', { id: 'ehsPanelGrid', width: '72', height: '72', patternUnits: 'userSpaceOnUse' }, defs);
  el('path', { d: 'M 72 0 L 0 0 0 72', fill: 'none', stroke: 'rgba(255, 255, 255, 0.052)', 'stroke-width': '1' }, gridPattern);

  // Base arquitectónica oscura con profundidad azul corporativo EHS (#143B63 / #1C5E98)
  const gCoverBase = el('linearGradient', { id: 'ehsCoverBase', x1: '0%', y1: '100%', x2: '100%', y2: '0%' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#0b0f17' }, gCoverBase);
  el('stop', { offset: '52%', 'stop-color': '#111826' }, gCoverBase);
  el('stop', { offset: '84%', 'stop-color': '#133152' }, gCoverBase);
  el('stop', { offset: '100%', 'stop-color': '#1c5e98' }, gCoverBase);

  // Resplandor radial en azul corporativo oficial EHS (#1C5E98 / #355A92)
  const gCoverBloom = el('radialGradient', { id: 'ehsCoverBloom', cx: '85%', cy: '18%', r: '58%' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#3f70b2', 'stop-opacity': '0.46' }, gCoverBloom);
  el('stop', { offset: '40%', 'stop-color': '#1c5e98', 'stop-opacity': '0.30' }, gCoverBloom);
  el('stop', { offset: '74%', 'stop-color': '#111826', 'stop-opacity': '0.08' }, gCoverBloom);
  el('stop', { offset: '100%', 'stop-color': '#0b0f17', 'stop-opacity': '0' }, gCoverBloom);

  // Haz diagonal suave en azul corporativo (sin blur)
  const gDiagSoft = el('linearGradient', { id: 'ehsDiagSoft', x1: '0%', y1: '20%', x2: '100%', y2: '58%' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#1c5e98', 'stop-opacity': '0' }, gDiagSoft);
  el('stop', { offset: '34%', 'stop-color': '#1c5e98', 'stop-opacity': '0.10' }, gDiagSoft);
  el('stop', { offset: '50%', 'stop-color': '#3f70b2', 'stop-opacity': '0.22' }, gDiagSoft);
  el('stop', { offset: '66%', 'stop-color': '#143b63', 'stop-opacity': '0.10' }, gDiagSoft);
  el('stop', { offset: '100%', 'stop-color': '#0b0f17', 'stop-opacity': '0' }, gDiagSoft);

  // Línea de luz azul que abre la portada y dibuja el marco
  const gBlueBeam = el('linearGradient', { id: 'ehsBlueBeam', x1: '0%', y1: '0%', x2: '100%', y2: '100%' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#3f70b2', 'stop-opacity': '0.95' }, gBlueBeam);
  el('stop', { offset: '50%', 'stop-color': '#1c5e98', 'stop-opacity': '0.88' }, gBlueBeam);
  el('stop', { offset: '100%', 'stop-color': '#355a92', 'stop-opacity': '0.35' }, gBlueBeam);

  // Destaque sutil azul corporativo para el primer bloque de Alcance (175 servicios)
  const gBlockLead = el('linearGradient', { id: 'ehsBlockLead', x1: '0%', y1: '0%', x2: '100%', y2: '100%' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#1c5e98', 'stop-opacity': '0.32' }, gBlockLead);
  el('stop', { offset: '100%', 'stop-color': '#0d1118', 'stop-opacity': '0.08' }, gBlockLead);

  // Plano ascendente sobrio para Crecimiento (+27%) — sin simular serie mensual
  const gGrowthPlane = el('linearGradient', { id: 'ehsGrowthPlane', x1: '0%', y1: '100%', x2: '100%', y2: '0%' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#143b63', 'stop-opacity': '0.04' }, gGrowthPlane);
  el('stop', { offset: '65%', 'stop-color': '#1c5e98', 'stop-opacity': '0.22' }, gGrowthPlane);
  el('stop', { offset: '100%', 'stop-color': '#3f70b2', 'stop-opacity': '0.36' }, gGrowthPlane);

  // Líneas de convergencia del cierre
  const gCloseLine = el('linearGradient', { id: 'ehsCloseLine', gradientUnits: 'userSpaceOnUse', x1: '920', y1: '0', x2: '1490', y2: '0' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#143b63', 'stop-opacity': '0.68' }, gCloseLine);
  el('stop', { offset: '64%', 'stop-color': '#3f70b2', 'stop-opacity': '0.96' }, gCloseLine);
  el('stop', { offset: '100%', 'stop-color': '#ffffff', 'stop-opacity': '1' }, gCloseLine);

  // ========================================================================
  // 1. UN SOLO MARCO PERSISTENTE (vive de Portada hasta Cierre sin cortes)
  // ========================================================================
  const gPersistentFrame = el('g', { id: 'persistentFrame' }, svgEl);

  const frameBaseRect = el('rect', {
    x: '0',
    y: '0',
    width: '1600',
    height: '900',
    fill: 'url(#ehsCoverBase)',
  }, gPersistentFrame);

  const frameGridRect = el('rect', {
    x: '0',
    y: '0',
    width: '1600',
    height: '900',
    fill: 'url(#ehsPanelGrid)',
  }, gPersistentFrame);

  const frameBloomRect = el('rect', {
    x: '0',
    y: '0',
    width: '1600',
    height: '900',
    fill: 'url(#ehsCoverBloom)',
  }, gPersistentFrame);

  const frameDarkOverlay = el('rect', {
    x: '0',
    y: '0',
    width: '1600',
    height: '900',
    fill: '#0d1118',
    opacity: '0',
  }, gPersistentFrame);

  // Borde fino del marco que la línea de luz dibuja al abrir la portada
  const framePerimeter = el('rect', {
    x: '1',
    y: '1',
    width: '1598',
    height: '898',
    fill: 'none',
    stroke: 'rgba(63, 112, 178, 0.42)',
    'stroke-width': '2',
    'stroke-dasharray': '4992',
    'stroke-dashoffset': '0',
  }, gPersistentFrame);

  // ========================================================================
  // 2. HAZ DIAGONAL Y LÍNEA DE LUZ AZUL DE PORTADA (evoluciona hacia Metas)
  // ========================================================================
  const gCoverLight = el('g', {}, svgEl);
  const coverBeam1 = el('polygon', {
    points: '880,0 1340,0 860,900 400,900',
    fill: 'url(#ehsDiagSoft)',
  }, gCoverLight);
  const coverBeam2 = el('polygon', {
    points: '1200,0 1600,0 1180,900 860,900',
    fill: 'url(#ehsDiagSoft)',
    opacity: '0.72',
  }, gCoverLight);

  // Línea de luz azul principal que abre el escenario y se convierte en el eje del panel derecho
  const blueLightLine = el('line', {
    x1: '1160',
    y1: '0',
    x2: '700',
    y2: '900',
    stroke: 'url(#ehsBlueBeam)',
    'stroke-width': '2.2',
  }, svgEl);

  // ========================================================================
  // 3. DIVISIONES DEL TRÍPTICO DE ALCANCE (el marco se divide en 3 bloques)
  // ========================================================================
  const gAlcanceDividers = el('g', { opacity: '0' }, svgEl);

  // Superficie destacada sutil para el primer bloque (175 servicios prestados)
  const alcBlock1Fill = el('rect', {
    x: '0',
    y: '216',
    width: '533.3',
    height: '620',
    fill: 'url(#ehsBlockLead)',
    opacity: '0',
  }, gAlcanceDividers);

  // Barras superiores finas en azul corporativo que marcan la llegada de cada bloque
  const alcTop1 = el('rect', { x: '0', y: '216', width: '0', height: '3', fill: '#3f70b2' }, gAlcanceDividers);
  const alcTop2 = el('rect', { x: '533.3', y: '216', width: '0', height: '3', fill: '#1c5e98' }, gAlcanceDividers);
  const alcTop3 = el('rect', { x: '1066.7', y: '216', width: '0', height: '3', fill: '#355a92' }, gAlcanceDividers);

  // Dos líneas verticales arquitectónicas que dividen físicamente el marco en 3 bloques
  const alcDiv1 = el('line', {
    x1: '533.3',
    y1: '216',
    x2: '533.3',
    y2: '216',
    stroke: 'rgba(255, 255, 255, 0.16)',
    'stroke-width': '1',
  }, gAlcanceDividers);

  const alcDiv2 = el('line', {
    x1: '1066.7',
    y1: '216',
    x2: '1066.7',
    y2: '216',
    stroke: 'rgba(255, 255, 255, 0.16)',
    'stroke-width': '1',
  }, gAlcanceDividers);

  // ========================================================================
  // 4. ACENTO GEOMÉTRICO DE CRECIMIENTO (+27% — plano ascendente abstracto)
  // ========================================================================
  const gGrowthVisual = el('g', { opacity: '0' }, svgEl);
  const growthPoly = el('polygon', {
    points: '744,900 1600,900 1600,180 744,540',
    fill: 'url(#ehsGrowthPlane)',
  }, gGrowthVisual);
  const growthEdge = el('line', {
    x1: '744',
    y1: '540',
    x2: '1600',
    y2: '180',
    stroke: 'rgba(63, 112, 178, 0.45)',
    'stroke-width': '1.5',
    'stroke-dasharray': '960',
    'stroke-dashoffset': '960',
  }, gGrowthVisual);

  // ========================================================================
  // 5. LÍNEAS DE CONVERGENCIA DEL CIERRE (Organización · Autonomía · Resultados)
  // ========================================================================
  const gClose = el('g', { opacity: '0' }, svgEl);
  const closeLines = [
    { d: 'M940 220 C 1130 220, 1240 355, 1380 360 L 1492 360', label: chCierre.pillars[0], y: 202 },
    { d: 'M940 360 C 1130 360, 1240 360, 1380 360 L 1492 360', label: chCierre.pillars[1], y: 342 },
    { d: 'M940 500 C 1130 500, 1240 365, 1380 360 L 1492 360', label: chCierre.pillars[2], y: 482 },
  ].map((p) => {
    const pe = el('path', {
      d: p.d,
      fill: 'none',
      stroke: 'url(#ehsCloseLine)',
      'stroke-width': '2.6',
      'stroke-linecap': 'round',
      'stroke-dasharray': '660',
      'stroke-dashoffset': '660',
    }, gClose);
    const tx = el('text', {
      x: '940',
      y: p.y,
      fill: '#d6dde8',
      'font-size': '15',
      'font-weight': '600',
      'letter-spacing': '0.06em',
    }, gClose);
    tx.textContent = p.label;
    return pe;
  });

  const closeNode = el('circle', {
    cx: '1492',
    cy: '360',
    r: '7.5',
    fill: '#ffffff',
    stroke: '#1c5e98',
    'stroke-width': '3.5',
  }, gClose);

  // Coordenadas clave del único marco persistente (siempre borde a borde)
  const fullBox = { x: 0, y: 0, w: 1600, h: 900 };
  const rightBox = { x: 744, y: 0, w: 856, h: 900 };
  const triptychBox = { x: 0, y: 216, w: 1600, h: 620 };

  const frameRects = [frameBaseRect, frameGridRect, frameBloomRect, frameDarkOverlay];
  function setFrameRect(x, y, w, h) {
    const xs = x.toFixed(1);
    const ys = y.toFixed(1);
    const ws = w.toFixed(1);
    const hs = h.toFixed(1);
    for (let i = 0; i < frameRects.length; i++) {
      frameRects[i].setAttribute('x', xs);
      frameRects[i].setAttribute('y', ys);
      frameRects[i].setAttribute('width', ws);
      frameRects[i].setAttribute('height', hs);
    }
    framePerimeter.setAttribute('x', (x + 1).toFixed(1));
    framePerimeter.setAttribute('y', (y + 1).toFixed(1));
    framePerimeter.setAttribute('width', Math.max(0, w - 2).toFixed(1));
    framePerimeter.setAttribute('height', Math.max(0, h - 2).toFixed(1));
  }

  // ========================================================================
  // RENDER DETERMINISTA POR SCROLL t ∈ [0, 6]
  // ========================================================================
  function render(t) {
    // 1. GEOMETRÍA CONTINUA DEL ÚNICO MARCO PERSISTENTE
    //    Portada (full) -> Metas (right) -> Alcance (triptych) -> Mejoras/Crecimiento (right) -> Cierre (full)
    const pToM = smoothstep(0.42, 1.04, t);
    const mToA = smoothstep(1.68, 2.22, t);
    const aToJ = smoothstep(2.74, 3.24, t);
    const gToC = smoothstep(4.74, 5.30, t);

    let fx = lerp(fullBox.x, rightBox.x, pToM);
    let fy = lerp(fullBox.y, rightBox.y, pToM);
    let fw = lerp(fullBox.w, rightBox.w, pToM);
    let fh = lerp(fullBox.h, rightBox.h, pToM);

    if (mToA > 0) {
      fx = lerp(fx, triptychBox.x, mToA);
      fy = lerp(fy, triptychBox.y, mToA);
      fw = lerp(fw, triptychBox.w, mToA);
      fh = lerp(fh, triptychBox.h, mToA);
    }

    if (aToJ > 0) {
      fx = lerp(fx, rightBox.x, aToJ);
      fy = lerp(fy, rightBox.y, aToJ);
      fw = lerp(fw, rightBox.w, aToJ);
      fh = lerp(fh, rightBox.h, aToJ);
    }

    if (gToC > 0) {
      fx = lerp(fx, fullBox.x, gToC);
      fy = lerp(fy, fullBox.y, gToC);
      fw = lerp(fw, fullBox.w, gToC);
      fh = lerp(fh, fullBox.h, gToC);
    }

    setFrameRect(fx, fy, fw, fh);

    // Superficie del marco: luminoso azul corporativo en Portada y Cierre, oscuro definido en capítulos interiores
    const interiorDepth = smoothstep(0.50, 1.04, t) * (1 - smoothstep(4.82, 5.34, t));
    frameDarkOverlay.setAttribute('opacity', lerp(0.0, 0.88, interiorDepth).toFixed(3));
    frameBloomRect.setAttribute('opacity', lerp(1.0, 0.16, interiorDepth).toFixed(3));
    frameGridRect.setAttribute('opacity', lerp(1.0, 0.28, interiorDepth).toFixed(3));

    // Trazo del perímetro que se dibuja al abrir la portada
    const perimDraw = smoothstep(0.0, 0.42, t);
    const perimOp = (1 - smoothstep(0.52, 0.98, t)) * 0.75;
    framePerimeter.setAttribute('stroke-dashoffset', (4992 * (1 - lerp(0.35, 1.0, perimDraw))).toFixed(1));
    framePerimeter.setAttribute('opacity', perimOp.toFixed(3));

    // 2. HAZ DIAGONAL Y LÍNEA DE LUZ AZUL
    const coverLightOp = 1 - smoothstep(0.58, 1.02, t);
    gCoverLight.setAttribute('opacity', coverLightOp.toFixed(3));
    if (coverLightOp > 0.001) {
      const shift = lerp(0, -160, smoothstep(0.0, 1.0, t));
      coverBeam1.setAttribute('transform', `translate(${shift.toFixed(1)}, 0)`);
      coverBeam2.setAttribute('transform', `translate(${(shift * 0.6).toFixed(1)}, 0)`);
    }

    // La línea de luz azul de Portada gira para convertirse en el borde izquierdo luminoso del panel derecho
    // y se desvanece limpiamente al entrar a Alcance o volver a Cierre
    const lineRotate = smoothstep(0.38, 1.04, t);
    const lineInRight = 1 - smoothstep(1.68, 2.04, t) + smoothstep(2.90, 3.24, t) * (1 - smoothstep(4.74, 5.14, t));
    const lineOp = clamp(Math.max(1 - smoothstep(0.75, 1.05, t), lineInRight * 0.82));
    blueLightLine.setAttribute('opacity', lineOp.toFixed(3));
    if (lineOp > 0.001) {
      blueLightLine.setAttribute('x1', lerp(1160, 744, lineRotate).toFixed(1));
      blueLightLine.setAttribute('y1', '0');
      blueLightLine.setAttribute('x2', lerp(700, 744, lineRotate).toFixed(1));
      blueLightLine.setAttribute('y2', '900');
    }

    // 3. TRÍPTICO DE ALCANCE (división física en 3 bloques en orden: 175 -> 63 -> 32)
    const alcOp = band(t, 1.92, 2.22, 2.74, 3.04);
    gAlcanceDividers.setAttribute('opacity', alcOp.toFixed(3));
    if (alcOp > 0.001) {
      const divGrow = smoothstep(1.96, 2.34, t);
      const yBottom = lerp(216, 836, divGrow);
      alcDiv1.setAttribute('y2', yBottom.toFixed(1));
      alcDiv2.setAttribute('y2', yBottom.toFixed(1));

      const b1 = smoothstep(2.02, 2.28, t);
      const b2 = smoothstep(2.22, 2.48, t);
      const b3 = smoothstep(2.42, 2.66, t);

      alcBlock1Fill.setAttribute('opacity', b1.toFixed(3));
      alcTop1.setAttribute('width', (533.3 * b1).toFixed(1));
      alcTop2.setAttribute('width', (533.4 * b2).toFixed(1));
      alcTop3.setAttribute('width', (533.3 * b3).toFixed(1));
    }

    // 4. PLANO ASCENDENTE DE CRECIMIENTO (+27%)
    const gOp = band(t, 3.88, 4.24, 4.74, 5.06);
    gGrowthVisual.setAttribute('opacity', gOp.toFixed(3));
    if (gOp > 0.001) {
      const gRise = smoothstep(3.96, 4.52, t);
      growthEdge.setAttribute('stroke-dashoffset', (960 * (1 - gRise)).toFixed(1));
      const yLeft = lerp(740, 540, gRise);
      const yRight = lerp(520, 180, gRise);
      growthPoly.setAttribute('points', `744,900 1600,900 1600,${yRight.toFixed(1)} 744,${yLeft.toFixed(1)}`);
      growthEdge.setAttribute('y1', yLeft.toFixed(1));
      growthEdge.setAttribute('y2', yRight.toFixed(1));
    }

    // 5. CONVERGENCIA DE CIERRE
    const clOp = smoothstep(4.92, 5.30, t);
    gClose.setAttribute('opacity', clOp.toFixed(3));
    if (clOp > 0.001) {
      const lDraw = smoothstep(5.04, 5.66, t);
      closeLines.forEach((pe) => pe.setAttribute('stroke-dashoffset', (660 * (1 - lDraw)).toFixed(1)));
      closeNode.setAttribute('opacity', smoothstep(5.46, 5.72, t).toFixed(3));
    }
  }

  return { render };
}
