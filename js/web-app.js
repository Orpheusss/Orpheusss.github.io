import { PORTFOLIO_DATA as D } from '../data/portfolio-data.js';

function renderOohBillboard() {
  return `
    <div class="ooh-mockup">
      <div class="ooh-sky-tag">
        <span>OOH · SUBURBAN PETROL STATION CONTEXTUAL DIGITAL BILLBOARD</span>
        <span class="concept-pill">Creative Concept Mockup</span>
      </div>
      <div class="ooh-board-frame">
        <div class="ooh-board-top">
          <span class="ooh-brand-mark">BYD AUSTRALIA · ATTO 3 / DOLPHIN / SEAL</span>
          <span class="ooh-live-dot">LIVE FEED · MELBOURNE / SYDNEY</span>
        </div>
        <div class="ooh-headline">Brilliance, Within Your Reach.</div>
        <div class="ooh-compare">
          <div class="ooh-metric-box petrol">
            <div class="ooh-metric-label">Today's Unleaded Petrol</div>
            <div class="ooh-metric-val">AUD $2.19<span style="font-size:12px;font-weight:500;"> / L</span></div>
            <div class="ooh-metric-sub">≈ $110 per full tank (50L)</div>
          </div>
          <div class="ooh-metric-box ev">
            <div class="ooh-metric-label">BYD Full Home Charge</div>
            <div class="ooh-metric-val">AUD $14.80</div>
            <div class="ooh-metric-sub">Blade Battery · Up to 480km WLTP</div>
          </div>
        </div>
      </div>
      <div class="ooh-poles">
        <div class="ooh-pole"></div>
        <div class="ooh-pole"></div>
      </div>
      <div class="ooh-ground-caption">
        <span>“Pump Shock” 痛点触发：在车主加油瞬间形成强烈心理价差对比</span>
        <span class="mono">BYD.COM.AU/SMARTSWITCH</span>
      </div>
    </div>
  `;
}

