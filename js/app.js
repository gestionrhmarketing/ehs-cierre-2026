/**
 * Orquestador de la presentación EHS Integral | Cierre anual 2026.
 * Renderiza el contenido aprobado desde `data/ehs-2026.js`.
 */

import { PRESENTATION_DATA } from '../data/ehs-2026.js';
import { createFrameMorph } from './frame-morph.js';
import { initScrollEngine, toggleFullscreen } from './scroll-engine.js';

function clamp(v, min = 0, max = 1) {
  return v < min ? min : v > max ? max : v;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function buildDesktopScenes(container, data) {
  const [c0, c1, c2, c3, c4, c5] = data.chapters;

  container.innerHTML = `
    <!-- 1. Portada -->
    <article class="scene scene--portada" data-chapter="0" aria-label="Portada">
      <div class="portada-bottom">
        <div>
          <div class="portada-kicker">${c0.kicker}</div>
          <h1 class="portada-title">${c0.title} <span class="portada-year">${c0.year}</span></h1>
        </div>
        <div class="portada-meta">
          <p class="portada-subtitle">${c0.subtitle}</p>
          <div class="scroll-hint">
            <span class="scroll-hint-line" aria-hidden="true"></span>
            <span>${c0.hint}</span>
          </div>
        </div>
      </div>
    </article>

    <!-- 2. Lo que nos propusimos (solo 3 metas como objetivos) -->
    <article class="scene scene--split" data-chapter="1" aria-label="Lo que nos propusimos">
      <div class="split-copy">
        <div class="kicker">${c1.kicker}</div>
        <h2 class="scene-title">${c1.title}</h2>
        <div class="period-badge">${c1.periodLabel}</div>
        <p class="editorial-lead">${c1.intro}</p>
      </div>
      <div class="split-panel-overlay">
        <div class="goals-stack">
          ${c1.goals
            .map(
              (g, i) => `
            <div class="goal-item" data-goal="${i}">
              <span class="goal-index">${g.code}</span>
              <div class="goal-body">
                <span class="goal-eyebrow">${g.eyebrow}</span>
                <p class="goal-text">${g.text}</p>
              </div>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    </article>

    <!-- 3. Nuestro alcance (marco dividido en 3 bloques en orden: 175, 63, 32) -->
    <article class="scene scene--alcance" data-chapter="2" aria-label="Nuestro alcance">
      <div class="alcance-header">
        <div>
          <div class="kicker">${c2.kicker}</div>
          <h2 class="scene-title">${c2.title}</h2>
        </div>
        <div class="period-badge">${c2.periodLabel}</div>
      </div>

      <div class="alcance-triptych">
        ${c2.metrics
          .map(
            (m, i) => `
          <div class="alcance-block" data-alcance="${i}">
            <span class="alcance-eyebrow">${m.eyebrow}</span>
            <div class="alcance-num">${m.value}</div>
            <div class="alcance-label">${m.label}</div>
          </div>
        `
          )
          .join('')}
      </div>

      <div class="alcance-footer">
        <p class="editorial-note">${c2.note}</p>
      </div>
    </article>

    <!-- 4. Lo que mejoró (70% cumplimiento de marca + 3 avances reportados) -->
    <article class="scene scene--split" data-chapter="3" aria-label="Lo que mejoró">
      <div class="split-copy">
        <div class="kicker">${c3.kicker}</div>
        <h2 class="scene-title">${c3.title}</h2>
        <div class="period-badge">${c3.periodLabel}</div>
        <div>
          <div class="hero-number">${c3.compliance.value}</div>
          <p class="hero-number-caption">${c3.compliance.label}</p>
        </div>
        <p class="editorial-note">${c3.compliance.caption}</p>
      </div>

      <div class="split-panel-overlay">
        <div class="improvements-panel">
          <div class="compliance-meter">
            <div class="compliance-meter-head">
              <span class="compliance-meter-label">Cumplimiento de objetivos de la marca</span>
              <span class="compliance-meter-val">${c3.compliance.value}</span>
            </div>
            <div class="compliance-track">
              <div class="compliance-fill" data-meter="compliance"></div>
            </div>
          </div>

          <div class="improvements-list">
            ${c3.improvements
              .map(
                (imp, i) => `
              <div class="improvement-card" data-imp="${i}">
                <span class="improvement-code">${imp.code}</span>
                <div>
                  <h3 class="improvement-title">${imp.title}</h3>
                  <p class="improvement-detail">${imp.detail}</p>
                </div>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      </div>
    </article>

    <!-- 5. Crecimiento y equipo (+27% facturación + organización y autonomía) -->
    <article class="scene scene--split" data-chapter="4" aria-label="Crecimiento y equipo">
      <div class="split-copy">
        <div class="kicker">${c4.kicker}</div>
        <h2 class="scene-title">${c4.title}</h2>
        <div class="period-badge">${c4.periodLabel}</div>
        <div>
          <div class="hero-number">${c4.growth.value}</div>
          <p class="hero-number-caption">${c4.growth.label}</p>
        </div>
        <p class="editorial-lead">${c4.story}</p>
      </div>

      <div class="split-panel-overlay">
        <div class="growth-panel">
          <div class="growth-pillars">
            ${c4.pillars
              .map(
                (p, i) => `
              <div class="pillar-card" data-pillar="${i}">
                <span class="pillar-eyebrow">${p.eyebrow}</span>
                <h3 class="pillar-title">${p.title}</h3>
                <p class="pillar-body">${p.body}</p>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      </div>
    </article>

    <!-- 6. Cierre -->
    <article class="scene scene--cierre" data-chapter="5" aria-label="Cierre">
      <div class="split-copy">
        <div class="kicker">${c5.kicker}</div>
        <h2 class="cierre-title">${c5.title}</h2>
        <p class="editorial-lead">${c5.gratitude}</p>
        <div class="priority-box">
          <span class="priority-eyebrow">${c5.priorityHeading}</span>
          <p class="priority-text">${c5.priorityText}</p>
        </div>
      </div>

      <div class="cierre-signoff">
        <img class="cierre-logo" src="${data.brand.logoWhite}" alt="${data.brand.name}" />
        <span class="cierre-gerencia">${c5.signature}</span>
      </div>
    </article>
  `;
}

function buildStaticFlow(container, data) {
  const [c0, c1, c2, c3, c4, c5] = data.chapters;

  container.innerHTML = `
    <section class="flow-section flow-section--hero">
      <div class="portada-kicker">${c0.kicker}</div>
      <h1>${c0.title} <span class="portada-year">${c0.year}</span></h1>
      <p class="portada-subtitle">${c0.subtitle}</p>
    </section>

    <section class="flow-section">
      <div class="kicker">${c1.kicker}</div>
      <h2>${c1.title}</h2>
      <div class="period-badge">${c1.periodLabel}</div>
      <ul class="flow-list">
        ${c1.goals.map((g) => `<li><strong class="num" style="color:var(--brand-blue-bright);margin-right:10px">${g.code}</strong>${g.text}</li>`).join('')}
      </ul>
    </section>

    <section class="flow-section">
      <div class="kicker">${c2.kicker}</div>
      <h2>${c2.title}</h2>
      <div class="period-badge">${c2.periodLabel}</div>
      <div class="flow-grid-3">
        ${c2.metrics
          .map(
            (m) => `
          <div class="flow-stat">
            <div class="flow-stat-val">${m.value}</div>
            <div class="flow-stat-label">${m.label}</div>
          </div>
        `
          )
          .join('')}
      </div>
      <p class="editorial-note" style="margin-top:16px">${c2.note}</p>
    </section>

    <section class="flow-section">
      <div class="kicker">${c3.kicker}</div>
      <h2>${c3.title}</h2>
      <div class="flow-hero-num">${c3.compliance.value}</div>
      <p class="hero-number-caption">${c3.compliance.label}</p>
      <ul class="flow-list">
        ${c3.improvements.map((imp) => `<li><strong>${imp.title}</strong><div style="color:var(--text-secondary);font-size:0.92rem;margin-top:4px">${imp.detail}</div></li>`).join('')}
      </ul>
    </section>

    <section class="flow-section">
      <div class="kicker">${c4.kicker}</div>
      <h2>${c4.title}</h2>
      <div class="flow-hero-num">${c4.growth.value}</div>
      <p class="hero-number-caption">${c4.growth.label}</p>
      <p class="editorial-lead" style="margin-top:14px">${c4.story}</p>
      <ul class="flow-list">
        ${c4.pillars.map((p) => `<li><strong>${p.title}</strong><div style="color:var(--text-secondary);font-size:0.92rem;margin-top:4px">${p.body}</div></li>`).join('')}
      </ul>
    </section>

    <section class="flow-section flow-section--hero">
      <div class="kicker">${c5.kicker}</div>
      <h2>${c5.title}</h2>
      <p class="editorial-lead">${c5.gratitude}</p>
      <div class="priority-box" style="margin-top:18px">
        <span class="priority-eyebrow">${c5.priorityHeading}</span>
        <p class="priority-text">${c5.priorityText}</p>
      </div>
      <div class="flow-signoff">
        <img class="cierre-logo" src="${data.brand.logoWhite}" alt="${data.brand.name}" />
        <span class="cierre-gerencia">${c5.signature}</span>
      </div>
    </section>
  `;
}

function init() {
  document.title = PRESENTATION_DATA.brand.documentTitle;

  const scenesLayer = document.getElementById('scenesLayer');
  const staticFlow = document.getElementById('staticFlow');
  const luminousSvg = document.getElementById('luminousSvg');
  const runwayEl = document.getElementById('scrollRunway');
  const railEl = document.getElementById('chapterRail');
  const chapterCurrentEl = document.getElementById('chapterCurrent');
  const chapterNameEl = document.getElementById('chapterName');
  const progressFillEl = document.getElementById('progressFill');
  const fullscreenBtn = document.getElementById('fullscreenBtn');
  const beamPrimary = document.querySelector('.backdrop-beam');
  const beamSecondary = document.querySelector('.backdrop-beam--secondary');

  buildDesktopScenes(scenesLayer, PRESENTATION_DATA);
  buildStaticFlow(staticFlow, PRESENTATION_DATA);

  const chapterEls = Array.from(scenesLayer.querySelectorAll('.scene'));
  const goalEls = Array.from(scenesLayer.querySelectorAll('[data-goal]'));
  const alcanceEls = Array.from(scenesLayer.querySelectorAll('[data-alcance]'));
  const complianceFillEl = scenesLayer.querySelector('[data-meter="compliance"]');
  const impEls = Array.from(scenesLayer.querySelectorAll('[data-imp]'));
  const pillarEls = Array.from(scenesLayer.querySelectorAll('[data-pillar]'));

  railEl.innerHTML = PRESENTATION_DATA.chapters
    .map(
      (ch, idx) => `
      <button class="rail-dot" type="button" data-goto="${idx}" aria-label="Ir al capítulo ${idx + 1}: ${ch.label}">
        <span class="rail-tooltip"><span class="num">${String(idx + 1).padStart(2, '0')}</span> · ${ch.label}</span>
      </button>
    `
    )
    .join('');

  const railDots = Array.from(railEl.querySelectorAll('.rail-dot'));
  const frameMorph = createFrameMorph(luminousSvg, PRESENTATION_DATA);

  const engine = initScrollEngine({
    runwayEl,
    chapterCount: PRESENTATION_DATA.chapters.length,
    chapterAnchors: [0.38, 1.56, 2.68, 3.58, 4.58, 5.76],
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
          const fadeOut = 1 - smoothstep(0.46, 0.94, t);
          opacity = fadeOut;
          translateY = (1 - fadeOut) * -18;
        } else if (idx === chapterEls.length - 1) {
          const fadeIn = smoothstep(idx - 0.24, idx + 0.14, t);
          opacity = fadeIn;
          translateY = (1 - fadeIn) * 18;
        } else {
          const fadeIn = smoothstep(idx - 0.30, idx + 0.08, t);
          const fadeOut = 1 - smoothstep(idx + 0.68, idx + 1.02, t);
          opacity = fadeIn * fadeOut;
          translateY = (1 - fadeIn) * 18 + (1 - fadeOut) * -18;
        }

        el.style.opacity = opacity.toFixed(3);
        el.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0)`;
        el.classList.toggle('is-active', opacity > 0.45);
      });

      // Revelación escalonada de las 3 metas (Capítulo 2)
      goalEls.forEach((el, i) => {
        const start = 0.96 + i * 0.15;
        el.style.setProperty('--goal-reveal', smoothstep(start, start + 0.24, t).toFixed(3));
      });

      // Revelación secuencial en orden exacto: 175 -> 63 -> 32 (Capítulo 3)
      alcanceEls.forEach((el, i) => {
        const start = 2.02 + i * 0.20;
        el.style.setProperty('--block-reveal', smoothstep(start, start + 0.24, t).toFixed(3));
      });

      // Barra de 70% y 3 avances reportados (Capítulo 4)
      if (complianceFillEl) {
        complianceFillEl.style.setProperty('--meter-fill', smoothstep(2.96, 3.38, t).toFixed(3));
      }
      impEls.forEach((el, i) => {
        const start = 3.06 + i * 0.14;
        el.style.setProperty('--imp-reveal', smoothstep(start, start + 0.22, t).toFixed(3));
      });

      // Pilares de equipo y autonomía (Capítulo 5)
      pillarEls.forEach((el, i) => {
        const start = 4.04 + i * 0.18;
        el.style.setProperty('--pillar-reveal', smoothstep(start, start + 0.26, t).toFixed(3));
      });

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
