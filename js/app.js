/**
 * Orquestador de la presentación EHS Integral | Cierre anual 2026.
 * 12 capítulos: Portada + 10 secciones ejecutivas + Cierre (réplica 1:1).
 */

import { PRESENTATION_DATA } from '../data/ehs-2026.js';
import { createFrameMorph, formatMXN, formatCompactK } from './frame-morph.js';
import { initScrollEngine, toggleFullscreen } from './scroll-engine.js';

function clamp(v, min = 0, max = 1) {
  return v < min ? min : v > max ? max : v;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function buildDesktopScenes(container, data) {
  const [c0, c1, c2, c3, c4, c5, c6, c7, c8, c9, c10, c11] = data.chapters;

  container.innerHTML = `
    <!-- 01. Portada -->
    <article class="scene scene--portada" data-chapter="0" aria-label="Portada">
      <div class="portada-bottom">
        <div>
          <div class="portada-kicker">${c0.kicker}</div>
          <h1 class="portada-title">${c0.title} <span class="serif-italic">${c0.titleItalic}</span></h1>
        </div>
        <div class="portada-meta">
          <p class="portada-areas">${c0.subtitle}</p>
          <p class="editorial-note">${c0.periodNote}</p>
        </div>
      </div>
    </article>

    <!-- 02. Facturación 2025 y 2026 -->
    <article class="scene scene--ventas" data-chapter="1" aria-label="Facturación 2025 y 2026">
      <div class="ventas-header">
        <div>
          <div class="kicker">${c1.kicker}</div>
          <h2 class="scene-title">${c1.title}</h2>
        </div>
        <div class="ventas-hero-block">
          <div class="hero-number">${formatMXN(c1.revenue.current)}<span class="currency">${c1.revenue.unit}</span></div>
          <div class="delta-line">
            <span>frente a ${formatMXN(c1.revenue.previous)} MXN en 2025</span>
            <span class="delta-pill">${c1.revenue.growthLabel}</span>
          </div>
        </div>
      </div>

      <div class="ventas-bars-spacer" aria-hidden="true"></div>

      <div class="ventas-kpis" data-sub="facturacion">
        ${c1.kpis
          .map(
            (k, idx) => `
          <div class="kpi-card ${idx === 0 ? 'kpi-card--featured' : ''}">
            <span class="kpi-card-eyebrow">${k.eyebrow}</span>
            <span class="kpi-card-val">${k.val}</span>
          </div>
        `
          )
          .join('')}
      </div>
    </article>

    <!-- 03. Desglose mes por mes (2025 vs 2026) -->
    <article class="scene scene--split" data-chapter="2" aria-label="Desglose mes por mes 2025 vs 2026">
      <div class="split-copy">
        <div class="kicker">${c2.kicker}</div>
        <h2 class="scene-title">${c2.title}</h2>
        <p class="portada-areas">${c2.summary}.</p>
        <div class="sub-metrics">
          <div class="metric-row">
            <span>Mejor mes · Octubre</span>
            <strong>${formatMXN(c2.highlights[0].amount)} MXN</strong>
          </div>
          <div class="metric-row">
            <span>Segundo pico · Mayo</span>
            <strong>${formatMXN(c2.highlights[1].amount)} MXN</strong>
          </div>
        </div>
      </div>
      <div></div>
    </article>

    <!-- 04. Ingresos 2025 vs 2026 (Mes por mes · Cobranza EHS) -->
    <article class="scene scene--split" data-chapter="3" aria-label="Ingresos 2025 vs 2026">
      <div class="split-copy">
        <div class="kicker">${c3.kicker}</div>
        <h2 class="scene-title">${c3.title}</h2>
        <div class="hero-number">${formatMXN(c3.totals.y2026)}<span class="currency">${c3.unit}</span></div>
        <div class="delta-line">
          <span>frente a ${formatMXN(c3.totals.y2025)} MXN en 2025</span>
          <span class="delta-pill">+${c3.totals.growthPct}%</span>
        </div>
        <div class="sub-metrics">
          <div class="metric-row">
            <span>Diferencia acumulada (ene–nov)</span>
            <strong>+${formatMXN(c3.totals.diff)} MXN</strong>
          </div>
          <div class="metric-row">
            <span>Mes de mayor cobranza 2026 · Octubre</span>
            <strong>${formatMXN(c3.highlights[0].amount)} MXN</strong>
          </div>
        </div>
        <p class="editorial-note">2026 superó a 2025 en 7 de 11 meses. Pico de cobranza 2026 en Octubre (${formatMXN(c3.highlights[0].amount)} MXN).</p>
      </div>
      <div></div>
    </article>

    <!-- 05. Número de Servicios -->
    <article class="scene scene--split" data-chapter="4" aria-label="Número de servicios">
      <div class="split-copy">
        <div class="kicker">${c4.kicker}</div>
        <h2 class="scene-title">${c4.title}</h2>
        <div class="period-badge">${c4.periodLabel}</div>
        <div class="hero-number">${c4.courses.current}<span class="currency">cursos en 2026</span></div>
        <div class="delta-line">
          <span>frente a ${c4.courses.previous} en 2025</span>
          <span class="delta-pill">+${c4.courses.delta} cursos</span>
        </div>
        <div class="sub-metrics">
          <div class="metric-row">
            <span>Servicios ejecutados (vs. ${c4.services.previous} en 2025)</span>
            <strong>${c4.services.current} (+${c4.services.delta})</strong>
          </div>
          <div class="metric-row">
            <span>Normas entregadas</span>
            <strong style="color:var(--text-muted)">${c4.norms.label}</strong>
          </div>
          <div class="metric-row">
            <span>Clientes de RH</span>
            <strong style="color:var(--text-muted)">${c4.clientsRH.label}</strong>
          </div>
        </div>
      </div>
      <div></div>
    </article>

    <!-- 06. Metas 2026 -->
    <article class="scene scene--split" data-chapter="5" aria-label="Metas 2026">
      <div class="split-copy">
        <div class="kicker">${c5.kicker}</div>
        <h2 class="scene-title">${c5.title}</h2>
        <div class="period-badge">${c5.periodLabel}</div>
        <div class="hero-number">5<span class="currency">ejes logrados en 2026</span></div>
        <div class="sub-metrics">
          <div class="metric-row">
            <span>Facturado 2025 (Base 100%)</span>
            <strong>${formatMXN(c1.revenue.previous)}</strong>
          </div>
          <div class="metric-row">
            <span>Facturado 2026</span>
            <strong>${formatMXN(c1.revenue.current)}</strong>
          </div>
        </div>
        <p class="editorial-note">${c5.note}</p>
      </div>
      <div></div>
    </article>

    <!-- 07. Volumen y Cartera atendida en el 2026 -->
    <article class="scene scene--split" data-chapter="6" aria-label="Volumen y cartera atendida en 2026">
      <div class="split-copy">
        <div class="kicker">${c6.kicker}</div>
        <h2 class="scene-title">${c6.title}</h2>
        <div class="period-badge">${c6.periodLabel}</div>
        <div class="hero-number">${c6.servicesGranted}<span class="currency">servicios otorgados</span></div>
        <div class="sub-metrics">
          <div class="metric-row">
            <span>Clientes atendidos en 2026</span>
            <strong>${c6.clientsTotal} clientes</strong>
          </div>
          <div class="metric-row">
            <span>Clientes nuevos generados</span>
            <strong>${c6.clientsNew} clientes</strong>
          </div>
        </div>
        <p class="editorial-note">${c6.note}</p>
      </div>
      <div></div>
    </article>

    <!-- 08. Cuántas personas éramos en 2025 y cuántas somos en 2026 -->
    <article class="scene scene--split" data-chapter="7" aria-label="Equipo 2025 vs 2026">
      <div class="split-copy">
        <div class="kicker">${c7.kicker}</div>
        <h2 class="scene-title">${c7.title}</h2>
        <div class="period-badge">${c7.periodLabel}</div>
        <div class="hero-number">${c7.y2025.display} → ${c7.y2026.display}<span class="currency">colaboradores</span></div>
        <div class="sub-metrics">
          <div class="metric-row">
            <span>2025</span>
            <strong>${c7.y2025.label}</strong>
          </div>
          <div class="metric-row">
            <span>2026</span>
            <strong>${c7.y2026.label}</strong>
          </div>
        </div>
        <p class="editorial-note">${c7.y2026.note}</p>
      </div>
      <div></div>
    </article>

    <!-- 09. Qué aprendimos en el 2026 -->
    <article class="scene scene--split" data-chapter="8" aria-label="Qué aprendimos en el 2026">
      <div class="split-copy">
        <div class="kicker">${c8.kicker}</div>
        <h2 class="scene-title">${c8.title}</h2>
        <div class="period-badge">${c8.periodLabel}</div>
        <p class="portada-areas">${c8.coreLearning}</p>
      </div>
      <div></div>
    </article>

    <!-- 10. Porcentaje de Crecimiento vs. el año anterior -->
    <article class="scene scene--split" data-chapter="9" aria-label="Porcentaje de crecimiento vs año anterior">
      <div class="split-copy">
        <div class="kicker">${c9.kicker}</div>
        <h2 class="scene-title">${c9.title}</h2>
        <div class="period-badge">${c9.periodLabel}</div>
        <div class="hero-number">${c9.headlinePct}</div>
        <p class="portada-areas" style="margin-top:-6px">${c9.headlineLabel}</p>
        <div class="sub-metrics">
          <div class="metric-row">
            <span>Servicios ejecutados (133 → 195)</span>
            <strong>+46.6%</strong>
          </div>
          <div class="metric-row">
            <span>Cursos impartidos (262 → 273)</span>
            <strong>+4.2%</strong>
          </div>
        </div>
      </div>
      <div></div>
    </article>

    <!-- 11. Metas para el 2027 -->
    <article class="scene scene--split" data-chapter="10" aria-label="Metas para el 2027">
      <div class="split-copy">
        <div class="kicker">${c10.kicker}</div>
        <h2 class="scene-title">${c10.title}</h2>
        <div class="period-badge">${c10.periodLabel}</div>
        <ul class="priority-list">
          ${c10.suggestedTargets.map((item) => `<li>${item}</li>`).join('')}
        </ul>
      </div>
      <div></div>
    </article>

    <!-- 12. Cierre -->
    <article class="scene scene--split" data-chapter="11" aria-label="Cierre">
      <div class="split-copy">
        <div class="kicker">${c11.kicker}</div>
        <h2 class="scene-title serif-italic" style="font-size:clamp(2.8rem,4.8vw,4.8rem)">${c11.titleItalic}</h2>
        <p class="portada-areas">${c11.closingCopy}</p>
        <ul class="priority-list">
          ${c11.priorities.map((p) => `<li>${p}</li>`).join('')}
        </ul>
      </div>
      <div></div>
    </article>
  `;
}

function buildStaticMonthlySVG(c2) {
  const w = 680;
  const h = 250;
  const padL = 56;
  const padR = 16;
  const padT = 26;
  const padB = 34;
  const plotH = h - padT - padB;
  const slot = (w - padL - padR) / c2.months.length;

  const gridLines = [0, 300000, 600000, 900000, 1200000]
    .map((tick) => {
      const y = padT + plotH - (tick / c2.scaleMax) * plotH;
      const lbl = tick === 0 ? '$0' : tick >= 1000000 ? `$${(tick / 1000000).toFixed(1)}M` : `$${tick / 1000}k`;
      return `
        <line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="rgba(255,255,255,0.12)" />
        <text x="${padL - 8}" y="${y + 4}" text-anchor="end" fill="#98a0ae" font-size="11">${lbl}</text>
      `;
    })
    .join('');

  const bars = c2.months
    .map((m, i) => {
      const cx = padL + slot * i + slot / 2;
      const h25 = (m.y2025 / c2.scaleMax) * plotH;
      const h26 = (m.y2026 / c2.scaleMax) * plotH;
      const fill26 = m.highlight ? '#3f70b2' : '#1c5e98';
      return `
        <rect x="${cx - 12}" y="${padT + plotH - h25}" width="10" height="${h25}" rx="2" fill="#9ca3af" />
        <rect x="${cx + 1}" y="${padT + plotH - h26}" width="12" height="${h26}" rx="3" fill="${fill26}" />
        ${m.highlight ? `<text x="${cx + 7}" y="${padT + plotH - h26 - 6}" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700">${formatCompactK(m.y2026)}</text>` : ''}
        <text x="${cx}" y="${h - 10}" text-anchor="middle" fill="${m.highlight ? '#ffffff' : '#98a0ae'}" font-size="10.5" font-weight="${m.highlight ? '700' : '500'}">${m.short}</text>
      `;
    })
    .join('');

  return `
    <svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Comparativa mensual 2025 vs 2026 de enero a diciembre">
      ${gridLines}
      ${bars}
    </svg>
  `;
}

function buildStaticFlow(container, data) {
  const [c0, c1, c2, c3, c4, c5, c6, c7, c8, c9, c10, c11] = data.chapters;

  container.innerHTML = `
    <section class="flow-section flow-section--hero">
      <div class="portada-kicker">${c0.kicker}</div>
      <h1>${c0.title} <span class="serif-italic">${c0.titleItalic}</span></h1>
      <p class="portada-areas">${c0.subtitle}</p>
      <p class="editorial-note">${c0.periodNote}</p>
    </section>

    <section class="flow-section">
      <div class="kicker">${c1.kicker}</div>
      <h2>${c1.title}</h2>
      <div class="flow-hero-num">${formatMXN(c1.revenue.current)} <span style="font-size:0.42em;color:var(--text-muted)">MXN</span></div>
      <div class="delta-line" style="justify-content:flex-start">
        <span>frente a ${formatMXN(c1.revenue.previous)} MXN en 2025</span>
        <span class="delta-pill">${c1.revenue.growthLabel}</span>
      </div>
      <div class="flow-grid-2">
        ${c1.kpis.map((k) => `<div class="flow-stat"><div class="flow-stat-val" style="font-size:1.3rem">${k.val}</div><div class="flow-stat-label">${k.eyebrow}</div></div>`).join('')}
      </div>
    </section>

    <section class="flow-section">
      <div class="kicker">${c2.kicker}</div>
      <h2>${c2.title}</h2>
      <p class="portada-areas">${c2.summary}.</p>
      <div class="flow-visual">${buildStaticMonthlySVG(c2)}</div>
    </section>

    <section class="flow-section">
      <div class="kicker">${c3.kicker}</div>
      <h2>${c3.title}</h2>
      <div class="flow-hero-num">${formatMXN(c3.totals.y2026)} <span style="font-size:0.42em;color:var(--text-muted)">MXN</span></div>
      <p class="portada-areas">${c3.summary}</p>
      <div class="flow-visual">${buildStaticMonthlySVG(c3)}</div>
    </section>

    <section class="flow-section">
      <div class="kicker">${c4.kicker}</div>
      <h2>${c4.title}</h2>
      <div class="flow-grid-2">
        <div class="flow-stat"><div class="flow-stat-val">${c4.courses.previous} → ${c4.courses.current}</div><div class="flow-stat-label">Cursos impartidos (+${c4.courses.delta})</div></div>
        <div class="flow-stat"><div class="flow-stat-val">${c4.services.previous} → ${c4.services.current}</div><div class="flow-stat-label">Servicios ejecutados (+${c4.services.delta})</div></div>
        <div class="flow-stat"><div class="flow-stat-val">—</div><div class="flow-stat-label">Normas entregadas (${c4.norms.label})</div></div>
        <div class="flow-stat"><div class="flow-stat-val">—</div><div class="flow-stat-label">Clientes de RH (${c4.clientsRH.label})</div></div>
      </div>
    </section>

    <section class="flow-section">
      <div class="kicker">${c5.kicker}</div>
      <h2>${c5.title}</h2>
      <ul class="priority-list">${c5.goals.map((g) => `<li>${g}</li>`).join('')}</ul>
    </section>

    <section class="flow-section">
      <div class="kicker">${c6.kicker}</div>
      <h2>${c6.title}</h2>
      <div class="flow-grid-2">
        <div class="flow-stat"><div class="flow-stat-val">${c6.servicesGranted}</div><div class="flow-stat-label">Servicios otorgados</div></div>
        <div class="flow-stat"><div class="flow-stat-val">${c6.clientsTotal}</div><div class="flow-stat-label">Clientes atendidos</div></div>
        <div class="flow-stat"><div class="flow-stat-val">${c6.clientsNew}</div><div class="flow-stat-label">Clientes nuevos</div></div>
      </div>
    </section>

    <section class="flow-section">
      <div class="kicker">${c7.kicker}</div>
      <h2>${c7.title}</h2>
      <div class="flow-grid-2">
        <div class="flow-stat"><div class="flow-stat-val">${c7.y2025.display}</div><div class="flow-stat-label">${c7.y2025.label}</div></div>
        <div class="flow-stat"><div class="flow-stat-val">${c7.y2026.display}</div><div class="flow-stat-label">${c7.y2026.label}</div></div>
      </div>
    </section>

    <section class="flow-section">
      <div class="kicker">${c8.kicker}</div>
      <h2>${c8.title}</h2>
      <p class="portada-areas">${c8.coreLearning}</p>
      <ul class="priority-list">${c8.pillars.map((p) => `<li><strong>${p.name}:</strong>&nbsp;${p.desc}</li>`).join('')}</ul>
    </section>

    <section class="flow-section">
      <div class="kicker">${c9.kicker}</div>
      <h2>${c9.title}</h2>
      <div class="flow-grid-2">
        ${c9.metrics.map((m) => `<div class="flow-stat"><div class="flow-stat-val">${m.value}</div><div class="flow-stat-label">${m.label}</div></div>`).join('')}
      </div>
    </section>

    <section class="flow-section">
      <div class="kicker">${c10.kicker}</div>
      <h2>${c10.title}</h2>
      <ul class="priority-list">${c10.suggestedTargets.map((s) => `<li>${s}</li>`).join('')}</ul>
    </section>

    <section class="flow-section flow-section--hero">
      <div class="kicker">${c11.kicker}</div>
      <h2 class="serif-italic">${c11.titleItalic}</h2>
      <p class="portada-areas">${c11.closingCopy}</p>
      <ul class="priority-list">${c11.priorities.map((p) => `<li>${p}</li>`).join('')}</ul>
    </section>
  `;
}

function init() {
  document.title = PRESENTATION_DATA.brand.documentTitle;

  const totalChapters = PRESENTATION_DATA.chapters.length;
  const scenesLayer = document.getElementById('scenesLayer');
  const staticFlow = document.getElementById('staticFlow');
  const luminousSvg = document.getElementById('luminousSvg');
  const runwayEl = document.getElementById('scrollRunway');
  const railEl = document.getElementById('chapterRail');
  const chapterCurrentEl = document.getElementById('chapterCurrent');
  const chapterTotalEl = document.getElementById('chapterTotal');
  const chapterNameEl = document.getElementById('chapterName');
  const progressFillEl = document.getElementById('progressFill');
  const fullscreenBtn = document.getElementById('fullscreenBtn');
  const beamPrimary = document.querySelector('.backdrop-beam');
  const beamSecondary = document.querySelector('.backdrop-beam--secondary');

  if (chapterTotalEl) {
    chapterTotalEl.textContent = `/ ${String(totalChapters).padStart(2, '0')}`;
  }

  buildDesktopScenes(scenesLayer, PRESENTATION_DATA);
  buildStaticFlow(staticFlow, PRESENTATION_DATA);

  const chapterEls = Array.from(scenesLayer.querySelectorAll('.scene'));
  const subFact = scenesLayer.querySelector('[data-sub="facturacion"]');

  railEl.innerHTML = PRESENTATION_DATA.chapters
    .map(
      (ch, idx) => `
      <button class="rail-dot" type="button" data-goto="${idx}" aria-label="Ir al capítulo ${idx + 1}: ${ch.label}">
        <span class="rail-tooltip">${String(idx + 1).padStart(2, '0')} · ${ch.label}</span>
      </button>
    `
    )
    .join('');

  const railDots = Array.from(railEl.querySelectorAll('.rail-dot'));
  const frameMorph = createFrameMorph(luminousSvg, PRESENTATION_DATA);

  const engine = initScrollEngine({
    runwayEl,
    chapterCount: totalChapters,
    onProgress(t, normalized) {
      const bx = (normalized * 120 - 36).toFixed(1);
      const by = (normalized * 44 - 14).toFixed(1);
      if (beamPrimary) {
        beamPrimary.style.transform = `rotate(-27deg) translate3d(${bx}px, ${by}px, 0)`;
      }
      if (beamSecondary) {
        beamSecondary.style.transform = `rotate(-27deg) translate3d(${(-normalized * 60 + 18).toFixed(1)}px, ${(normalized * 20 - 6).toFixed(1)}px, 0)`;
      }
      progressFillEl.style.transform = `scaleX(${normalized.toFixed(4)})`;

      chapterEls.forEach((el, idx) => {
        let opacity = 0;
        let translateY = 0;

        if (idx === 0) {
          const fadeOut = 1 - smoothstep(0.48, 0.96, t);
          opacity = fadeOut;
          translateY = (1 - fadeOut) * -18;
        } else if (idx === chapterEls.length - 1) {
          const fadeIn = smoothstep(idx - 0.24, idx + 0.12, t);
          opacity = fadeIn;
          translateY = (1 - fadeIn) * 18;
        } else {
          const fadeIn = smoothstep(idx - 0.32, idx + 0.08, t);
          const fadeOut = 1 - smoothstep(idx + 0.68, idx + 1.04, t);
          opacity = fadeIn * fadeOut;
          translateY = (1 - fadeIn) * 18 + (1 - fadeOut) * -18;
        }

        el.style.opacity = opacity.toFixed(3);
        el.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0)`;
        el.classList.toggle('is-active', opacity > 0.45);
      });

      if (subFact) {
        subFact.style.setProperty('--sub-reveal', smoothstep(1.24, 1.54, t).toFixed(3));
      }

      frameMorph.render(t);
    },
    onChapterChange(activeIdx) {
      const ch = PRESENTATION_DATA.chapters[activeIdx];
      chapterCurrentEl.textContent = String(activeIdx + 1).padStart(2, '0');
      chapterNameEl.textContent = ch.label;
      railDots.forEach((dot, idx) => {
        if (idx === activeIdx) {
          dot.setAttribute('aria-current', 'step');
        } else {
          dot.removeAttribute('aria-current');
        }
      });
    },
  });

  railDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      engine.scrollToChapter(Number(dot.dataset.goto));
    });
  });

  fullscreenBtn.addEventListener('click', () => {
    toggleFullscreen();
  });

  document.addEventListener('fullscreenchange', () => {
    const isFs = Boolean(document.fullscreenElement);
    fullscreenBtn.setAttribute('aria-pressed', String(isFs));
    const label = fullscreenBtn.querySelector('span');
    if (label) {
      label.textContent = isFs ? 'Salir' : 'Pantalla completa';
    }
  });
}

init();
