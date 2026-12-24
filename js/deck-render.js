import { PORTFOLIO_DATA as D } from '../data/portfolio-data.js';

const params = new URLSearchParams(window.location.search);
const theme = params.get('theme') === 'swiss' ? 'swiss' : 'editorial';
document.documentElement.setAttribute('data-theme', theme);
document.title =
  theme === 'swiss'
    ? '徐闻君_作品集_瑞士策略网格版'
    : '徐闻君_作品集_4A编辑杂志版';

const btnEd = document.getElementById('btnEditorial');
const btnSw = document.getElementById('btnSwiss');
if (btnEd && btnSw) {
  btnEd.classList.toggle('active', theme === 'editorial');
  btnSw.classList.toggle('active', theme === 'swiss');
}

function slideFooter(pageNum, sectionLabel) {
  return `
    <footer class="s-footer">
      <span>WENJUN XU · 徐闻君 — BRAND STRATEGY, IMC &amp; AIGC PORTFOLIO</span>
      <span>${sectionLabel}</span>
      <span>${String(pageNum).padStart(2, '0')} / 13</span>
    </footer>
  `;
}

function renderOohConcept() {
  return `
    <div class="ooh-mockup" style="padding:16px 16px 12px;">
      <div class="ooh-sky-tag">
        <span>PAID OOH · SUBURBAN PETROL STATION DIGITAL BILLBOARD</span>
        <span class="concept-pill">Creative Concept Mockup</span>
      </div>
      <div class="ooh-board-frame" style="padding:14px 16px;">
        <div class="ooh-board-top">
          <span class="ooh-brand-mark">BYD AUSTRALIA · ATTO 3 / DOLPHIN / SEAL</span>
          <span class="ooh-live-dot">LIVE FEED · MEL / SYD</span>
        </div>
        <div class="ooh-headline" style="font-size:21px;margin-bottom:10px;">Brilliance, Within Your Reach.</div>
        <div class="ooh-compare">
          <div class="ooh-metric-box petrol">
            <div class="ooh-metric-label">Today's Unleaded Petrol</div>
            <div class="ooh-metric-val">AUD $2.19<span style="font-size:11px;font-weight:500;"> / L</span></div>
            <div class="ooh-metric-sub">≈ $110 per full tank (50L)</div>
          </div>
          <div class="ooh-metric-box ev">
            <div class="ooh-metric-label">BYD Full Home Charge</div>
            <div class="ooh-metric-val">AUD $14.80</div>
            <div class="ooh-metric-sub">Blade Battery · 480km WLTP</div>
          </div>
        </div>
      </div>
      <div class="ooh-poles" style="height:16px;">
        <div class="ooh-pole" style="height:16px;"></div>
        <div class="ooh-pole" style="height:16px;"></div>
      </div>
      <div class="ooh-ground-caption">
        <span>“Pump Shock” 痛点直击：加油现场实时价差对比，触发心理换购</span>
        <span class="mono">BYD.COM.AU/SMARTSWITCH</span>
      </div>
    </div>
  `;
}

// DAW track lane specs (visualizing actual Spotting Notes & REAPER stems)
const DARK_KNIGHT_TRACKS = [
  { name: '01 Low Pulse & Roots', segs: [[1, 47], [56, 98]] },
  { name: '02 Short String Engine', segs: [[18, 47], [60, 96]] },
  { name: '03 Cello Five-Note Cell', segs: [[32, 47], [65, 97]] },
  { name: '04 Restrained Horn', segs: [[34, 46], [72, 95]] },
  { name: '05 Harmonic Shadow', segs: [[10, 47], [55, 98]] },
  { name: '06 Joker Glass Fragments', segs: [[55, 86]] },
  { name: '07 Sparse Low Percussion', segs: [[30, 47], [70, 96]] },
  { name: '08 Transition Air', segs: [[43, 56]] },
];

const WALLE_TRACKS = [
  { name: '01 Pizzicato Clockwork', segs: [[3, 45], [52, 85]] },
  { name: '02 Comic Bass Steps', segs: [[3, 42], [58, 92]] },
  { name: '03 Marimba Question', segs: [[20, 48], [62, 78]] },
  { name: '04 Flute Character Motif', segs: [[20, 50], [76, 95]] },
  { name: '05 Clarinet Replies', segs: [[48, 72], [80, 94]] },
  { name: '06 Mechanical Glints', segs: [[14, 34], [75, 88]] },
  { name: '07 Light Woodblock Ticks', segs: [[5, 38], [55, 80]] },
  { name: '08 Warm Strings Return', segs: [[84, 98]] },
];

function renderDawBlock(title, subtitle, tracks, hasGap = false) {
  return `
    <div class="daw-box">
      <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:10px;">
        <div>
          <span class="mono" style="font-size:11px;color:var(--cinema-accent);font-weight:700;">${title}</span>
          <span style="font-size:12px;color:var(--cinema-ink-sec);margin-left:10px;">${subtitle}</span>
        </div>
        <span class="mono" style="font-size:10px;color:var(--cinema-ink-muted);">REAPER · 8 INDEPENDENT STEMS</span>
      </div>
      ${tracks
        .map(
          (tr) => `
        <div class="daw-track-row">
          <div class="daw-track-name">${tr.name}</div>
          <div class="daw-lane">
            ${tr.segs
              .map(([a, b]) => `<div class="daw-clip" style="left:${a}%;width:${b - a}%;"></div>`)
              .join('')}
            ${hasGap ? `<div class="daw-gap-marker" style="left:47.5%;width:7.5%;" title="00:42.0 Deliberate Musical Gap"></div>` : ''}
          </div>
        </div>`
        )
        .join('')}
    </div>
  `;
}