function buildAppHtml() {
  const { profile, toc, byd, scoring, nab, crisis, trackRecord } = D;

  return `
    <!-- HERO -->
    <section id="top" class="hero">
      <div class="container hero-grid">
        <div>
          <div class="kicker">BRAND STRATEGY · IMC · AIGC PRODUCTION PORTFOLIO</div>
          <h1 class="hero-title">
            以策略框架驱动传播，<br />用 <em>AI 工作流</em> 加速创意落地。
          </h1>
          <p class="hero-lead">${profile.taglineCn}</p>
          <div class="hero-pills">
            ${profile.targetRoles.map((r) => `<span class="badge">${r}</span>`).join('')}
            <span class="badge badge-alt">${profile.availability}</span>
          </div>
        </div>

        <aside class="hero-meta-card">
          <div class="kicker" style="margin-bottom:10px;">CANDIDATE SNAPSHOT · 候选人速览</div>
          <div class="meta-row"><span class="meta-key">Name</span><span class="meta-val">${profile.nameCn} · ${profile.nameEn}</span></div>
          <div class="meta-row"><span class="meta-key">Education</span><span class="meta-val">墨尔本大学 Media &amp; Comms (${profile.period})</span></div>
          <div class="meta-row"><span class="meta-key">Academic</span><span class="meta-val">${profile.wam} · 全英文工作语言</span></div>
          <div class="meta-row"><span class="meta-key">Availability</span><span class="meta-val">${profile.availability}</span></div>
          <div class="meta-row"><span class="meta-key">Email</span><span class="meta-val mono" style="font-size:12px;">${profile.email}</span></div>
          <div class="meta-row"><span class="meta-key">Phone</span><span class="meta-val" style="font-size:12px;">${profile.phoneMasked}</span></div>
        </aside>
      </div>
    </section>

    <!-- PILLARS & TOC -->
    <section class="section">
      <div class="container">
        <div class="kicker">CAPABILITY ARCHITECTURE · 核心竞争力三角</div>
        <h2 class="section-title">为什么适合 4A / 品牌传播与市场部团队</h2>
        <div class="grid-3" style="margin-top:26px;">
          ${profile.pillars
            .map(
              (p) => `
            <div class="card">
              <div class="pillar-num">${p.num}</div>
              <div class="pillar-title">${p.titleCn}</div>
              <div class="pillar-en">${p.titleEn}</div>
              <p class="pillar-desc">${p.desc}</p>
            </div>`
            )
            .join('')}
        </div>

        <div class="toc-list">
          ${toc
            .map(
              (item) => `
            <a class="toc-item" href="${item.anchor}">
              <span class="toc-num">${item.num}</span>
              <span class="toc-tag">${item.tag}</span>
              <div>
                <div class="toc-title">${item.title}</div>
                <div class="toc-sub">${item.subtitle}</div>
              </div>
              <span class="toc-page">${item.pages}</span>
            </a>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <!-- CASE 01: BYD AUSTRALIA -->
    <section id="case-byd" class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <div class="kicker">${byd.kicker}</div>
            <h2 class="section-title">${byd.titleCn}</h2>
            <p class="section-sub">${byd.summary}</p>
          </div>
          <span class="badge">核心主案 · 2,086-word IMC 商业转译</span>
        </div>

        <div class="grid-4">
          ${byd.metrics
            .map(
              (m) => `
            <div class="kpi-card">
              <div class="kpi-val">${m.value}</div>
              <div class="kpi-label">${m.label}</div>
              <div class="kpi-sub">${m.sub}</div>
            </div>`
            )
            .join('')}
        </div>

        <div class="grid-2" style="margin-top:22px;">
          <div class="card">
            <div class="kicker" style="margin-bottom:12px;">SITUATION ANALYSIS · SWOT 冲突拆解</div>
            <div class="swot-grid">
              <div class="swot-cell"><h4>S · STRENGTHS</h4><p>${byd.swot.strengths}</p></div>
              <div class="swot-cell"><h4>W · WEAKNESSES</h4><p>${byd.swot.weaknesses}</p></div>
              <div class="swot-cell"><h4>O · OPPORTUNITIES</h4><p>${byd.swot.opportunities}</p></div>
              <div class="swot-cell"><h4>T · THREATS</h4><p>${byd.swot.threats}</p></div>
            </div>
          </div>

          <div class="persona-box">
            <div class="kicker">TARGET AUDIENCE · 核心目标受众</div>
            <h3 style="font-family:var(--heading-font);font-size:22px;margin:8px 0 4px;">${byd.persona.name} · ${byd.persona.nameCn}</h3>
            <p style="font-size:13px;color:var(--ink-muted);margin-bottom:14px;">${byd.persona.demo}</p>
            <p style="font-size:13.5px;color:var(--ink-secondary);margin-bottom:10px;"><strong>生活阶段：</strong>${byd.persona.lifeStage}</p>
            <p style="font-size:13.5px;color:var(--ink-secondary);"><strong>消费心理：</strong>${byd.persona.mindset}</p>
            <div class="shift-bar">
              <span>${byd.persona.shiftFrom}</span>
              <span class="arrow">→</span>
              <strong>${byd.persona.shiftTo}</strong>
            </div>
          </div>
        </div>

        <div class="big-idea-banner">
          <div>
            <div class="kicker" style="color:#FDE68A;">BIG IDEA &amp; MESSAGE STRATEGY</div>
            <div class="big-idea-quote">${byd.bigIdea.headline}</div>
            <div style="font-size:14px;opacity:0.82;margin-top:6px;">${byd.bigIdea.subCn}</div>
          </div>
          <div style="display:flex;flex-direction:column;gap:12px;">
            ${byd.bigIdea.dualMeaning
              .map(
                (item) => `
              <div style="background:rgba(255,255,255,0.08);padding:12px 14px;border-radius:6px;">
                <div style="font-size:13px;font-weight:700;">${item.term}</div>
                <div style="font-size:12.5px;opacity:0.86;margin-top:3px;">${item.desc}</div>
              </div>`
              )
              .join('')}
          </div>
        </div>

        <div class="kicker" style="margin-bottom:12px;">SOEP INTEGRATED MEDIA MATRIX · 全链路媒介矩阵</div>
        <div class="grid-4">
          ${byd.soep
            .map(
              (s) => `
            <div class="soep-card">
              <div class="soep-head">
                <div class="soep-letter">${s.code}</div>
                <div>
                  <div style="font-size:12px;font-weight:700;">${s.pillar}</div>
                  <div style="font-size:10.5px;color:var(--ink-muted);">${s.role}</div>
                </div>
              </div>
              <div style="font-size:13.5px;font-weight:700;margin-top:4px;">${s.tactic}</div>
              <p style="font-size:12.5px;color:var(--ink-secondary);">${s.detail}</p>
            </div>`
            )
            .join('')}
        </div>

        <!-- Creative Concept Mockup + Interactive Calculator -->
        <div class="grid-2" style="margin-top:24px;align-items:stretch;">
          <div style="display:flex;flex-direction:column;gap:12px;">
            <div class="kicker">PAID MEDIA CONCEPT · “PUMP SHOCK” 户外动态大屏概念</div>
            ${renderOohBillboard()}
          </div>

          <div class="calc-panel">
            <div class="kicker">OWNED MICROSITE DEMO · 可交互 3 年省油与减碳计算器</div>
            <h3 style="font-size:18px;margin-top:6px;">体验 BYD 澳洲微站留资工具（拖动滑块实时测算）</h3>
            <p style="font-size:12.5px;color:var(--ink-muted);margin-top:4px;">基于澳洲典型汽油车（9.0L/100km）vs BYD 纯电（15.5 kWh/100km）测算模型</p>

            <div class="calc-slider-group">
              <div class="calc-slider-row">
                <div class="calc-slider-label">
                  <span>每周通勤与出行里程</span>
                  <span class="mono" id="kmVal">320 km / 周</span>
                </div>
                <input id="kmSlider" type="range" min="100" max="800" step="20" value="320" />
              </div>

              <div class="calc-slider-row">
                <div class="calc-slider-label">
                  <span>当前无铅汽油单价（AUD / L）</span>
                  <span class="mono" id="petrolVal">AUD $2.15 / L</span>
                </div>
                <input id="petrolSlider" type="range" min="1.6" max="2.8" step="0.05" value="2.15" />
              </div>

              <div class="calc-slider-row" style="margin-bottom:0;">
                <div class="calc-slider-label">
                  <span>家庭充电电价（AUD / kWh）</span>
                  <span class="mono" id="elecVal">AUD $0.28 / kWh</span>
                </div>
                <input id="elecSlider" type="range" min="0.12" max="0.45" step="0.01" value="0.28" />
              </div>
            </div>

            <div class="calc-outputs">
              <div class="calc-out-card">
                <div class="calc-out-val" id="save3yr">$6,645</div>
                <div class="calc-out-label">3 年预计节省油费 (AUD)</div>
              </div>
              <div class="calc-out-card">
                <div class="calc-out-val" id="co2Saved">9.8 t</div>
                <div class="calc-out-label">3 年减少尾气碳排 (CO₂)</div>
              </div>
              <div class="calc-out-card">
                <div class="calc-out-val" id="weeklyDiff">$42.6</div>
                <div class="calc-out-label">每周净省通勤支出 (AUD)</div>
              </div>
            </div>
          </div>
        </div>

        <div class="grid-3" style="margin-top:20px;">
          ${byd.evaluation
            .map(
              (ev) => `
            <div class="card" style="padding:16px 18px;">
              <div class="kicker">${ev.stage}</div>
              <div style="font-size:15px;font-weight:700;margin:6px 0 4px;">${ev.kpi}</div>
              <div style="font-size:12.5px;color:var(--ink-secondary);">${ev.method}</div>
            </div>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <!-- CASE 02: AI FILM SCORING (DARK CINEMA CHAPTER IN EDITORIAL MODE) -->
    <section id="case-scoring" class="section cinema-section">
      <div class="container">
        <div class="section-header">
          <div>
            <div class="kicker">${scoring.kicker}</div>
            <h2 class="section-title">${scoring.titleCn}</h2>
            <p class="section-sub">${scoring.summary}</p>
          </div>
          <span class="badge" style="background:var(--cinema-accent-soft);color:var(--cinema-accent);">真实可播成片 · 4 支视频 + 27 条分轨</span>
        </div>

        <div class="grid-4">
          ${scoring.metrics
            .map(
              (m) => `
            <div class="cinema-card">
              <div class="cinema-kpi-val">${m.value}</div>
              <div style="font-size:13.5px;font-weight:700;margin-top:5px;">${m.label}</div>
              <div class="cinema-muted" style="margin-top:2px;">${m.sub}</div>
            </div>`
            )
            .join('')}
        </div>

        <div class="grid-3" style="margin-top:20px;">
          ${scoring.workflow
            .map(
              (w) => `
            <div class="cinema-card">
              <div class="mono" style="font-size:11px;color:var(--cinema-accent);font-weight:700;">${w.step} · ${w.owner}</div>
              <div style="font-size:16px;font-weight:700;margin:8px 0 6px;">${w.title}</div>
              <p class="cinema-sec">${w.desc}</p>
            </div>`
            )
            .join('')}
        </div>

        <!-- Interactive Screening Room -->
        <div class="player-shell">
          <div class="video-stage">
            <video id="cueVideo" controls playsinline preload="metadata" poster="${scoring.cues[0].poster}">
              <source id="cueVideoSource" src="${scoring.cues[0].video}" type="video/mp4" />
            </video>
            <div class="video-caption-bar">
              <div>
                <div class="mono" id="activeCueCode" style="font-size:11px;color:var(--cinema-accent);font-weight:700;">1M1 · 00:06.0 — 01:11.0</div>
                <div id="activeCueTitle" style="font-size:16px;font-weight:700;margin-top:2px;">${scoring.cues[0].title}</div>
              </div>
              <span class="cinema-muted" id="activeCueStems">5 条独立 MIDI/FLAC 分轨</span>
            </div>
          </div>

          <div class="cinema-card" style="display:flex;flex-direction:column;justify-content:space-between;">
            <div>
              <div class="mono" style="font-size:11px;color:var(--cinema-accent);font-weight:700;">SPOTTING NOTES · 点击时间戳直接跳转播放</div>
              <p id="activeCueConcept" class="cinema-sec" style="margin-top:8px;">${scoring.cues[0].concept}</p>
              <div id="activeHitList" class="hit-list"></div>
            </div>
            <div style="margin-top:14px;">
              <div class="mono" style="font-size:10.5px;color:var(--cinema-ink-muted);">REAPER MULTI-TRACK STEMS</div>
              <div id="activeStemPills" class="stem-pills"></div>
            </div>
          </div>
        </div>

        <div class="cue-tabs" id="cueTabs">
          ${scoring.cues
            .map(
              (c, idx) => `
            <button class="cue-tab ${idx === 0 ? 'active' : ''}" data-cue-index="${idx}" type="button">
              <img src="${c.poster}" alt="${c.title}" />
              <div class="cue-tab-body">
                <div class="cue-tab-code">${c.code} · ${c.duration} · ${c.stemsCount} STEMS</div>
                <div class="cue-tab-title">${c.title}</div>
                <div class="cue-tab-meta">${c.genre}</div>
              </div>
            </button>`
            )
            .join('')}
        </div>

        <div class="cinema-card" style="margin-top:18px;border-left:3px solid var(--cinema-accent);">
          <div class="mono" style="font-size:11px;color:var(--cinema-accent);font-weight:700;">TRANSFERABLE AGENCY VALUE · 商业传播迁移价值</div>
          <p class="cinema-sec" style="margin-top:6px;">${scoring.brandValue}</p>
        </div>
      </div>
    </section>

    <!-- CASE 03: NAB CAMPAIGN ANALYSIS -->
    <section id="case-nab" class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <div class="kicker">${nab.kicker}</div>
            <h2 class="section-title">${nab.titleCn}</h2>
            <p class="section-sub">${nab.summary}</p>
          </div>
          <span class="badge">TBWA × Mindshare · 2026 战役复盘</span>
        </div>

        <div class="grid-3">
          ${nab.context
            .map(
              (c) => `
            <div class="card">
              <div class="kicker">${c.label}</div>
              <p style="font-size:13.5px;color:var(--ink-secondary);margin-top:8px;">${c.text}</p>
            </div>`
            )
            .join('')}
        </div>

        <div class="grid-2" style="margin-top:22px;">
          <div class="card">
            <div class="kicker">MESSAGE ARCHITECTURE · 情感叙事策略</div>
            <h3 style="font-family:var(--heading-font);font-size:24px;margin:8px 0 4px;">${nab.message.coreIdea}</h3>
            <div style="font-size:13px;font-weight:600;color:var(--accent);margin-bottom:12px;">${nab.message.deviceCn}</div>
            <ul style="padding-left:18px;display:flex;flex-direction:column;gap:8px;font-size:13.5px;color:var(--ink-secondary);">
              ${nab.message.points.map((pt) => `<li>${pt}</li>`).join('')}
            </ul>
          </div>

          <div class="card">
            <div class="kicker">SERIALIZED SEQUENCING · META ADS 实测拆解</div>
            <p style="font-size:13px;color:var(--ink-secondary);margin:8px 0 14px;">${nab.media.serializedDesc}</p>
            <div class="grid-2" style="gap:12px;">
              ${nab.media.adCards
                .map(
                  (ad) => `
                <div class="meta-ad-card">
                  <div class="meta-ad-top">
                    <span class="meta-ad-active">● Active</span>
                    <span>FB / IG</span>
                  </div>
                  <div class="mono" style="font-size:10px;color:var(--ink-muted);margin-top:6px;">${ad.id}</div>
                  <div class="meta-ad-copy">“${ad.copy}”</div>
                  <div class="badge" style="margin-bottom:6px;">${ad.tag}</div>
                  <p style="font-size:12px;color:var(--ink-secondary);">${ad.note}</p>
                </div>`
                )
                .join('')}
            </div>
          </div>
        </div>

        <div class="persona-box" style="margin-top:20px;">
          <div class="kicker">STRATEGIC RECOMMENDATION · 增量优化提案</div>
          <h3 style="font-size:18px;margin:6px 0 8px;">${nab.recommendation.title}</h3>
          <p style="font-size:13.5px;color:var(--ink-secondary);">${nab.recommendation.detail}</p>
        </div>
      </div>
    </section>

    <!-- CASE 04: CRISIS PR MATRIX -->
    <section id="case-crisis" class="section">
      <div class="container">
        <div class="section-header">
          <div>
            <div class="kicker">${crisis.kicker}</div>
            <h2 class="section-title">${crisis.titleCn}</h2>
            <p class="section-sub">${crisis.summary}</p>
          </div>
          <span class="badge">SCCT × Platform Affordances</span>
        </div>

        <div class="grid-3">
          ${crisis.threeStages
            .map(
              (st) => `
            <div class="card">
              <div class="kicker">${st.stage}</div>
              <div style="font-size:16px;font-weight:700;margin:6px 0 3px;">${st.caseName}</div>
              <div class="mono" style="font-size:11px;color:var(--ink-muted);margin-bottom:10px;">${st.en} · ${st.theory}</div>
              <p style="font-size:13px;color:var(--ink-secondary);">${st.insight}</p>
            </div>`
            )
            .join('')}
        </div>

        <div style="margin-top:24px;">
          <div class="kicker" style="margin-bottom:10px;">${crisis.matrixTitle}</div>
          <table class="matrix-table">
            <thead>
              <tr>
                <th style="width:18%;">策略维度</th>
                <th style="width:41%;">Instagram Reels（视觉与人格化情感场）</th>
                <th style="width:41%;">X / Twitter（公共议程与事实核查场）</th>
              </tr>
            </thead>
            <tbody>
              ${crisis.matrix
                .map(
                  (row) => `
                <tr>
                  <td><strong>${row.dimension}</strong></td>
                  <td>${row.ig}</td>
                  <td>${row.x}</td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- TRACK RECORD (RESUME ALIGNMENT) -->
    <section id="track-record" class="section">
      <div class="container">
        <div class="kicker">${trackRecord.kicker}</div>
        <h2 class="section-title">${trackRecord.titleCn}</h2>
        <p class="section-sub">与简历经历 100% 闭环对齐：覆盖本土纸媒/新媒体实战、小红书定性研究方法论与跨文化项目管理。</p>

        <div class="grid-3" style="margin-top:26px;">
          ${trackRecord.items
            .map(
              (it) => `
            <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;">
              <div>
                <div class="kicker">${it.badge}</div>
                <h3 style="font-size:18px;margin:8px 0 4px;">${it.org}</h3>
                <div style="font-size:12px;color:var(--accent);font-weight:600;margin-bottom:12px;">${it.role}</div>
                <ul style="padding-left:18px;display:flex;flex-direction:column;gap:8px;font-size:13px;color:var(--ink-secondary);">
                  ${it.highlights.map((h) => `<li>${h}</li>`).join('')}
                </ul>
              </div>
              <div class="slot-box">${it.slotNote}</div>
            </div>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <!-- FOOTER -->
    <footer class="site-footer">
      <div class="container footer-grid">
        <div>
          <div class="kicker">READY TO CONTRIBUTE · 期待加入您的团队</div>
          <h2 style="font-family:var(--heading-font);font-size:32px;margin:8px 0 6px;">${profile.nameCn} · ${profile.nameEn}</h2>
          <p style="font-size:14px;color:var(--ink-secondary);">${profile.university} · ${profile.availability}</p>
        </div>
        <div style="text-align:right;">
          <div class="mono" style="font-size:14px;font-weight:700;color:var(--accent);">${profile.email}</div>
          <div style="font-size:12.5px;color:var(--ink-muted);margin-top:4px;">${profile.phoneMasked}</div>
          <div style="margin-top:12px;display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap;">
            <a class="deck-link" href="${profile.pdfEditorial}" download>下载 4A 编辑杂志版 PDF ↓</a>
            <a class="deck-link" href="${profile.pdfSwiss}" download>下载瑞士策略网格版 PDF ↓</a>
          </div>
        </div>
      </div>
    </footer>
  `;
}

// Mount app
document.getElementById('app').innerHTML = buildAppHtml();

// 1. Theme Switcher
const rootEl = document.documentElement;
const themeBtns = document.querySelectorAll('[data-set-theme]');
const deckPreviewLink = document.getElementById('deckPreviewLink');
const pdfDownloadLink = document.getElementById('pdfDownloadLink');

function setTheme(theme) {
  rootEl.setAttribute('data-theme', theme);
  themeBtns.forEach((b) => b.classList.toggle('active', b.dataset.setTheme === theme));
  deckPreviewLink.href = `deck.html?theme=${theme}`;
  if (pdfDownloadLink) {
    pdfDownloadLink.href = theme === 'swiss' ? D.profile.pdfSwiss : D.profile.pdfEditorial;
  }
}

themeBtns.forEach((btn) => {
  btn.addEventListener('click', () => setTheme(btn.dataset.setTheme));
});

// 2. Interactive BYD 3-Year Savings & CO2 Calculator
const kmSlider = document.getElementById('kmSlider');
const petrolSlider = document.getElementById('petrolSlider');
const elecSlider = document.getElementById('elecSlider');

function updateCalculator() {
  const kmWeek = Number(kmSlider.value);
  const petrolPrice = Number(petrolSlider.value);
  const elecPrice = Number(elecSlider.value);

  document.getElementById('kmVal').textContent = `${kmWeek} km / 周`;
  document.getElementById('petrolVal').textContent = `AUD $${petrolPrice.toFixed(2)} / L`;
  document.getElementById('elecVal').textContent = `AUD $${elecPrice.toFixed(2)} / kWh`;

  // 9.0 L / 100km petrol SUV vs 15.5 kWh / 100km BYD EV
  const weeklyPetrolCost = (kmWeek / 100) * 9.0 * petrolPrice;
  const weeklyEvCost = (kmWeek / 100) * 15.5 * elecPrice;
  const weeklySavings = Math.max(0, weeklyPetrolCost - weeklyEvCost);
  const savings3yr = Math.round(weeklySavings * 52 * 3);

  // Tailpipe CO2: 2.31 kg CO2 per liter petrol burned
  const liters3yr = (kmWeek / 100) * 9.0 * 52 * 3;
  const co2Tonnes = (liters3yr * 2.31) / 1000;

  document.getElementById('save3yr').textContent = `$${savings3yr.toLocaleString()}`;
  document.getElementById('co2Saved').textContent = `${co2Tonnes.toFixed(1)} t`;
  document.getElementById('weeklyDiff').textContent = `$${weeklySavings.toFixed(1)}`;
}

[kmSlider, petrolSlider, elecSlider].forEach((el) => el.addEventListener('input', updateCalculator));
updateCalculator();

// 3. Interactive AI Film Scoring Screening Room
const videoEl = document.getElementById('cueVideo');
const videoSrcEl = document.getElementById('cueVideoSource');
const cueTabs = document.querySelectorAll('.cue-tab');

function loadCue(index, autoPlay = false) {
  const cue = D.scoring.cues[index];
  cueTabs.forEach((t, i) => t.classList.toggle('active', i === index));

  videoEl.pause();
  videoEl.poster = cue.poster;
  videoSrcEl.src = cue.video;
  videoEl.load();
  if (autoPlay) {
    videoEl.play().catch(() => {});
  }

  document.getElementById('activeCueCode').textContent = `${cue.code} · ${cue.range} (${cue.duration})`;
  document.getElementById('activeCueTitle').textContent = cue.title;
  document.getElementById('activeCueStems').textContent = `${cue.stemsCount} 条独立 MIDI/FLAC 分轨`;
  document.getElementById('activeCueConcept').textContent = cue.concept;

  const hitListEl = document.getElementById('activeHitList');
  hitListEl.innerHTML = cue.hits
    .map(
      (h) => `
      <div class="hit-row ${h.highlight ? 'highlight' : ''}" data-seek="${h.sec}">
        <span class="hit-time">${h.t}</span>
        <span>${h.note}</span>
      </div>`
    )
    .join('');

  hitListEl.querySelectorAll('[data-seek]').forEach((row) => {
    row.addEventListener('click', () => {
      const targetSec = Number(row.dataset.seek);
      videoEl.currentTime = targetSec;
      videoEl.play().catch(() => {});
    });
  });

  document.getElementById('activeStemPills').innerHTML = cue.stems
    .map((s) => `<span class="stem-pill">${s}</span>`)
    .join('');
}

cueTabs.forEach((tab) => {
  tab.addEventListener('click', () => loadCue(Number(tab.dataset.cueIndex), true));
});
loadCue(0, false);