function buildDeckSlides() {
  const { profile, toc, byd, scoring, nab, crisis, trackRecord } = D;

  return `
    <!-- P01 COVER -->
    <section class="slide">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span class="kicker">PORTFOLIO 2026 · BRAND STRATEGY · IMC · AIGC WORKFLOW</span>
        <span class="mono" style="font-size:11px;color:var(--ink-muted);">
          ${theme === 'swiss' ? 'EDITION B · SWISS STRATEGY GRID' : 'EDITION A · EDITORIAL × CINEMA'}
        </span>
      </div>

      <div class="cover-layout">
        <div>
          <div class="badge" style="margin-bottom:14px;">求职意向 · 4A / 公关营销 Agency · 出海与消费品牌市场部</div>
          <h1 class="cover-name">
            ${profile.nameCn}
            <span>${profile.nameEn}</span>
          </h1>
          <p style="font-size:17px;color:var(--ink-secondary);max-width:650px;margin:14px 0 24px;line-height:1.6;">
            ${profile.taglineCn}
          </p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <span class="badge">BYD Australia IMC 全案</span>
            <span class="badge">AI 影视配乐 27 轨工作流</span>
            <span class="badge">NAB 4A 战役拆解</span>
            <span class="badge">SCCT 社媒危机公关矩阵</span>
          </div>
        </div>

        <div class="cover-panel">
          <div class="kicker" style="margin-bottom:10px;">CANDIDATE PROFILE</div>
          <div class="cover-meta-line"><span class="mono" style="color:var(--ink-muted);font-size:11px;">UNIVERSITY</span><strong>墨尔本大学 (Unimelb)</strong></div>
          <div class="cover-meta-line"><span class="mono" style="color:var(--ink-muted);font-size:11px;">MAJOR</span><span>Media &amp; Communications (2024–2027)</span></div>
          <div class="cover-meta-line"><span class="mono" style="color:var(--ink-muted);font-size:11px;">ACADEMIC</span><span>${profile.wam} · 英语工作语言</span></div>
          <div class="cover-meta-line"><span class="mono" style="color:var(--ink-muted);font-size:11px;">AVAILABILITY</span><strong>每周 3–5 天 · 可连续 6–8 个月</strong></div>
          <div class="cover-meta-line"><span class="mono" style="color:var(--ink-muted);font-size:11px;">PHONE</span><span class="mono">${profile.phone}</span></div>
          <div class="cover-meta-line"><span class="mono" style="color:var(--ink-muted);font-size:11px;">EMAIL</span><span class="mono">${profile.email}</span></div>
        </div>
      </div>

      ${slideFooter(1, 'COVER')}
    </section>

    <!-- P02 PROFILE & INDEX -->
    <section class="slide">
      <header class="s-head">
        <div>
          <div class="kicker">00 · PROFILE &amp; CONTENTS</div>
          <h2 class="s-title">能力定位与作品集导览</h2>
        </div>
        <span class="mono" style="font-size:11.5px;color:var(--ink-muted);">海外科班策略框架 × 本土新闻采编实感 × AIGC 生产流</span>
      </header>

      <div class="s-body">
        <div class="s-grid-3">
          ${profile.pillars
            .map(
              (p) => `
            <div class="s-card" style="border-top:3px solid var(--accent);">
              <div class="mono" style="font-size:11px;color:var(--accent);font-weight:700;">${p.num} · ${p.titleEn}</div>
              <div style="font-family:var(--heading-font);font-size:18px;font-weight:700;margin:6px 0 6px;">${p.titleCn}</div>
              <p class="s-text">${p.desc}</p>
            </div>`
            )
            .join('')}
        </div>

        <div class="s-card" style="padding:14px 20px;">
          <div class="kicker" style="margin-bottom:8px;">SELECTED WORKS INDEX · 目录索引</div>
          <div style="display:flex;flex-direction:column;">
            ${toc
              .map(
                (t) => `
              <div style="display:grid;grid-template-columns:46px 195px 1fr 82px;gap:14px;align-items:center;padding:10px 0;border-bottom:1px solid var(--border);">
                <span class="mono" style="font-weight:700;color:var(--accent);font-size:14px;">${t.num}</span>
                <span class="mono" style="font-size:10.5px;color:var(--ink-muted);">${t.tag}</span>
                <div>
                  <strong style="font-size:14px;">${t.title}</strong>
                  <span style="font-size:12px;color:var(--ink-secondary);margin-left:10px;">${t.subtitle}</span>
                </div>
                <span class="mono" style="font-size:11px;color:var(--ink-muted);text-align:right;">${t.pages}</span>
              </div>`
              )
              .join('')}
          </div>
        </div>
      </div>

      ${slideFooter(2, 'PROFILE & INDEX')}
    </section>

    <!-- P03 CASE 01 BYD (1/3): INSIGHT & STRATEGY -->
    <section class="slide">
      <header class="s-head">
        <div>
          <div class="kicker">CASE 01 · BYD AUSTRALIA IMC CAMPAIGN (1 / 3)</div>
          <h2 class="s-title">市场洞察与策略定位：破解出海品牌“原产地信任赤字”</h2>
        </div>
        <span class="badge">Brand Strategy · SWOT · Audience · SMART</span>
      </header>

      <div class="s-body">
        <div class="s-grid-4">
          ${byd.metrics
            .map(
              (m) => `
            <div class="s-card" style="padding:14px 16px;">
              <div class="mono" style="font-size:23px;font-weight:700;color:var(--accent);line-height:1.1;">${m.value}</div>
              <div style="font-size:12.5px;font-weight:700;margin-top:5px;">${m.label}</div>
              <div style="font-size:11px;color:var(--ink-muted);margin-top:2px;">${m.sub}</div>
            </div>`
            )
            .join('')}
        </div>

        <div class="s-grid-2" style="flex:1;align-items:stretch;">
          <div class="s-card" style="display:flex;flex-direction:column;justify-content:space-between;">
            <div class="kicker" style="margin-bottom:8px;">SWOT ANALYSIS · 核心市场矛盾</div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;flex:1;">
              <div style="background:var(--surface-alt);border:1px solid var(--border);border-radius:4px;padding:11px 12px;">
                <div class="mono" style="font-size:10.5px;color:var(--accent);font-weight:700;margin-bottom:4px;">S · STRENGTHS</div>
                <p class="s-text" style="font-size:12px;">${byd.swot.strengths}</p>
              </div>
              <div style="background:var(--surface-alt);border:1px solid var(--border);border-radius:4px;padding:11px 12px;">
                <div class="mono" style="font-size:10.5px;color:var(--accent);font-weight:700;margin-bottom:4px;">W · WEAKNESSES</div>
                <p class="s-text" style="font-size:12px;">${byd.swot.weaknesses}</p>
              </div>
              <div style="background:var(--surface-alt);border:1px solid var(--border);border-radius:4px;padding:11px 12px;">
                <div class="mono" style="font-size:10.5px;color:var(--accent);font-weight:700;margin-bottom:4px;">O · OPPORTUNITIES</div>
                <p class="s-text" style="font-size:12px;">${byd.swot.opportunities}</p>
              </div>
              <div style="background:var(--surface-alt);border:1px solid var(--border);border-radius:4px;padding:11px 12px;">
                <div class="mono" style="font-size:10.5px;color:var(--accent);font-weight:700;margin-bottom:4px;">T · THREATS</div>
                <p class="s-text" style="font-size:12px;">${byd.swot.threats}</p>
              </div>
            </div>
          </div>

          <div class="s-card" style="border-left:4px solid var(--accent-2);display:flex;flex-direction:column;justify-content:space-between;">
            <div>
              <div class="kicker">TARGET AUDIENCE · 核心目标客群</div>
              <div style="font-family:var(--heading-font);font-size:22px;font-weight:700;margin:6px 0 3px;">${byd.persona.name} · ${byd.persona.nameCn}</div>
              <div style="font-size:12px;color:var(--ink-muted);margin-bottom:12px;">${byd.persona.demo}</div>
              <p class="s-text" style="margin-bottom:8px;"><strong>核心生活痛点：</strong>${byd.persona.lifeStage}</p>
              <p class="s-text" style="margin-bottom:12px;"><strong>媒介与决策心理：</strong>${byd.persona.mindset}</p>
            </div>
            <div>
              <div class="kicker" style="margin-bottom:6px;">POSITIONING SHIFT · 心智跃迁目标</div>
              <div style="background:var(--bg-subtle);padding:11px 14px;border-radius:4px;font-size:12.5px;display:flex;align-items:center;gap:10px;">
                <span>${byd.persona.shiftFrom}</span>
                <strong style="color:var(--accent);">→</strong>
                <strong>${byd.persona.shiftTo}</strong>
              </div>
              <p class="s-text" style="font-size:11.5px;margin-top:10px;">
                <strong>核心问题界定：</strong>BYD 拥有领先的刀片电池与成本优势，但需通过“理性技术背书 + 感性生活共鸣”跨越澳洲消费者的原产地怀疑，推动其从认知进入考虑与购车阶段。
              </p>
            </div>
          </div>
        </div>
      </div>

      ${slideFooter(3, 'CASE 01 · BYD AUSTRALIA IMC (1/3)')}
    </section>

    <!-- P04 CASE 01 BYD (2/3): BIG IDEA & SOEP -->
    <section class="slide">
      <header class="s-head">
        <div>
          <div class="kicker">CASE 01 · BYD AUSTRALIA IMC CAMPAIGN (2 / 3)</div>
          <h2 class="s-title">核心创意与 SOEP 全链路整合传播矩阵</h2>
        </div>
        <span class="badge">SOEP Framework (Macnamara et al., 2016)</span>
      </header>

      <div class="s-body">
        <div style="background:${theme === 'swiss' ? '#1E3A5F' : '#161614'};color:#FFFFFF;border-radius:var(--radius-md);padding:20px 26px;display:grid;grid-template-columns:1.05fr 1.35fr;gap:24px;align-items:center;">
          <div>
            <div class="mono" style="font-size:10.5px;letter-spacing:0.12em;color:#FDE68A;">BIG IDEA &amp; CORE TAGLINE</div>
            <div style="font-family:var(--font-serif);font-size:30px;font-weight:700;line-height:1.15;margin-top:6px;">${byd.bigIdea.headline}</div>
            <div style="font-size:13.5px;opacity:0.84;margin-top:5px;">${byd.bigIdea.subCn} · 以真实普通澳洲车主叙事破除防御心理</div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
            ${byd.bigIdea.dualMeaning
              .map(
                (item) => `
              <div style="background:rgba(255,255,255,0.09);padding:12px 14px;border-radius:5px;">
                <div style="font-size:12.5px;font-weight:700;margin-bottom:4px;">${item.term}</div>
                <div style="font-size:11.8px;opacity:0.86;line-height:1.5;">${item.desc}</div>
              </div>`
              )
              .join('')}
          </div>
        </div>

        <div class="s-grid-4" style="flex:1;align-items:stretch;">
          ${byd.soep
            .map(
              (s) => `
            <div class="s-card" style="display:flex;flex-direction:column;justify-content:space-between;">
              <div>
                <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
                  <div style="width:30px;height:30px;border-radius:4px;background:var(--accent);color:#FFF;font-family:var(--font-mono);font-weight:700;display:grid;place-items:center;">${s.code}</div>
                  <div>
                    <div style="font-size:12px;font-weight:700;">${s.pillar}</div>
                    <div style="font-size:10.5px;color:var(--ink-muted);">${s.role}</div>
                  </div>
                </div>
                <div style="font-size:13.5px;font-weight:700;margin-bottom:8px;line-height:1.35;">${s.tactic}</div>
                <p class="s-text" style="font-size:12px;">${s.detail}</p>
              </div>
              <div class="mono" style="font-size:10px;color:var(--accent);padding-top:10px;border-top:1px solid var(--border);margin-top:10px;">
                ${s.footerNote}
              </div>
            </div>`
            )
            .join('')}
        </div>
      </div>

      ${slideFooter(4, 'CASE 01 · BYD AUSTRALIA IMC (2/3)')}
    </section>

    <!-- P05 CASE 01 BYD (3/3): CONCEPT MOCKUP & MEASUREMENT -->
    <section class="slide">
      <header class="s-head">
        <div>
          <div class="kicker">CASE 01 · BYD AUSTRALIA IMC CAMPAIGN (3 / 3)</div>
          <h2 class="s-title">创意落地概念视觉与三层 KPI 闭环评估</h2>
        </div>
        <span class="badge">Creative Mockup · First-Party Data · ROI</span>
      </header>

      <div class="s-body">
        <div class="s-grid-2" style="align-items:stretch;">
          <div>
            <div class="kicker" style="margin-bottom:8px;">PAID OOH · “PUMP SHOCK” 场景对比数字大屏</div>
            ${renderOohConcept()}
          </div>

          <div class="s-card" style="display:flex;flex-direction:column;justify-content:space-between;">
            <div>
              <div class="kicker">OWNED MICROSITE UI · 3 年省油与减碳计算器概念</div>
              <div style="font-size:16px;font-weight:700;margin:6px 0 4px;">澳洲典型郊区家庭测算样本（每周通勤 320 km）</div>
              <p class="s-text" style="font-size:12px;margin-bottom:12px;">
                用户仅需输入每周油费与通勤里程，即可实时生成 3 年省钱账单与 CO₂ 减排量，并以“预约 Westfield 低压试驾”承接高意向第一方留资。（注：互动网页版支持实时拖动测算）
              </p>
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;">
                <div style="background:var(--bg-subtle);border:1px solid var(--border);border-radius:4px;padding:12px;">
                  <div class="mono" style="font-size:21px;font-weight:700;color:var(--accent);">AUD $6,645</div>
                  <div style="font-size:11px;color:var(--ink-secondary);margin-top:3px;">3 年预计节省油费</div>
                </div>
                <div style="background:var(--bg-subtle);border:1px solid var(--border);border-radius:4px;padding:12px;">
                  <div class="mono" style="font-size:21px;font-weight:700;color:var(--accent);">9.8 t</div>
                  <div style="font-size:11px;color:var(--ink-secondary);margin-top:3px;">3 年减少尾气碳排</div>
                </div>
                <div style="background:var(--bg-subtle);border:1px solid var(--border);border-radius:4px;padding:12px;">
                  <div class="mono" style="font-size:21px;font-weight:700;color:var(--accent);">$42.6 / wk</div>
                  <div style="font-size:11px;color:var(--ink-secondary);margin-top:3px;">每周净省通勤支出</div>
                </div>
              </div>
            </div>
            <div style="background:var(--surface-alt);border:1px solid var(--border);border-radius:4px;padding:10px 12px;margin-top:12px;font-size:11.8px;color:var(--ink-secondary);">
              <strong>程序化重定向衔接：</strong>对完成计算器测算却未预约试驾的访客，自动推送定制化数字广告，高效完成底漏斗收口。
            </div>
          </div>
        </div>

        <div class="s-grid-3">
          ${byd.evaluation
            .map(
              (ev) => `
            <div class="s-card" style="padding:13px 16px;">
              <div class="kicker">${ev.stage}</div>
              <div style="font-size:14.5px;font-weight:700;margin:5px 0 3px;">${ev.kpi}</div>
              <p class="s-text" style="font-size:12px;">${ev.method}</p>
            </div>`
            )
            .join('')}
        </div>
      </div>

      ${slideFooter(5, 'CASE 01 · BYD AUSTRALIA IMC (3/3)')}
    </section>

    <!-- P06 CASE 02 AI SCORING (1/3): WORKFLOW -->
    <section class="slide cinema">
      <header class="s-head">
        <div>
          <div class="kicker">CASE 02 · AI-ASSISTED FILM SCORING WORKFLOW (1 / 3)</div>
          <h2 class="s-title">AIGC 音画创意生产流：人机协作三阶段架构</h2>
        </div>
        <span class="badge" style="background:var(--cinema-accent-soft);color:var(--cinema-accent);">Human Direction × AI MIDI × REAPER DAW</span>
      </header>

      <div class="s-body">
        <div class="s-grid-4">
          ${scoring.metrics
            .map(
              (m) => `
            <div class="s-card" style="padding:14px 16px;">
              <div class="mono" style="font-size:24px;font-weight:700;color:var(--cinema-accent);">${m.value}</div>
              <div style="font-size:13px;font-weight:700;margin-top:4px;">${m.label}</div>
              <div style="font-size:11px;color:var(--cinema-ink-muted);margin-top:2px;">${m.sub}</div>
            </div>`
            )
            .join('')}
        </div>

        <div class="s-grid-3" style="flex:1;align-items:stretch;">
          ${scoring.workflow
            .map(
              (w) => `
            <div class="s-card" style="border-top:3px solid var(--cinema-accent);display:flex;flex-direction:column;justify-content:space-between;">
              <div>
                <div class="mono" style="font-size:11px;color:var(--cinema-accent);font-weight:700;">${w.step} · ${w.owner}</div>
                <div style="font-family:var(--heading-font);font-size:19px;font-weight:700;margin:10px 0 8px;">${w.title}</div>
                <p class="s-text" style="font-size:12.8px;">${w.desc}</p>
              </div>
              <div class="mono" style="font-size:10.5px;color:var(--cinema-ink-muted);padding-top:10px;border-top:1px solid var(--cinema-border);">
                ${w.step === 'STAGE 01' ? '交付物：0.1s 级 Spotting Notes + 情绪结构' : w.step === 'STAGE 02' ? '交付物：27 条分轨 MIDI 乐器编排' : '交付物：4 支 REAPER 工程 + 同步 MP4 成片'}
              </div>
            </div>`
            )
            .join('')}
        </div>

        <div class="s-card" style="border-left:4px solid var(--cinema-accent);padding:14px 18px;">
          <div class="mono" style="font-size:10.5px;color:var(--cinema-accent);font-weight:700;margin-bottom:4px;">WHY IT MATTERS FOR 4A &amp; BRAND TEAMS · 商业迁移价值</div>
          <p class="s-text" style="font-size:13px;">${scoring.brandValue}</p>
        </div>
      </div>

      ${slideFooter(6, 'CASE 02 · AI FILM SCORING WORKFLOW (1/3)')}
    </section>

    <!-- P07 CASE 02 AI SCORING (2/3): 4 CUES SHOWCASE -->
    <section class="slide cinema">
      <header class="s-head">
        <div>
          <div class="kicker">CASE 02 · AI-ASSISTED FILM SCORING WORKFLOW (2 / 3)</div>
          <h2 class="s-title">4 支经典片段帧级重配成片总览（真实视频关键帧）</h2>
        </div>
        <a href="${profile.scoringUrl}" target="_blank" class="mono" style="font-size:11.5px;color:var(--cinema-accent);text-decoration:underline;text-underline-offset:3px;">
          在线播放 4 支带配乐原片 ↗ orpheusss.github.io/#case-scoring
        </a>
      </header>

      <div class="s-body">
        <div class="s-grid-2" style="gap:16px;flex:1;">
          ${scoring.cues
            .map(
              (c) => `
            <div class="cue-slide-card">
              <div style="display:grid;grid-template-columns:250px 1fr;height:100%;">
                <img src="${c.poster}" alt="${c.title}" style="height:100%;min-height:215px;" />
                <div class="cue-slide-body" style="justify-content:space-between;">
                  <div>
                    <div class="mono" style="font-size:10.5px;color:var(--cinema-accent);font-weight:700;">${c.code} · ${c.range} · ${c.stemsCount} STEMS</div>
                    <div style="font-size:15.5px;font-weight:700;margin-top:2px;">${c.title}</div>
                    <div style="font-size:11.5px;color:var(--cinema-ink-muted);margin-bottom:6px;">${c.genre}</div>
                    <p class="s-text" style="font-size:12px;">${c.concept}</p>
                  </div>
                  <div style="font-family:var(--font-mono);font-size:10px;color:var(--cinema-ink-muted);padding-top:8px;border-top:1px solid var(--cinema-border);">
                    KEY HIT: ${c.hits[Math.min(2, c.hits.length - 1)].t} — ${c.hits[Math.min(2, c.hits.length - 1)].note}
                  </div>
                </div>
              </div>
            </div>`
            )
            .join('')}
        </div>
      </div>

      ${slideFooter(7, 'CASE 02 · AI FILM SCORING WORKFLOW (2/3)')}
    </section>

    <!-- P08 CASE 02 AI SCORING (3/3): DAW & SPOTTING ANATOMY -->
    <section class="slide cinema">
      <header class="s-head">
        <div>
          <div class="kicker">CASE 02 · AI-ASSISTED FILM SCORING WORKFLOW (3 / 3)</div>
          <h2 class="s-title">多轨 DAW 时间轴与“叙事留白”精密控制拆解</h2>
        </div>
        <span class="badge" style="background:var(--cinema-accent-soft);color:var(--cinema-accent);">Spotting Notes × REAPER Multi-Track</span>
      </header>

      <div class="s-body" style="gap:14px;">
        ${renderDawBlock(
          '1M2 · THE DARK KNIGHT (00:00.8 — 01:27.3)',
          '高压追逐推进 + 00:42.0 刻意断音留白（红色虚线区间让位卡车翻车实景音效）',
          DARK_KNIGHT_TRACKS,
          true
        )}
        ${renderDawBlock(
          '1M4 · WALL·E BEAUTY SALON (00:04.0 — 02:17.0)',
          '选择性 Mickey Mousing：拨弦/马林巴/木管交错应答，保留呼吸感与喜剧节奏',
          WALLE_TRACKS,
          false
        )}

        <div class="s-grid-3">
          <div class="s-card" style="padding:12px 15px;">
            <div class="mono" style="font-size:10.5px;color:var(--cinema-accent);font-weight:700;">01 · 留白即张力</div>
            <p class="s-text" style="font-size:11.8px;margin-top:4px;">在 <em>Dark Knight</em> 00:42.0 处主动截断全轨配乐，把空间交还给翻车音效，再切入玻璃碎响营造心理威慑。</p>
          </div>
          <div class="s-card" style="padding:12px 15px;">
            <div class="mono" style="font-size:10.5px;color:var(--cinema-accent);font-weight:700;">02 · 严守对白空间</div>
            <p class="s-text" style="font-size:11.8px;margin-top:4px;">在 <em>2012</em> 与 <em>Star Trek</em> 舰桥台词段主动削薄配器厚度，确保配乐服务叙事而非盖过关键台词。</p>
          </div>
          <div class="s-card" style="padding:12px 15px;">
            <div class="mono" style="font-size:10.5px;color:var(--cinema-accent);font-weight:700;">03 · 模块化复用思维</div>
            <p class="s-text" style="font-size:11.8px;margin-top:4px;">独立分轨 MIDI/FLAC 架构意味着可一键拆分出 60s 主片、15s 社媒切片与纯伴奏版本，高度契合广告投放。</p>
          </div>
        </div>
      </div>

      ${slideFooter(8, 'CASE 02 · AI FILM SCORING WORKFLOW (3/3)')}
    </section>

    <!-- P09 CASE 03 NAB (1/2) -->
    <section class="slide">
      <header class="s-head">
        <div>
          <div class="kicker">CASE 03 · 4A CAMPAIGN DECONSTRUCTION (1 / 2)</div>
          <h2 class="s-title">NAB ‘Your Partner for Every Stage’ 策略与创意叙事拆解</h2>
        </div>
        <span class="badge">TBWA × Mindshare · Jan 2026</span>
      </header>

      <div class="s-body">
        <div class="s-grid-3">
          ${nab.context
            .map(
              (c) => `
            <div class="s-card" style="border-top:3px solid var(--accent);">
              <div class="kicker">${c.label}</div>
              <p class="s-text" style="margin-top:8px;">${c.text}</p>
            </div>`
            )
            .join('')}
        </div>

        <div class="s-grid-2" style="flex:1;align-items:stretch;">
          <div class="s-card" style="display:flex;flex-direction:column;justify-content:space-between;">
            <div>
              <div class="kicker">CREATIVE DEVICE · 创意核心隐喻</div>
              <div style="font-family:var(--heading-font);font-size:26px;font-weight:700;margin:8px 0 4px;">${nab.message.coreIdea}</div>
              <div style="font-size:13px;font-weight:600;color:var(--accent);margin-bottom:10px;">${nab.message.deviceCn}</div>
              <ul style="padding-left:18px;display:flex;flex-direction:column;gap:8px;font-size:12.6px;color:var(--ink-secondary);">
                ${nab.message.points.map((pt) => `<li>${pt}</li>`).join('')}
              </ul>
            </div>
          </div>

          <div class="s-card" style="background:var(--surface-alt);display:flex;flex-direction:column;justify-content:space-between;">
            <div>
              <div class="kicker">TARGET PSYCHOGRAPHICS · “后现代消费者”洞察</div>
              <div style="font-size:16px;font-weight:700;margin:8px 0 8px;">为什么 NAB 主动隐藏利率数字？</div>
              <p class="s-text" style="margin-bottom:12px;">
                面对经历购房、家庭理财或创业转折的澳洲成年人，Kitchen &amp; Proctor (2015) 指出“后现代消费者”对强推销极度警觉且挑剔。相较于理性罗列参数，情绪化剧场切片能触发 <strong>Story Transportation（叙事传输，Kang et al., 2020）</strong>，大幅降低心理抵触。
              </p>
            </div>
            <div style="background:var(--surface);border:1px solid var(--border);border-radius:4px;padding:12px 14px;">
              <div class="mono" style="font-size:10.5px;color:var(--accent);font-weight:700;margin-bottom:4px;">BRAND ARCHITECTURE WIN</div>
              <p class="s-text" style="font-size:12px;">“人生舞台”隐喻具备高度 <strong>可延展性（Conformability）</strong>，无需更改母品牌故事线即可统一承载个人、企业与私行三大条线，同时平滑衔接 NAB App 自助与人工顾问服务。</p>
            </div>
          </div>
        </div>
      </div>

      ${slideFooter(9, 'CASE 03 · NAB CAMPAIGN ANALYSIS (1/2)')}
    </section>

    <!-- P10 CASE 03 NAB (2/2) -->
    <section class="slide">
      <header class="s-head">
        <div>
          <div class="kicker">CASE 03 · 4A CAMPAIGN DECONSTRUCTION (2 / 2)</div>
          <h2 class="s-title">SOEP 媒介协同、序列化投放与增量优化提案</h2>
        </div>
        <span class="badge">Meta Ads Library 实测 · Serialized Sequencing</span>
      </header>

      <div class="s-body">
        <div class="s-card" style="padding:14px 18px;">
          <div class="kicker">TOP-OF-FUNNEL × DIGITAL SYNERGY</div>
          <p class="s-text" style="margin-top:6px;">${nab.media.topFunnel}</p>
        </div>

        <div class="s-grid-2">
          ${nab.media.adCards
            .map(
              (ad) => `
            <div class="s-card" style="border-top:3px solid var(--accent-2);">
              <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:10.5px;color:var(--ink-muted);padding-bottom:8px;border-bottom:1px solid var(--border);">
                <span style="color:#15803D;font-weight:700;">● Active · Meta Ads Library</span>
                <span>Facebook &amp; Instagram</span>
              </div>
              <div class="mono" style="font-size:10.5px;color:var(--ink-muted);margin-top:8px;">${ad.id}</div>
              <div style="font-family:var(--font-serif);font-size:20px;font-weight:700;margin:8px 0 8px;">“${ad.copy}”</div>
              <div class="badge" style="margin-bottom:8px;">${ad.tag}</div>
              <p class="s-text" style="font-size:12.2px;">${ad.note}</p>
            </div>`
            )
            .join('')}
        </div>

        <div class="s-card" style="background:var(--surface-alt);border-left:4px solid var(--accent);padding:16px 20px;">
          <div class="kicker">ORIGINAL STRATEGIC RECOMMENDATION · 增量优化提案</div>
          <div style="font-size:16px;font-weight:700;margin:6px 0 6px;">${nab.recommendation.title}</div>
          <p class="s-text" style="font-size:12.8px;">${nab.recommendation.detail}</p>
        </div>
      </div>

      ${slideFooter(10, 'CASE 03 · NAB CAMPAIGN ANALYSIS (2/2)')}
    </section>

    <!-- P11 CASE 04 CRISIS PR MATRIX -->
    <section class="slide">
      <header class="s-head">
        <div>
          <div class="kicker">CASE 04 · PR &amp; REPUTATION STRATEGY</div>
          <h2 class="s-title">社交媒体品牌身份建构与危机公关策略矩阵</h2>
        </div>
        <span class="badge">SCCT (Coombs) × Platform Affordances</span>
      </header>

      <div class="s-body" style="gap:14px;">
        <div class="s-grid-3">
          ${crisis.threeStages
            .map(
              (st) => `
            <div class="s-card" style="padding:14px 16px;">
              <div class="kicker">${st.stage}</div>
              <div style="font-size:14.5px;font-weight:700;margin:5px 0 2px;">${st.caseName}</div>
              <div class="mono" style="font-size:10px;color:var(--ink-muted);margin-bottom:6px;">${st.en} · ${st.theory}</div>
              <p class="s-text" style="font-size:12px;">${st.insight}</p>
            </div>`
            )
            .join('')}
        </div>

        <div class="s-card" style="padding:14px 18px;">
          <div class="kicker" style="margin-bottom:8px;">${crisis.matrixTitle}</div>
          <table style="width:100%;border-collapse:collapse;font-size:12px;">
            <thead>
              <tr style="background:var(--bg-subtle);">
                <th style="text-align:left;padding:9px 12px;border-bottom:1px solid var(--border);width:17%;">策略维度</th>
                <th style="text-align:left;padding:9px 12px;border-bottom:1px solid var(--border);width:41.5%;">Instagram Reels（强人格化与视觉共情场）</th>
                <th style="text-align:left;padding:9px 12px;border-bottom:1px solid var(--border);width:41.5%;">X / Twitter（公共议程与实时核查场）</th>
              </tr>
            </thead>
            <tbody>
              ${crisis.matrix
                .map(
                  (row) => `
                <tr>
                  <td style="padding:9px 12px;border-bottom:1px solid var(--border);font-weight:700;">${row.dimension}</td>
                  <td style="padding:9px 12px;border-bottom:1px solid var(--border);color:var(--ink-secondary);">${row.ig}</td>
                  <td style="padding:9px 12px;border-bottom:1px solid var(--border);color:var(--ink-secondary);">${row.x}</td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>

      ${slideFooter(11, 'CASE 04 · PR & CRISIS STRATEGY MATRIX')}
    </section>

    <!-- P12 TRACK RECORD -->
    <section class="slide">
      <header class="s-head">
        <div>
          <div class="kicker">05 · SELECTED LOCAL PRACTICE &amp; RESEARCH</div>
          <h2 class="s-title">本土采编实战、小红书平台研究与跨文化经历</h2>
        </div>
        <span class="badge">与简历 100% 闭环对齐</span>
      </header>

      <div class="s-body">
        <div class="s-grid-3" style="flex:1;align-items:stretch;">
          ${trackRecord.items
            .map(
              (it) => `
            <div class="s-card" style="display:flex;flex-direction:column;justify-content:space-between;border-top:3px solid var(--accent);">
              <div>
                <div class="kicker">${it.badge}</div>
                <div style="font-size:17px;font-weight:700;margin:8px 0 4px;">${it.org}</div>
                <div style="font-size:11.8px;color:var(--accent);font-weight:600;margin-bottom:12px;line-height:1.4;">${it.role}</div>
                <ul style="padding-left:16px;display:flex;flex-direction:column;gap:9px;font-size:12.4px;color:var(--ink-secondary);line-height:1.55;">
                  ${it.highlights.map((h) => `<li>${h}</li>`).join('')}
                </ul>
              </div>
              <div style="margin-top:12px;padding:10px 12px;border-left:3px solid var(--accent);border-radius:3px;font-size:11.5px;color:var(--ink);font-weight:500;background:var(--bg-subtle);">
                ${it.slotNote}
              </div>
            </div>`
            )
            .join('')}
        </div>
      </div>

      ${slideFooter(12, 'SELECTED PRACTICE & RESEARCH')}
    </section>

    <!-- P13 BACK COVER -->
    <section class="slide">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <span class="kicker">THANK YOU FOR READING · 感谢审阅</span>
        <span class="mono" style="font-size:11px;color:var(--ink-muted);">WENJUN XU · 2026</span>
      </div>

      <div style="flex:1;display:grid;grid-template-columns:1.3fr 1fr;gap:44px;align-items:center;">
        <div>
          <h2 style="font-family:var(--heading-font);font-size:50px;font-weight:700;line-height:1.12;letter-spacing:-0.02em;">
            期待与您一起，<br />做出有策略、有温度的<br />品牌好内容。
          </h2>
          <p style="font-size:14.5px;color:var(--ink-secondary);margin-top:14px;max-width:560px;">
            本作品集同步配有<strong>在线互动网页版</strong>，可直接播放 4 支 AI 影视配乐完整成片并体验 BYD 省油减碳计算器 Demo。
          </p>
          <div style="margin-top:20px;display:inline-flex;align-items:center;gap:16px;padding:13px 18px;background:var(--surface);border:1px solid var(--border);border-left:4px solid var(--accent);border-radius:var(--radius-md);">
            <img src="${profile.qrImage}" alt="Interactive Portfolio QR Code" style="width:84px;height:84px;display:block;background:#FFFFFF;padding:4px;border:1px solid var(--border);border-radius:4px;" />
            <div>
              <div class="kicker" style="margin-bottom:4px;">ONLINE INTERACTIVE PORTFOLIO · 扫码直达</div>
              <a href="${profile.websiteUrl}" target="_blank" class="mono" style="font-size:15px;font-weight:700;color:var(--ink);text-decoration:underline;text-underline-offset:3px;">
                ${profile.websiteUrl}
              </a>
              <div style="font-size:12px;color:var(--ink-muted);margin-top:4px;">
                支持手机/电脑免下载直接观看 4 支 AI 配乐视频 &amp; 切换双风格
              </div>
            </div>
          </div>
        </div>

        <div class="cover-panel">
          <div class="kicker" style="margin-bottom:10px;">CONTACT &amp; AVAILABILITY</div>
          <div class="cover-meta-line"><span class="mono" style="color:var(--ink-muted);font-size:11px;">CANDIDATE</span><strong>${profile.nameCn} · ${profile.nameEn}</strong></div>
          <div class="cover-meta-line"><span class="mono" style="color:var(--ink-muted);font-size:11px;">TARGET</span><span>品牌传播 · 整合营销 · 4A / 市场部实习</span></div>
          <div class="cover-meta-line"><span class="mono" style="color:var(--ink-muted);font-size:11px;">SCHEDULE</span><strong>${profile.availability}</strong></div>
          <div class="cover-meta-line"><span class="mono" style="color:var(--ink-muted);font-size:11px;">PHONE</span><strong class="mono">${profile.phone}</strong></div>
          <div class="cover-meta-line"><span class="mono" style="color:var(--ink-muted);font-size:11px;">EMAIL</span><strong class="mono">${profile.email}</strong></div>
          <div class="cover-meta-line"><span class="mono" style="color:var(--ink-muted);font-size:11px;">MASTER PLAN</span><span>${profile.gradPlan}</span></div>
        </div>
      </div>

      ${slideFooter(13, 'CONTACT & AVAILABILITY')}
    </section>
  `;
}

document.getElementById('deckRoot').innerHTML = buildDeckSlides();
