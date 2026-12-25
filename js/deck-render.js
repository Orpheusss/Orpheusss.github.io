import { PORTFOLIO_DATA as D } from '../data/portfolio-data.js';

const URL_PARAMS = new URLSearchParams(window.location.search);
const IS_PDF_EXPORT = URL_PARAMS.get('pdf') === '1';

document.documentElement.setAttribute('data-theme', 'editorial');
if (IS_PDF_EXPORT) {
  document.documentElement.setAttribute('data-pdf', '1');
}
document.title = IS_PDF_EXPORT ? '徐闻君_作品集_4A编辑杂志版' : '徐闻君 Wenjun Xu · 4A 编辑杂志作品集';

const DISPLAY_PHONE = IS_PDF_EXPORT ? D.profile.phone : '138-****-8585';
const DISPLAY_PHONE_NOTE = IS_PDF_EXPORT ? D.profile.phone : '138-****-8585（完整号码见 PDF 版）';

const SVG_FONT_SANS = "'Plus Jakarta Sans', 'Noto Sans SC', -apple-system, sans-serif";
const SVG_FONT_MONO = "'JetBrains Mono', 'Noto Sans SC', ui-monospace, monospace";
const SVG_FONT_KPI = "'Syne', 'Plus Jakarta Sans', 'Noto Sans SC', sans-serif";

function slideFooter(pageNum, sectionLabel) {
  return `
    <footer class="s-footer">
      <span>WENJUN XU · 徐闻君 — BRAND STRATEGY, IMC &amp; AGENTIC AI PORTFOLIO</span>
      <span>${sectionLabel}</span>
      <span class="tnum">${String(pageNum).padStart(2, '0')} / 16</span>
    </footer>
  `;
}

/* ============================================================================
   PUBLICATION-GRADE ORTHOGONAL SVG DIAGRAMS (4px grid, r=8 bends, masked labels)
   ============================================================================ */

// P04: BYD Australia SOEP Full-Funnel Conversion Architecture
function renderSoepFlowSvg() {
  return `
    <div class="svg-stage">
      <svg viewBox="0 0 1320 164" role="img" aria-labelledby="byd-soep-title byd-soep-desc" xmlns="http://www.w3.org/2000/svg">
        <title id="byd-soep-title">BYD Australia SOEP Full-Funnel Integration Flow</title>
        <desc id="byd-soep-desc">Shared UGC trust and Earned third-party proof feed into Owned Westfield and 3-year calculator hub, reinforced by Paid OOH and retargeting to achieve 18% EV market share.</desc>
        <defs>
          <marker id="soep-arr" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#656159"/>
          </marker>
          <marker id="soep-arr-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#E5482E"/>
          </marker>
          <marker id="soep-arr-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#0071E3"/>
          </marker>
        </defs>

        <!-- Clean paper ground -->
        <rect width="1320" height="164" fill="#F5F5F7"/>

        <!-- CONNECTORS (drawn before nodes, strictly orthogonal with r=8 bends) -->
        <!-- Shared -> Owned Hub top port (y=40 -> y=56) -->
        <path d="M 244 36 L 300 36 Q 308 36 308 44 Q 308 52 316 52 L 368 52" fill="none" stroke="#656159" stroke-width="1.2" marker-end="url(#soep-arr)"/>
        <!-- Earned -> Owned Hub bottom port (y=112 -> y=96) -->
        <path d="M 244 108 L 300 108 Q 308 108 308 100 Q 308 92 316 92 L 368 92" fill="none" stroke="#656159" stroke-width="1.2" marker-end="url(#soep-arr)"/>
        <!-- Owned Hub -> Paid Retargeting (first-party signal) -->
        <line x1="660" y1="72" x2="764" y2="72" stroke="#0071E3" stroke-width="1.2" stroke-dasharray="5,4" marker-end="url(#soep-arr-link)"/>
        <!-- Paid -> Commercial Outcome -->
        <line x1="1012" y1="72" x2="1104" y2="72" stroke="#E5482E" stroke-width="1.4" marker-end="url(#soep-arr-accent)"/>
        <!-- Owned direct Test-Drive path underneath -->
        <path d="M 516 120 L 516 144 Q 516 152 524 152 L 1204 152 Q 1212 152 1212 144 L 1212 124" fill="none" stroke="#E5482E" stroke-width="1.3" marker-end="url(#soep-arr-accent)"/>

        <!-- ARROW LABELS (opaque paper masks with >=8px clearance from stroke) -->
        <rect x="252" y="14" width="60" height="12" rx="2" fill="#F5F5F7"/>
        <text x="282" y="23" text-anchor="middle" fill="#656159" font-family="${SVG_FONT_MONO}" font-size="8.5" letter-spacing="0.06em">PEER PROOF</text>

        <rect x="252" y="116" width="60" height="12" rx="2" fill="#F5F5F7"/>
        <text x="282" y="125" text-anchor="middle" fill="#656159" font-family="${SVG_FONT_MONO}" font-size="8.5" letter-spacing="0.06em">3P REVIEW</text>

        <rect x="676" y="50" width="76" height="12" rx="2" fill="#F5F5F7"/>
        <text x="714" y="59" text-anchor="middle" fill="#0071E3" font-family="${SVG_FONT_MONO}" font-size="8.5" letter-spacing="0.06em">1P AUDIENCE</text>

        <rect x="1024" y="50" width="68" height="12" rx="2" fill="#F5F5F7"/>
        <text x="1058" y="59" text-anchor="middle" fill="#E5482E" font-family="${SVG_FONT_MONO}" font-size="8.5" letter-spacing="0.06em">RETARGET</text>

        <rect x="780" y="130" width="196" height="12" rx="2" fill="#F5F5F7"/>
        <text x="878" y="139" text-anchor="middle" fill="#E5482E" font-family="${SVG_FONT_MONO}" font-size="8.5" letter-spacing="0.06em">DIRECT TEST-DRIVE BOOKING</text>

        <!-- NODES -->
        <!-- Node 1: Shared -->
        <rect x="8" y="8" width="236" height="56" rx="6" fill="#F5F5F7"/>
        <rect x="8" y="8" width="236" height="56" rx="6" fill="#FFFFFF" stroke="#1D1D1F" stroke-width="1"/>
        <rect x="16" y="14" width="44" height="12" rx="2" fill="none" stroke="rgba(21,21,19,0.32)" stroke-width="0.8"/>
        <text x="38" y="23" text-anchor="middle" fill="#656159" font-family="${SVG_FONT_MONO}" font-size="7.5" letter-spacing="0.08em">SHARED</text>
        <text x="126" y="38" text-anchor="middle" fill="#1D1D1F" font-family="${SVG_FONT_SANS}" font-size="12.5" font-weight="600">#TheSmartSwitch 车主共创</text>
        <text x="126" y="54" text-anchor="middle" fill="#656159" font-family="${SVG_FONT_MONO}" font-size="9">TikTok · IG Reels · Peer UGC</text>

        <!-- Node 2: Earned -->
        <rect x="8" y="80" width="236" height="56" rx="6" fill="#F5F5F7"/>
        <rect x="8" y="80" width="236" height="56" rx="6" fill="#FFFFFF" stroke="#1D1D1F" stroke-width="1"/>
        <rect x="16" y="86" width="44" height="12" rx="2" fill="none" stroke="rgba(21,21,19,0.32)" stroke-width="0.8"/>
        <text x="38" y="95" text-anchor="middle" fill="#656159" font-family="${SVG_FONT_MONO}" font-size="7.5" letter-spacing="0.08em">EARNED</text>
        <text x="126" y="110" text-anchor="middle" fill="#1D1D1F" font-family="${SVG_FONT_SANS}" font-size="12.5" font-weight="600">“Tech Without the Tax” 长测</text>
        <text x="126" y="126" text-anchor="middle" fill="#656159" font-family="${SVG_FONT_MONO}" font-size="9">Finance &amp; Eco KOLs · YouTube</text>

        <!-- Node 3: Owned Hub (FOCAL ACCENT) -->
        <rect x="372" y="24" width="288" height="96" rx="6" fill="#F5F5F7"/>
        <rect x="372" y="24" width="288" height="96" rx="6" fill="rgba(191,66,35,0.08)" stroke="#E5482E" stroke-width="1.3"/>
        <rect x="382" y="32" width="72" height="14" rx="2" fill="none" stroke="rgba(191,66,35,0.45)" stroke-width="0.8"/>
        <text x="418" y="42" text-anchor="middle" fill="#E5482E" font-family="${SVG_FONT_MONO}" font-size="7.5" font-weight="700" letter-spacing="0.08em">OWNED HUB</text>
        <text x="516" y="68" text-anchor="middle" fill="#1D1D1F" font-family="${SVG_FONT_SANS}" font-size="14" font-weight="700">Westfield 零压体验 + 省油计算器</text>
        <text x="516" y="88" text-anchor="middle" fill="#3F3D38" font-family="${SVG_FONT_SANS}" font-size="12">体验信任转译 · 高意向第一方留资中心</text>
        <text x="516" y="106" text-anchor="middle" fill="#E5482E" font-family="${SVG_FONT_MONO}" font-size="9">BYD.COM.AU/SMARTSWITCH · 1P CRM</text>

        <!-- Node 4: Paid -->
        <rect x="768" y="24" width="244" height="96" rx="6" fill="#F5F5F7"/>
        <rect x="768" y="24" width="244" height="96" rx="6" fill="#FFFFFF" stroke="#0071E3" stroke-width="1.1"/>
        <rect x="778" y="32" width="40" height="14" rx="2" fill="none" stroke="rgba(30,58,95,0.42)" stroke-width="0.8"/>
        <text x="798" y="42" text-anchor="middle" fill="#0071E3" font-family="${SVG_FONT_MONO}" font-size="7.5" font-weight="700" letter-spacing="0.08em">PAID</text>
        <text x="890" y="68" text-anchor="middle" fill="#1D1D1F" font-family="${SVG_FONT_SANS}" font-size="13.5" font-weight="700">Pump Shock 大屏 + 重定向</text>
        <text x="890" y="88" text-anchor="middle" fill="#3F3D38" font-family="${SVG_FONT_SANS}" font-size="12">加油站实时价差触发 + 漏斗收口</text>
        <text x="890" y="106" text-anchor="middle" fill="#0071E3" font-family="${SVG_FONT_MONO}" font-size="9">Suburban DOOH · Programmatic</text>

        <!-- Node 5: Outcome -->
        <rect x="1108" y="24" width="204" height="96" rx="6" fill="#F5F5F7"/>
        <rect x="1108" y="24" width="204" height="96" rx="6" fill="#1D1D1F" stroke="#1D1D1F" stroke-width="1"/>
        <text x="1210" y="46" text-anchor="middle" fill="#EAB364" font-family="${SVG_FONT_MONO}" font-size="8.5" font-weight="700" letter-spacing="0.1em">12-MO TARGET</text>
        <text x="1210" y="76" text-anchor="middle" fill="#F5F5F7" font-family="${SVG_FONT_KPI}" font-size="30" font-weight="700">14% → 18%</text>
        <text x="1210" y="98" text-anchor="middle" fill="#D5CFC2" font-family="${SVG_FONT_SANS}" font-size="12">澳洲 EV 市占 · 50% 知名度</text>
      </svg>
    </div>
  `;
}

// P06: Dark Cinema 3-Stage AI Scoring Production Pipeline SVG
function renderCinemaPipelineSvg() {
  return `
    <div class="svg-stage">
      <svg viewBox="0 0 1320 192" role="img" aria-labelledby="cinema-pipe-title cinema-pipe-desc" xmlns="http://www.w3.org/2000/svg">
        <title id="cinema-pipe-title">Human-AI-DAW 3-Stage Film Scoring Architecture</title>
        <desc id="cinema-pipe-desc">Three-stage production pipeline moving from 0.1-second human spotting notes to AI multi-track MIDI generation and REAPER DAW rendering with an iterative dialogue-space feedback loop.</desc>
        <defs>
          <marker id="cin-arr" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#939EAE"/>
          </marker>
          <marker id="cin-arr-gold" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#EAB364"/>
          </marker>
        </defs>

        <rect width="1320" height="192" fill="#050507"/>

        <!-- CONNECTORS (drawn before nodes) -->
        <line x1="384" y1="68" x2="472" y2="68" stroke="#EAB364" stroke-width="1.4" marker-end="url(#cin-arr-gold)"/>
        <line x1="844" y1="68" x2="932" y2="68" stroke="#EAB364" stroke-width="1.4" marker-end="url(#cin-arr-gold)"/>
        <!-- Iterative Dialogue Space & Pacing Loop -->
        <path d="M 1124 128 L 1124 164 Q 1124 172 1116 172 L 204 172 Q 196 172 196 164 L 196 132" fill="none" stroke="#939EAE" stroke-width="1.1" stroke-dasharray="5,4" marker-end="url(#cin-arr)"/>

        <!-- MASKED ARROW LABELS (8px+ clearance from strokes) -->
        <rect x="394" y="46" width="68" height="13" rx="2" fill="#050507"/>
        <text x="428" y="55" text-anchor="middle" fill="#EAB364" font-family="${SVG_FONT_MONO}" font-size="8.5" letter-spacing="0.06em">0.1s CUES</text>

        <rect x="854" y="46" width="68" height="13" rx="2" fill="#050507"/>
        <text x="888" y="55" text-anchor="middle" fill="#EAB364" font-family="${SVG_FONT_MONO}" font-size="8.5" letter-spacing="0.06em">27 STEMS</text>

        <rect x="512" y="148" width="296" height="14" rx="2" fill="#050507"/>
        <text x="660" y="158" text-anchor="middle" fill="#ABB5C5" font-family="${SVG_FONT_MONO}" font-size="8.5" letter-spacing="0.08em">ITERATIVE PASS · DIALOGUE SPACE &amp; SILENCE CHECK</text>

        <!-- STAGE 01: HUMAN -->
        <rect x="12" y="12" width="372" height="116" rx="6" fill="#050507"/>
        <rect x="12" y="12" width="372" height="116" rx="6" fill="#0E1015" stroke="rgba(245,242,235,0.28)" stroke-width="1"/>
        <rect x="24" y="22" width="112" height="15" rx="2" fill="none" stroke="rgba(245,242,235,0.28)" stroke-width="0.8"/>
        <text x="80" y="33" text-anchor="middle" fill="#D0D7E3" font-family="${SVG_FONT_MONO}" font-size="8" letter-spacing="0.08em">STAGE 01 · HUMAN</text>
        <text x="198" y="64" text-anchor="middle" fill="#F5F2EB" font-family="${SVG_FONT_SANS}" font-size="15.5" font-weight="700">叙事拆解与 0.1s 级 Spotting Notes</text>
        <text x="198" y="86" text-anchor="middle" fill="#D0D7E3" font-family="${SVG_FONT_SANS}" font-size="12">定义进出点、对白避让区与刻意静音留白</text>
        <text x="198" y="110" text-anchor="middle" fill="#DFB26A" font-family="${SVG_FONT_MONO}" font-size="9.5">OUT: Spotting_Notes.pdf · Cue Map</text>

        <!-- STAGE 02: AI ENGINE (FOCAL ACCENT) -->
        <rect x="476" y="12" width="368" height="116" rx="6" fill="#050507"/>
        <rect x="476" y="12" width="368" height="116" rx="6" fill="rgba(234,179,100,0.10)" stroke="#EAB364" stroke-width="1.3"/>
        <rect x="488" y="22" width="116" height="15" rx="2" fill="none" stroke="rgba(234,179,100,0.55)" stroke-width="0.8"/>
        <text x="546" y="33" text-anchor="middle" fill="#EAB364" font-family="${SVG_FONT_MONO}" font-size="8" font-weight="700" letter-spacing="0.08em">STAGE 02 · AI MIDI</text>
        <text x="660" y="64" text-anchor="middle" fill="#F5F2EB" font-family="${SVG_FONT_SANS}" font-size="15.5" font-weight="700">AI 辅助多轨 MIDI 与编曲脚本</text>
        <text x="660" y="86" text-anchor="middle" fill="#D0D7E3" font-family="${SVG_FONT_SANS}" font-size="12">将叙事节拍转译为分乐器独立 MIDI，加速多版试错</text>
        <text x="660" y="110" text-anchor="middle" fill="#EAB364" font-family="${SVG_FONT_MONO}" font-size="9.5">OUT: 27 Independent Instrument Stems</text>

        <!-- STAGE 03: REAPER DAW -->
        <rect x="936" y="12" width="372" height="116" rx="6" fill="#050507"/>
        <rect x="936" y="12" width="372" height="116" rx="6" fill="#0E1015" stroke="rgba(245,242,235,0.28)" stroke-width="1"/>
        <rect x="948" y="22" width="128" height="15" rx="2" fill="none" stroke="rgba(245,242,235,0.28)" stroke-width="0.8"/>
        <text x="1012" y="33" text-anchor="middle" fill="#D0D7E3" font-family="${SVG_FONT_MONO}" font-size="8" letter-spacing="0.08em">STAGE 03 · REAPER</text>
        <text x="1122" y="64" text-anchor="middle" fill="#F5F2EB" font-family="${SVG_FONT_SANS}" font-size="15.5" font-weight="700">DAW 挂音源渲染与帧级混音同步</text>
        <text x="1122" y="86" text-anchor="middle" fill="#D0D7E3" font-family="${SVG_FONT_SANS}" font-size="12">精调动态包络、混响与声场平衡，输出商业级成片</text>
        <text x="1122" y="110" text-anchor="middle" fill="#DFB26A" font-family="${SVG_FONT_MONO}" font-size="9.5">OUT: 4× REAPER Projects + Frame-Synced MP4</text>
      </svg>
    </div>
  `;
}

// P08: Precision Vector DAW Multi-Track Arrangement Viewport SVG
const DARK_KNIGHT_TRACKS = [
  { name: '01 Low Pulse & Roots', segs: [[1, 47], [56, 98]] },
  { name: '02 Short String Engine', segs: [[18, 47], [60, 96]] },
  { name: '03 Cello Five-Note Cell', segs: [[32, 47], [65, 97]] },
  { name: '04 Restrained Horn', segs: [[34, 46], [72, 95]] },
  { name: '05 Harmonic Shadow', segs: [[10, 47], [55, 98]] },
  { name: '06 Joker Glass Fragments', segs: [[55, 86]], accent: true },
  { name: '07 Sparse Low Percussion', segs: [[30, 47], [70, 96]] },
  { name: '08 Transition Air', segs: [[43, 56]] },
];

const WALLE_TRACKS = [
  { name: '01 Pizzicato Clockwork', segs: [[3, 45], [52, 85]] },
  { name: '02 Comic Bass Steps', segs: [[3, 42], [58, 92]] },
  { name: '03 Marimba Question', segs: [[20, 48], [62, 78]], accent: true },
  { name: '04 Flute Character Motif', segs: [[20, 50], [76, 95]], accent: true },
  { name: '05 Clarinet Replies', segs: [[48, 72], [80, 94]] },
  { name: '06 Mechanical Glints', segs: [[14, 34], [75, 88]] },
  { name: '07 Light Woodblock Ticks', segs: [[5, 38], [55, 80]] },
  { name: '08 Warm Strings Return', segs: [[84, 98]] },
];

function renderDawSvg(idSlug, title, subtitle, ticks, tracks, gapSpec = null) {
  const laneX = 216;
  const laneW = 1072;
  const rowStart = 32;
  const rowH = 19;
  const totalH = rowStart + tracks.length * rowH + 8;

  const gridLines = ticks
    .map(({ pct, label }) => {
      const x = Math.round(laneX + (pct / 100) * laneW);
      return `
        <line x1="${x}" y1="24" x2="${x}" y2="${totalH - 4}" stroke="rgba(245,242,235,0.08)" stroke-width="1"/>
        <text x="${x}" y="16" text-anchor="${pct === 0 ? 'start' : pct === 100 ? 'end' : 'middle'}" fill="#939EAE" font-family="${SVG_FONT_MONO}" font-size="9">${label}</text>
      `;
    })
    .join('');

  const trackRows = tracks
    .map((tr, idx) => {
      const y = rowStart + idx * rowH;
      const fillBase = tr.accent ? 'rgba(234,179,100,0.92)' : 'rgba(200,208,220,0.34)';
      const strokeBase = tr.accent ? '#FDE68A' : 'rgba(234,179,100,0.48)';
      const clips = tr.segs
        .map(([a, b]) => {
          const cx = laneX + (a / 100) * laneW;
          const cw = Math.max(8, ((b - a) / 100) * laneW);
          return `
            <rect x="${cx.toFixed(1)}" y="${y + 2}" width="${cw.toFixed(1)}" height="13" rx="2" fill="${fillBase}" stroke="${strokeBase}" stroke-width="0.7"/>
            <line x1="${(cx + 4).toFixed(1)}" y1="${y + 8.5}" x2="${(cx + cw - 4).toFixed(1)}" y2="${y + 8.5}" stroke="${tr.accent ? '#0E1015' : 'rgba(245,242,235,0.36)'}" stroke-width="1.2" stroke-dasharray="6,3,12,4"/>
          `;
        })
        .join('');
      return `
        <rect x="${laneX}" y="${y}" width="${laneW}" height="17" rx="2" fill="${idx % 2 === 0 ? '#181F2B' : '#141A25'}"/>
        <text x="4" y="${y + 12}" fill="${tr.accent ? '#EAB364' : '#C8D0DC'}" font-family="${SVG_FONT_MONO}" font-size="10">${tr.name}</text>
        ${clips}
      `;
    })
    .join('');

  const gapMarkup = gapSpec
    ? (() => {
        const gx = laneX + (gapSpec.startPct / 100) * laneW;
        const gw = ((gapSpec.endPct - gapSpec.startPct) / 100) * laneW;
        const midX = gx + gw / 2;
        return `
          <rect x="${gx.toFixed(1)}" y="24" width="${gw.toFixed(1)}" height="${totalH - 28}" fill="url(#${idSlug}-hatch)" stroke="#F87171" stroke-width="1.2" stroke-dasharray="4,3"/>
          <rect x="${(midX - 102).toFixed(1)}" y="4" width="204" height="16" rx="2" fill="#2A1418" stroke="#F87171" stroke-width="0.9"/>
          <text x="${midX.toFixed(1)}" y="15" text-anchor="middle" fill="#FCA5A5" font-family="${SVG_FONT_MONO}" font-size="8.5" font-weight="700">${gapSpec.label}</text>
        `;
      })()
    : '';

  return `
    <div class="daw-svg-panel">
      <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:6px;">
        <div>
          <span class="mono" style="font-size:11.5px;color:var(--cinema-accent);font-weight:700;">${title}</span>
          <span style="font-size:12px;color:var(--cinema-ink-sec);margin-left:12px;">${subtitle}</span>
        </div>
        <span class="mono" style="font-size:9.5px;color:var(--cinema-ink-muted);">REAPER · 8 INDEPENDENT MIDI/FLAC STEMS</span>
      </div>
      <div class="svg-stage">
        <svg viewBox="0 0 1296 ${totalH}" role="img" aria-labelledby="${idSlug}-title ${idSlug}-desc" xmlns="http://www.w3.org/2000/svg">
          <title id="${idSlug}-title">${title} Multi-Track DAW Arrangement</title>
          <desc id="${idSlug}-desc">${subtitle}</desc>
          <defs>
            <pattern id="${idSlug}-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="8" height="8" fill="rgba(248,113,113,0.12)"/>
              <line x1="0" y1="0" x2="0" y2="8" stroke="rgba(248,113,113,0.42)" stroke-width="2"/>
            </pattern>
          </defs>
          <rect width="1296" height="${totalH}" fill="#0E1015"/>
          <text x="4" y="16" fill="#939EAE" font-family="${SVG_FONT_MONO}" font-size="8.5" letter-spacing="0.08em">TRACK / INSTRUMENT</text>
          ${gridLines}
          ${trackRows}
          ${gapMarkup}
        </svg>
      </div>
    </div>
  `;
}

// P10: NAB Serialized Sequencing & Search-Trigger Upgrade Flow SVG
function renderNabUpgradeSvg() {
  return `
    <div class="svg-stage">
      <svg viewBox="0 0 1320 160" role="img" aria-labelledby="nab-flow-title nab-flow-desc" xmlns="http://www.w3.org/2000/svg">
        <title id="nab-flow-title">NAB Media Sequencing and Intent-Triggered Upgrade Flow</title>
        <desc id="nab-flow-desc">Connects NAB top-funnel TV and OOH awareness to Meta serialized Reels, then introduces a real-time search intent trigger to deliver first-time homebuyer episodes for bottom-up lead conversion.</desc>
        <defs>
          <marker id="nab-arr" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#656159"/>
          </marker>
          <marker id="nab-arr-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#E5482E"/>
          </marker>
        </defs>

        <rect width="1320" height="160" fill="#F5F5F7"/>

        <!-- CONNECTORS -->
        <line x1="280" y1="60" x2="364" y2="60" stroke="#656159" stroke-width="1.2" marker-end="url(#nab-arr)"/>
        <line x1="652" y1="60" x2="736" y2="60" stroke="#E5482E" stroke-width="1.4" stroke-dasharray="5,4" marker-end="url(#nab-arr-accent)"/>
        <line x1="1016" y1="60" x2="1096" y2="60" stroke="#E5482E" stroke-width="1.4" marker-end="url(#nab-arr-accent)"/>
        <!-- Current passive gap path underneath -->
        <path d="M 510 108 L 510 136 Q 510 144 518 144 L 1196 144 Q 1204 144 1204 136 L 1204 112" fill="none" stroke="#656159" stroke-width="1" stroke-dasharray="4,3" marker-end="url(#nab-arr)"/>

        <!-- MASKED LABELS (8px+ clearance) -->
        <rect x="288" y="38" width="68" height="12" rx="2" fill="#F5F5F7"/>
        <text x="322" y="47" text-anchor="middle" fill="#656159" font-family="${SVG_FONT_MONO}" font-size="8.5" letter-spacing="0.06em">REACH</text>

        <rect x="660" y="38" width="68" height="12" rx="2" fill="#F5F5F7"/>
        <text x="694" y="47" text-anchor="middle" fill="#E5482E" font-family="${SVG_FONT_MONO}" font-size="8.5" font-weight="700" letter-spacing="0.06em">UPGRADE</text>

        <rect x="1024" y="38" width="64" height="12" rx="2" fill="#F5F5F7"/>
        <text x="1056" y="47" text-anchor="middle" fill="#E5482E" font-family="${SVG_FONT_MONO}" font-size="8.5" letter-spacing="0.06em">EP03 HIT</text>

        <rect x="748" y="122" width="240" height="12" rx="2" fill="#F5F5F7"/>
        <text x="868" y="131" text-anchor="middle" fill="#656159" font-family="${SVG_FONT_MONO}" font-size="8.5" letter-spacing="0.06em">CURRENT STATUS · PASSIVE RECALL ONLY</text>

        <!-- NODES -->
        <rect x="12" y="12" width="268" height="96" rx="6" fill="#F5F5F7"/>
        <rect x="12" y="12" width="268" height="96" rx="6" fill="#FFFFFF" stroke="#1D1D1F" stroke-width="1"/>
        <rect x="22" y="20" width="76" height="14" rx="2" fill="none" stroke="rgba(21,21,19,0.32)" stroke-width="0.8"/>
        <text x="60" y="30" text-anchor="middle" fill="#656159" font-family="${SVG_FONT_MONO}" font-size="7.5" letter-spacing="0.08em">TOP FUNNEL</text>
        <text x="146" y="60" text-anchor="middle" fill="#1D1D1F" font-family="${SVG_FONT_SANS}" font-size="13.5" font-weight="700">TV · BVOD · 影院 + 地标户外</text>
        <text x="146" y="80" text-anchor="middle" fill="#3F3D38" font-family="${SVG_FONT_SANS}" font-size="12">Bolte Bridge / Glebe Silos</text>
        <text x="146" y="96" text-anchor="middle" fill="#656159" font-family="${SVG_FONT_MONO}" font-size="8.5">Mental Availability Scale</text>

        <rect x="368" y="12" width="284" height="96" rx="6" fill="#F5F5F7"/>
        <rect x="368" y="12" width="284" height="96" rx="6" fill="#FFFFFF" stroke="#1D1D1F" stroke-width="1"/>
        <rect x="378" y="20" width="94" height="14" rx="2" fill="none" stroke="rgba(21,21,19,0.32)" stroke-width="0.8"/>
        <text x="425" y="30" text-anchor="middle" fill="#656159" font-family="${SVG_FONT_MONO}" font-size="7.5" letter-spacing="0.08em">EXISTING SOEP</text>
        <text x="510" y="60" text-anchor="middle" fill="#1D1D1F" font-family="${SVG_FONT_SANS}" font-size="13.5" font-weight="700">Meta &amp; Reels 序列化拆条</text>
        <text x="510" y="80" text-anchor="middle" fill="#3F3D38" font-family="${SVG_FONT_SANS}" font-size="12">EP01 Proud Parent → EP02 Savings</text>
        <text x="510" y="96" text-anchor="middle" fill="#656159" font-family="${SVG_FONT_MONO}" font-size="8.5">Serialized Sequencing (Batra &amp; Keller)</text>

        <!-- FOCAL PROPOSAL NODE -->
        <rect x="740" y="12" width="276" height="96" rx="6" fill="#F5F5F7"/>
        <rect x="740" y="12" width="276" height="96" rx="6" fill="rgba(191,66,35,0.08)" stroke="#E5482E" stroke-width="1.3"/>
        <rect x="750" y="20" width="118" height="14" rx="2" fill="none" stroke="rgba(191,66,35,0.5)" stroke-width="0.8"/>
        <text x="809" y="30" text-anchor="middle" fill="#E5482E" font-family="${SVG_FONT_MONO}" font-size="7.5" font-weight="700" letter-spacing="0.08em">PROPOSED TRIGGER</text>
        <text x="878" y="60" text-anchor="middle" fill="#1D1D1F" font-family="${SVG_FONT_SANS}" font-size="13.5" font-weight="700">实时搜索意图触发式叙事</text>
        <text x="878" y="80" text-anchor="middle" fill="#3F3D38" font-family="${SVG_FONT_SANS}" font-size="12">捕捉购房/房贷检索 → 推送定制微剧</text>
        <text x="878" y="96" text-anchor="middle" fill="#E5482E" font-family="${SVG_FONT_MONO}" font-size="8.5">Search Signal × Dynamic Creative</text>

        <rect x="1100" y="12" width="208" height="96" rx="6" fill="#F5F5F7"/>
        <rect x="1100" y="12" width="208" height="96" rx="6" fill="#1D1D1F" stroke="#1D1D1F" stroke-width="1"/>
        <text x="1204" y="36" text-anchor="middle" fill="#EAB364" font-family="${SVG_FONT_MONO}" font-size="8" font-weight="700" letter-spacing="0.1em">CONVERSION</text>
        <text x="1204" y="66" text-anchor="middle" fill="#F5F5F7" font-family="${SVG_FONT_SANS}" font-size="15.5" font-weight="700">高意向金融留资</text>
        <text x="1204" y="88" text-anchor="middle" fill="#D5CFC2" font-family="${SVG_FONT_SANS}" font-size="12">App 自助 + 人工顾问承接</text>
      </svg>
    </div>
  `;
}

// P11: Crisis PR 3-Stage Dynamics & Platform Affordance Split SVG
function renderCrisisDynamicsSvg() {
  return `
    <div class="svg-stage">
      <svg viewBox="0 0 960 176" role="img" aria-labelledby="crisis-flow-title crisis-flow-desc" xmlns="http://www.w3.org/2000/svg">
        <title id="crisis-flow-title">Brand Identity, Platform Logic Friction, and SCCT Dual-Platform Repair</title>
        <desc id="crisis-flow-desc">Shows corporate reputation moving from proactive identity building to algorithmic bashtag friction and SCCT repair branching into X factual statements and Instagram Reels empathetic video.</desc>
        <defs>
          <marker id="cr-arr" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#656159"/>
          </marker>
          <marker id="cr-arr-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#E5482E"/>
          </marker>
        </defs>

        <rect width="960" height="176" fill="#F5F5F7"/>

        <!-- CONNECTORS (drawn before nodes, orthogonal r=8 bends, fanned ports on Stage 03) -->
        <line x1="216" y1="88" x2="272" y2="88" stroke="#656159" stroke-width="1.2" marker-end="url(#cr-arr)"/>
        <line x1="484" y1="88" x2="540" y2="88" stroke="#E5482E" stroke-width="1.3" marker-end="url(#cr-arr-accent)"/>
        <!-- Fanned outputs from Stage 03 right edge (x=712, ports y=72 and y=104) -->
        <path d="M 712 72 L 732 72 Q 740 72 740 64 L 740 52 Q 740 44 748 44 L 776 44" fill="none" stroke="#0071E3" stroke-width="1.2" marker-end="url(#cr-arr)"/>
        <path d="M 712 104 L 732 104 Q 740 104 740 112 L 740 124 Q 740 132 748 132 L 776 132" fill="none" stroke="#E5482E" stroke-width="1.3" marker-end="url(#cr-arr-accent)"/>

        <!-- MASKED LABELS (8px clearance) -->
        <rect x="220" y="66" width="48" height="12" rx="2" fill="#F5F5F7"/>
        <text x="244" y="75" text-anchor="middle" fill="#656159" font-family="${SVG_FONT_MONO}" font-size="8">FRICTION</text>

        <rect x="490" y="66" width="44" height="12" rx="2" fill="#F5F5F7"/>
        <text x="512" y="75" text-anchor="middle" fill="#E5482E" font-family="${SVG_FONT_MONO}" font-size="8" font-weight="700">CRISIS</text>

        <rect x="744" y="24" width="32" height="12" rx="2" fill="#F5F5F7"/>
        <text x="760" y="33" text-anchor="middle" fill="#0071E3" font-family="${SVG_FONT_MONO}" font-size="8" font-weight="700">2-4H</text>

        <rect x="744" y="140" width="32" height="12" rx="2" fill="#F5F5F7"/>
        <text x="760" y="149" text-anchor="middle" fill="#E5482E" font-family="${SVG_FONT_MONO}" font-size="8" font-weight="700">24H</text>

        <!-- STAGE 01 -->
        <rect x="8" y="36" width="208" height="104" rx="6" fill="#F5F5F7"/>
        <rect x="8" y="36" width="208" height="104" rx="6" fill="#FFFFFF" stroke="#1D1D1F" stroke-width="1"/>
        <text x="20" y="54" fill="#656159" font-family="${SVG_FONT_MONO}" font-size="8" font-weight="700">01 · PROACTIVE</text>
        <text x="20" y="76" fill="#1D1D1F" font-family="${SVG_FONT_SANS}" font-size="13.5" font-weight="700">Patagonia 主动蓄水</text>
        <text x="20" y="98" fill="#3F3D38" font-family="${SVG_FONT_SANS}" font-size="12">反消费叙事预存商誉</text>
        <text x="20" y="124" fill="#656159" font-family="${SVG_FONT_MONO}" font-size="8.5">Amini &amp; Bienstock (2018)</text>

        <!-- STAGE 02 -->
        <rect x="276" y="36" width="208" height="104" rx="6" fill="#F5F5F7"/>
        <rect x="276" y="36" width="208" height="104" rx="6" fill="#FFFFFF" stroke="#1D1D1F" stroke-width="1"/>
        <text x="288" y="54" fill="#656159" font-family="${SVG_FONT_MONO}" font-size="8" font-weight="700">02 · PLATFORM LOGIC</text>
        <text x="288" y="76" fill="#1D1D1F" font-family="${SVG_FONT_SANS}" font-size="13.5" font-weight="700">McDonald’s 话题劫持</text>
        <text x="288" y="98" fill="#3F3D38" font-family="${SVG_FONT_SANS}" font-size="12">#McDStories 变吐槽标签</text>
        <text x="288" y="124" fill="#656159" font-family="${SVG_FONT_MONO}" font-size="8.5">Van Dijck &amp; Poell (2013)</text>

        <!-- STAGE 03 (FOCAL) -->
        <rect x="544" y="36" width="168" height="104" rx="6" fill="#F5F5F7"/>
        <rect x="544" y="36" width="168" height="104" rx="6" fill="rgba(191,66,35,0.08)" stroke="#E5482E" stroke-width="1.3"/>
        <text x="556" y="54" fill="#E5482E" font-family="${SVG_FONT_MONO}" font-size="8" font-weight="700">03 · SCCT REPAIR</text>
        <text x="556" y="76" fill="#1D1D1F" font-family="${SVG_FONT_SANS}" font-size="13.5" font-weight="700">Pepsi 责任重建</text>
        <text x="556" y="98" fill="#3F3D38" font-family="${SVG_FONT_SANS}" font-size="12">按平台可供性分流</text>
        <text x="556" y="124" fill="#E5482E" font-family="${SVG_FONT_MONO}" font-size="8.5">Coombs (2007/2017)</text>

        <!-- BRANCH A: X -->
        <rect x="780" y="12" width="172" height="64" rx="6" fill="#F5F5F7"/>
        <rect x="780" y="12" width="172" height="64" rx="6" fill="#FFFFFF" stroke="#0071E3" stroke-width="1.1"/>
        <text x="792" y="32" fill="#0071E3" font-family="${SVG_FONT_MONO}" font-size="8.5" font-weight="700">X / TWITTER</text>
        <text x="792" y="52" fill="#1D1D1F" font-family="${SVG_FONT_SANS}" font-size="12.5" font-weight="700">事实定调 + 时间线</text>
        <text x="792" y="68" fill="#656159" font-family="${SVG_FONT_MONO}" font-size="8.5">Thread · Media Citation</text>

        <!-- BRANCH B: IG REELS -->
        <rect x="780" y="100" width="172" height="64" rx="6" fill="#F5F5F7"/>
        <rect x="780" y="100" width="172" height="64" rx="6" fill="rgba(191,66,35,0.08)" stroke="#E5482E" stroke-width="1.2"/>
        <text x="792" y="120" fill="#E5482E" font-family="${SVG_FONT_MONO}" font-size="8.5" font-weight="700">INSTAGRAM REELS</text>
        <text x="792" y="140" fill="#1D1D1F" font-family="${SVG_FONT_SANS}" font-size="12.5" font-weight="700">CEO 真诚口播共情</text>
        <text x="792" y="156" fill="#656159" font-family="${SVG_FONT_MONO}" font-size="8.5">Human Vulnerability</text>
      </svg>
    </div>
  `;
}

function renderOohConcept() {
  return `
    <div class="ooh-mockup">
      <div class="ooh-sky-tag">
        <span>PAID OOH · SUBURBAN PETROL STATION DIGITAL BILLBOARD</span>
        <span class="concept-pill">Creative Concept Mockup</span>
      </div>
      <div class="ooh-board-frame">
        <div class="ooh-board-top">
          <span class="ooh-brand-mark">BYD AUSTRALIA · ATTO 3 / DOLPHIN / SEAL</span>
          <span class="ooh-live-dot">LIVE FEED · MEL / SYD</span>
        </div>
        <div class="ooh-headline">Brilliance, Within Your Reach.</div>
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
      <div class="ooh-poles">
        <div class="ooh-pole"></div>
        <div class="ooh-pole"></div>
      </div>
      <div class="ooh-ground-caption">
        <span>“Pump Shock” 痛点直击：加油现场实时价差对比，触发心理换购</span>
        <span class="mono">BYD.COM.AU/SMARTSWITCH</span>
      </div>
    </div>
  `;
}

/* ============================================================================
   P12: BrandPulse AI 6-Node SCCT Crisis & UGC Routing DAG SVG
   ============================================================================ */
function renderBrandPulseDagSvg() {
  return `
    <div class="svg-stage">
      <svg viewBox="0 0 1320 144" role="img" aria-label="BrandPulse AI 6-Node Dify Workflow DAG" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="bp-arr" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#A1A1A6"/>
          </marker>
          <marker id="bp-arr-hot" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#FF6B52"/>
          </marker>
          <marker id="bp-arr-ok" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#34D399"/>
          </marker>
        </defs>
        <rect width="1320" height="144" fill="#050507"/>

        <!-- Connectors -->
        <line x1="184" y1="72" x2="224" y2="72" stroke="#A1A1A6" stroke-width="1.3" marker-end="url(#bp-arr)"/>
        <line x1="408" y1="72" x2="448" y2="72" stroke="#FF6B52" stroke-width="1.4" marker-end="url(#bp-arr-hot)"/>
        <!-- Top branch: Low/Med UGC -->
        <path d="M 596 52 L 620 52 Q 628 52 628 44 L 628 36 Q 628 28 636 28 L 664 28" fill="none" stroke="#34D399" stroke-width="1.3" marker-end="url(#bp-arr-ok)"/>
        <!-- Bottom branch: High/Critical Crisis RAG -->
        <path d="M 596 92 L 620 92 Q 628 92 628 100 L 628 104 Q 628 112 636 112 L 664 112" fill="none" stroke="#FF6B52" stroke-width="1.5" marker-end="url(#bp-arr-hot)"/>
        <line x1="864" y1="112" x2="904" y2="112" stroke="#FF6B52" stroke-width="1.4" marker-end="url(#bp-arr-hot)"/>
        <line x1="1104" y1="112" x2="1140" y2="112" stroke="#34D399" stroke-width="1.4" marker-end="url(#bp-arr-ok)"/>

        <!-- Nodes -->
        <rect x="8" y="34" width="176" height="76" rx="10" fill="#0E1015" stroke="rgba(255,255,255,0.22)" stroke-width="1"/>
        <text x="20" y="53" fill="#A1A1A6" font-family="${SVG_FONT_MONO}" font-size="8.5">START · SIGNAL</text>
        <text x="20" y="74" fill="#F5F5F7" font-family="${SVG_FONT_SANS}" font-size="13" font-weight="700">社媒评论 / 危机事件</text>
        <text x="20" y="94" fill="#A1A1A6" font-family="${SVG_FONT_MONO}" font-size="9">YT · Reddit · X · IG</text>

        <rect x="228" y="34" width="180" height="76" rx="10" fill="#0E1015" stroke="#60A5FA" stroke-width="1.2"/>
        <text x="240" y="53" fill="#60A5FA" font-family="${SVG_FONT_MONO}" font-size="8.5" font-weight="700">01 · CLASSIFY</text>
        <text x="240" y="74" fill="#F5F5F7" font-family="${SVG_FONT_SANS}" font-size="13" font-weight="700">情感 + 澳洲反讽校准</text>
        <text x="240" y="94" fill="#A1A1A6" font-family="${SVG_FONT_MONO}" font-size="9">Strict JSON · Few-Shot</text>

        <rect x="452" y="34" width="144" height="76" rx="10" fill="rgba(229,72,46,0.12)" stroke="#FF6B52" stroke-width="1.3"/>
        <text x="464" y="53" fill="#FF6B52" font-family="${SVG_FONT_MONO}" font-size="8.5" font-weight="700">02 · ROUTER</text>
        <text x="464" y="74" fill="#F5F5F7" font-family="${SVG_FONT_SANS}" font-size="13" font-weight="700">SCCT 风险路由</text>
        <text x="464" y="94" fill="#FFB3A7" font-family="${SVG_FONT_MONO}" font-size="9">MONITOR vs ESCALATE</text>

        <!-- Branch 3A -->
        <rect x="668" y="6" width="436" height="46" rx="10" fill="rgba(16,185,129,0.08)" stroke="rgba(52,211,153,0.45)" stroke-width="1"/>
        <text x="682" y="25" fill="#34D399" font-family="${SVG_FONT_MONO}" font-size="8.5" font-weight="700">BRANCH 3A · LOW/MED RISK (零告警疲劳)</text>
        <text x="682" y="42" fill="#E5E7EB" font-family="${SVG_FONT_SANS}" font-size="12">正向/中性声量 → 提炼 #TheSmartSwitch UGC 选题与自然互动回复</text>

        <!-- Branch 3B -> 04 -> 05 -->
        <rect x="668" y="74" width="196" height="64" rx="10" fill="#0E1015" stroke="#FF6B52" stroke-width="1.2"/>
        <text x="680" y="92" fill="#FF6B52" font-family="${SVG_FONT_MONO}" font-size="8.5" font-weight="700">03B · RAG (TOP-K=4)</text>
        <text x="680" y="111" fill="#F5F5F7" font-family="${SVG_FONT_SANS}" font-size="12.5" font-weight="700">召回 SCCT + BYD 红线</text>
        <text x="680" y="128" fill="#A1A1A6" font-family="${SVG_FONT_MONO}" font-size="8.5">12 Chunks · Threshold 0.55</text>

        <rect x="908" y="74" width="196" height="64" rx="10" fill="#0E1015" stroke="#60A5FA" stroke-width="1.2"/>
        <text x="920" y="92" fill="#60A5FA" font-family="${SVG_FONT_MONO}" font-size="8.5" font-weight="700">04 · DUAL GENERATOR</text>
        <text x="920" y="111" fill="#F5F5F7" font-family="${SVG_FONT_SANS}" font-size="12.5" font-weight="700">X 2–4h + IG 24h 口播</text>
        <text x="920" y="128" fill="#A1A1A6" font-family="${SVG_FONT_MONO}" font-size="8.5">Thread · Reels · Paid Stop</text>

        <rect x="1144" y="74" width="168" height="64" rx="10" fill="rgba(16,185,129,0.12)" stroke="#34D399" stroke-width="1.3"/>
        <text x="1156" y="92" fill="#34D399" font-family="${SVG_FONT_MONO}" font-size="8.5" font-weight="700">05 · CRITIC AUDIT</text>
        <text x="1156" y="111" fill="#F5F5F7" font-family="${SVG_FONT_SANS}" font-size="12.5" font-weight="700">Anti-PR-Speak 质检</text>
        <text x="1156" y="128" fill="#34D399" font-family="${SVG_FONT_MONO}" font-size="8.5">0–100 Score · Pass ≥80</text>
      </svg>
    </div>
  `;
}

/* ============================================================================
   16-SLIDE APPLE KEYNOTE × EDITORIAL MONOGRAPH ARCHITECTURE
   ============================================================================ */

function buildDeckSlides() {
  const { profile, toc, byd, scoring, nab, crisis, brandpulse, brieflens, trackRecord } = D;

  return `
    <!-- P01 COVER -->
    <section class="slide" data-slide="1">
      <div class="cover-topbar">
        <span>PORTFOLIO MONOGRAPH · EDITION 2026</span>
        <span>BRAND STRATEGY · INTEGRATED MARKETING · AGENTIC AI SYSTEMS</span>
        <span>MELBOURNE / CHINA</span>
      </div>

      <div class="cover-grid">
        <div class="cover-left">
          <div>
            <div class="cover-edition">SELECTED WORKS · 求职方向：4A / 公关营销 Agency · 出海与消费品牌市场部 · AI 应用策略与产品</div>
            <h1 class="cover-masthead">${profile.nameCn}</h1>
            <div class="cover-name-en">${profile.nameEn}</div>
            <p class="cover-thesis">兼具海外整合营销策略框架、本土采编实感<br />与 AI Agent 产品化落地能力的复合型品牌传播候选人。</p>
          </div>

          <div class="cover-scope-list">
            <div class="cover-scope-item"><span>01</span><strong>BYD Australia IMC 全案策划</strong></div>
            <div class="cover-scope-item"><span>02</span><strong>AI 影视配乐 27 轨生产流</strong></div>
            <div class="cover-scope-item"><span>03</span><strong>NAB 4A 战役拆解与增量提案</strong></div>
            <div class="cover-scope-item"><span>04</span><strong>SCCT 社媒危机公关策略矩阵</strong></div>
            <div class="cover-scope-item"><span style="color:var(--accent-2);">05</span><strong>BrandPulse AI · 舆情危机决策系统</strong></div>
            <div class="cover-scope-item"><span style="color:var(--accent-2);">06</span><strong>BriefLens AI · 4A 英文研报溯源引擎</strong></div>
            <div class="cover-scope-item"><span>07</span><strong>本土采编实战与小红书平台研究</strong></div>
            <div class="cover-scope-item"><span style="font-family:var(--font-mono);font-style:normal;font-size:10px;">LIVE</span><span class="mono" style="color:var(--accent-2);font-style:normal;font-size:11.5px;font-weight:600;">orpheusss.github.io ↗</span></div>
          </div>
        </div>

        <div class="cover-right">
          <div>
            <div class="cover-strip-grid">
              <img class="editorial-photo" src="assets/images/folio/01-byd.jpg" alt="BYD Australia Strategy Visual" style="object-position:center 55%;" />
              <img class="editorial-photo" src="assets/images/folio/10-brandpulse.jpg" alt="BrandPulse AI Obsidian Optical Prism" style="object-position:center 50%;" />
              <img class="editorial-photo" src="assets/images/folio/12-brieflens.jpg" alt="BriefLens AI Porcelain Crystal Lens" style="object-position:center 50%;" />
            </div>
            <div class="photo-caption">
              <span>STRATEGY · AGENTIC AI · EDITORIAL</span>
              <span>07 SELECTED CHAPTERS · 16 PAGES</span>
            </div>
          </div>

          <div class="dossier-list">
            <div class="dossier-row"><span class="dossier-key">UNIVERSITY</span><strong class="dossier-val">墨尔本大学 (The University of Melbourne)</strong></div>
            <div class="dossier-row"><span class="dossier-key">DEGREE</span><span class="dossier-val">BA Media &amp; Communications (2024–2027)</span></div>
            <div class="dossier-row"><span class="dossier-key">ACADEMIC</span><span class="dossier-val tnum">${profile.wam} · 英语完整工作语言</span></div>
            <div class="dossier-row"><span class="dossier-key">AVAILABILITY</span><strong class="dossier-val">每周 3–5 天 · 可连续 6–8 个月</strong></div>
            <div class="dossier-row"><span class="dossier-key">CONTACT</span><span class="dossier-val mono tnum">${DISPLAY_PHONE} · ${profile.email}</span></div>
          </div>
        </div>
      </div>

      ${slideFooter(1, 'COVER')}
    </section>

    <!-- P02 PROFILE & CONTENTS -->
    <section class="slide" data-slide="2">
      <header class="s-head">
        <div class="s-head-left">
          <div class="kicker">00 · PROFILE &amp; CONTENTS</div>
          <h2 class="s-title">能力坐标与作品集索引 <span class="s-head-italic">Profile &amp; Index</span></h2>
        </div>
        <span class="s-head-meta">海外策略科班 × AI Agent 产品化 × 本土采编实感</span>
      </header>

      <div class="s-body">
        <div class="p2-layout">
          <div class="pillar-stack">
            ${profile.pillars
              .map(
                (p) => `
              <div class="pillar-row">
                <div class="pillar-head">
                  <span class="pillar-num">${p.num}</span>
                  <span class="pillar-title">${p.titleCn}</span>
                  <span class="pillar-en">${p.titleEn}</span>
                </div>
                <p class="s-text">${p.desc}</p>
              </div>`
              )
              .join('')}
          </div>

          <div class="toc-column">
            <div>
              <div class="kicker" style="margin-bottom:8px;">CONTENTS · 精选章节目录（点击直达对应页面）</div>
              ${toc
                .map(
                  (t, idx) => {
                    const targetSlide = [3, 6, 9, 11, 12, 14, 15][idx] || 1;
                    return `
                <div class="toc-row" data-jump="${targetSlide}" title="点击跳转至第 ${targetSlide} 页">
                  <div class="toc-num">${t.num}</div>
                  <div>
                    <div class="toc-tag">${t.tag}</div>
                    <div class="toc-title">${t.title}</div>
                    <div class="toc-sub">${t.subtitle}</div>
                  </div>
                  <div class="toc-pages">${t.pages}</div>
                </div>`;
                  }
                )
                .join('')}
            </div>

            <div class="colophon-bar">
              <span><strong>核心修读：</strong>Qualitative Media Research (78) · Marketing Communications · Global Media</span>
              <span class="mono" style="color:var(--accent);font-weight:700;white-space:nowrap;">16 PAGES · 16:9</span>
            </div>
          </div>
        </div>
      </div>

      ${slideFooter(2, 'PROFILE & CONTENTS')}
    </section>

    <!-- P03 CASE 01 BYD (1/3): INSIGHT, SWOT & PERSONA -->
    <section class="slide" data-slide="3">
      <header class="s-head">
        <div class="s-head-left">
          <div class="kicker">CASE 01 · BYD AUSTRALIA IMC CAMPAIGN (1 / 3)</div>
          <h2 class="s-title">市场洞察与策略定位：破解出海品牌“原产地信任赤字”</h2>
        </div>
        <span class="s-head-meta">BRAND STRATEGY · SWOT · TARGET PERSONA</span>
      </header>

      <div class="s-body">
        <div class="rule-strip kpi-ledger-4">
          ${byd.metrics
            .map(
              (m, idx) => `
            <div class="kpi-cell">
              <div class="kpi-num ${idx === 1 ? 'focal' : ''}">${m.value}</div>
              <div class="kpi-label">${m.label}</div>
              <div class="kpi-sub">${m.sub}</div>
            </div>`
            )
            .join('')}
        </div>

        <div class="p3-main">
          <div class="p3-left">
            <div>
              <img class="editorial-photo" src="assets/images/folio/01-byd.jpg" alt="BYD Australia EV Mobility Editorial" style="height:178px;object-position:center 55%;" />
              <div class="photo-caption">
                <span>AUSTRALIAN EV MARKET · ATTO 3 / DOLPHIN / SEAL</span>
                <span>28–42 YRS</span>
              </div>
            </div>

            <div>
              <div class="kicker" style="margin-bottom:4px;">TARGET PERSONA · 核心客群</div>
              <div style="display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;line-height:1.15;">
                <span style="font-family:var(--font-quote);font-style:italic;font-size:26px;font-weight:400;color:var(--ink);">${byd.persona.name}</span>
                <span style="font-family:var(--font-cinema-display);font-size:20px;font-weight:400;color:var(--accent);">${byd.persona.nameCn}</span>
              </div>
              <div style="font-size:11.5px;color:var(--ink-muted);margin:3px 0 8px;">${byd.persona.demo}</div>
              <p class="s-text" style="font-size:12.2px;margin-bottom:6px;"><strong>生活痛点：</strong>${byd.persona.lifeStage}</p>
              <p class="s-text" style="font-size:12.2px;margin-bottom:10px;"><strong>决策心理：</strong>${byd.persona.mindset}</p>

              <div class="shift-track">
                <span style="color:var(--ink-secondary);">${byd.persona.shiftFrom}</span>
                <strong style="color:var(--accent);font-size:15px;">→</strong>
                <strong>${byd.persona.shiftTo}</strong>
              </div>
            </div>
          </div>

          <div style="display:flex;flex-direction:column;justify-content:space-between;min-width:0;">
            <div>
              <div class="kicker" style="margin-bottom:8px;">SWOT TENSION MATRIX · 战略核心矛盾</div>
            </div>
            <div class="swot-cross">
              <div class="swot-quad">
                <div>
                  <div class="swot-code" style="margin-bottom:6px;">S · STRENGTHS · 垂直技术壁垒</div>
                  <p class="s-text" style="font-size:12.7px;">${byd.swot.strengths}</p>
                </div>
                <div class="swot-implication">LEVER → 将刀片电池与 V2L 转化为理性技术背书</div>
              </div>
              <div class="swot-quad">
                <div>
                  <div class="swot-code focal" style="margin-bottom:6px;">W · WEAKNESSES · 原产地信任短板</div>
                  <p class="s-text" style="font-size:12.7px;">${byd.swot.weaknesses}</p>
                </div>
                <div class="swot-implication focal">GAP → 必须用本土车主口碑 + 第三方长测消解偏见</div>
              </div>
              <div class="swot-quad">
                <div>
                  <div class="swot-code" style="margin-bottom:6px;">O · OPPORTUNITIES · 油价痛点与空窗</div>
                  <p class="s-text" style="font-size:12.7px;">${byd.swot.opportunities}</p>
                </div>
                <div class="swot-implication">ENTRY → 以“省油账单”切入中高端务实通勤家庭</div>
              </div>
              <div class="swot-quad">
                <div>
                  <div class="swot-code" style="margin-bottom:6px;">T · THREATS · 竞品夹击与硬广免疫</div>
                  <p class="s-text" style="font-size:12.7px;">${byd.swot.threats}</p>
                </div>
                <div class="swot-implication">DEFENSE → 避开 Tesla 豪华叙事，放弃自夸式硬广</div>
              </div>
            </div>
            <div class="callout-bar" style="margin-top:14px;">
              <div class="kicker" style="margin-bottom:3px;">STRATEGIC PROBLEM DEFINITION · 策略破题点</div>
              <p class="editorial-quote-body">
                BYD 拥有刀片电池与成本优势，需借“理性技术背书 + 感性生活共鸣”跨越澳洲原产地偏见，推动受众从认知迈向试驾购车闭环。
              </p>
            </div>
          </div>
        </div>
      </div>

      ${slideFooter(3, 'CASE 01 · BYD AUSTRALIA IMC (1/3)')}
    </section>

    <!-- P04 CASE 01 BYD (2/3): BIG IDEA & SOEP ARCHITECTURE -->
    <section class="slide" data-slide="4">
      <header class="s-head">
        <div class="s-head-left">
          <div class="kicker">CASE 01 · BYD AUSTRALIA IMC CAMPAIGN (2 / 3)</div>
          <h2 class="s-title">核心创意与 SOEP 全链路整合传播架构</h2>
        </div>
        <span class="s-head-meta">SOEP FRAMEWORK · MACNAMARA ET AL. (2016)</span>
      </header>

      <div class="s-body" style="gap:14px;">
        <div class="manifesto-band">
          <div>
            <div class="mono" style="font-size:10px;letter-spacing:0.14em;color:#EAB364;">BIG IDEA &amp; CORE TAGLINE</div>
            <div class="manifesto-quote">${byd.bigIdea.headline}</div>
            <div class="manifesto-cn-tag">${byd.bigIdea.subCn} <span style="font-family:var(--font-sans);font-size:12px;color:#D5CFC2;margin-left:6px;">· 真实澳洲车主叙事破除防御</span></div>
          </div>
          <div class="manifesto-dual">
            ${byd.bigIdea.dualMeaning
              .map(
                (item) => `
              <div>
                <div style="font-size:12.5px;font-weight:700;color:#F5F5F7;margin-bottom:4px;">${item.term}</div>
                <div style="font-size:11.8px;color:#C9C3B8;line-height:1.5;">${item.desc}</div>
              </div>`
              )
              .join('')}
          </div>
        </div>

        ${renderSoepFlowSvg()}

        <div class="soep-columns">
          ${byd.soep
            .map(
              (s, idx) => `
            <div class="soep-col ${idx === 1 ? 'is-focal' : ''}">
              <div>
                <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
                  <div class="soep-monogram">${s.code}</div>
                  <div>
                    <div style="font-size:12px;font-weight:700;color:var(--ink);">${s.pillar}</div>
                    <div style="font-size:10.5px;color:var(--ink-muted);">${s.role}</div>
                  </div>
                </div>
                <div style="font-size:13.5px;font-weight:700;margin-bottom:7px;line-height:1.34;color:var(--ink);">${s.tactic}</div>
                <p class="s-text" style="font-size:12.3px;line-height:1.58;">${s.detail}</p>
              </div>
              <div class="soep-foot">${s.footerNote}</div>
            </div>`
            )
            .join('')}
        </div>
      </div>

      ${slideFooter(4, 'CASE 01 · BYD AUSTRALIA IMC (2/3)')}
    </section>

    <!-- P05 CASE 01 BYD (3/3): CREATIVE MOCKUP & 3-TIER MEASUREMENT -->
    <section class="slide" data-slide="5">
      <header class="s-head">
        <div class="s-head-left">
          <div class="kicker">CASE 01 · BYD AUSTRALIA IMC CAMPAIGN (3 / 3)</div>
          <h2 class="s-title">创意落地概念视觉与三层 KPI 闭环评估</h2>
        </div>
        <span class="s-head-meta">CREATIVE MOCKUP · FIRST-PARTY DATA · ROI</span>
      </header>

      <div class="s-body">
        <div class="p5-top">
          <div class="ooh-panel">
            <div>
              <div class="kicker" style="margin-bottom:8px;">PAID OOH · “PUMP SHOCK” 场景对比数字大屏</div>
              ${renderOohConcept()}
            </div>
            <div class="ooh-spec-strip">
              <div><strong style="color:var(--ink);">点位策略：</strong>悉尼 / 墨尔本郊区高频通勤加油站出口动态屏</div>
              <div><strong style="color:var(--ink);">触发机制：</strong>实时 API 抓取当日油价，放大加油现场换购冲动</div>
            </div>
          </div>

          <div class="calc-panel">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
                <div class="kicker">OWNED MICROSITE UI · 3 年省油与减碳计算器概念</div>
                <button type="button" class="screen-only-btn" data-open-calc>体验实时计算器 ↗</button>
              </div>
              <div style="font-family:var(--font-editorial-display);font-size:21px;font-weight:400;margin:5px 0 4px;">澳洲郊区家庭测算样本（每周通勤 320 km）</div>
              <p class="s-text" style="font-size:12.2px;">
                用户输入油费与通勤里程，即时生成 3 年省钱账单与 CO₂ 减排量，以“预约 Westfield 低压试驾”承接高意向第一方留资。（注：互动网页版支持实时拖动测算）
              </p>

              <div class="bar-compare">
                <div class="bar-row">
                  <span style="font-weight:600;color:var(--ink-secondary);">燃油车 3 年油费</span>
                  <div class="bar-track"><div class="bar-fill-petrol"></div></div>
                  <span class="mono tnum" style="text-align:right;font-weight:700;color:var(--ink-secondary);">AUD $8,950</span>
                </div>
                <div class="bar-row">
                  <span style="font-weight:600;color:var(--accent);">BYD 3 年家充电费</span>
                  <div class="bar-track"><div class="bar-fill-ev"></div></div>
                  <span class="mono tnum" style="text-align:right;font-weight:700;color:var(--accent);">AUD $2,305</span>
                </div>
              </div>

              <div class="calc-kpi-row">
                <div class="calc-kpi-cell">
                  <div class="tnum" style="font-family:var(--font-kpi);font-size:30px;font-weight:700;line-height:1.05;color:var(--accent);">AUD $6,645</div>
                  <div style="font-size:11px;color:var(--ink-secondary);margin-top:3px;">3 年预计节省油费</div>
                </div>
                <div class="calc-kpi-cell">
                  <div class="tnum" style="font-family:var(--font-kpi);font-size:30px;font-weight:700;line-height:1.05;color:var(--ink);">9.8 t</div>
                  <div style="font-size:11px;color:var(--ink-secondary);margin-top:3px;">3 年减少尾气碳排</div>
                </div>
                <div class="calc-kpi-cell">
                  <div class="tnum" style="font-family:var(--font-kpi);font-size:30px;font-weight:700;line-height:1.05;color:var(--ink);">$42.6 / wk</div>
                  <div style="font-size:11px;color:var(--ink-secondary);margin-top:3px;">每周净省通勤支出</div>
                </div>
              </div>
            </div>

            <div class="callout-bar" style="margin-top:10px;">
              <p class="editorial-quote-body" style="font-size:12.6px;">
                <strong>程序化重定向衔接：</strong>对完成测算但未预约试驾的访客推送定制数字广告，高效完成底漏斗收口。
              </p>
            </div>
          </div>
        </div>

        <div class="eval-ledger">
          ${byd.evaluation
            .map(
              (ev, idx) => `
            <div class="eval-cell">
              <div class="kicker">${ev.stage}</div>
              <div style="font-size:15px;font-weight:700;margin:4px 0 3px;color:${idx === 2 ? 'var(--accent)' : 'var(--ink)'};">${ev.kpi}</div>
              <p class="s-text" style="font-size:12px;">${ev.method}</p>
            </div>`
            )
            .join('')}
        </div>
      </div>

      ${slideFooter(5, 'CASE 01 · BYD AUSTRALIA IMC (3/3)')}
    </section>

    <!-- P06 CASE 02 AI SCORING (1/3): DARK CINEMA WORKFLOW -->
    <section class="slide cinema" data-slide="6">
      <header class="s-head">
        <div class="s-head-left">
          <div class="kicker">CASE 02 · AI-ASSISTED FILM SCORING WORKFLOW (1 / 3)</div>
          <h2 class="s-title">AIGC 音画创意生产流：人机协作三阶段架构</h2>
        </div>
        <span class="s-head-meta">HUMAN DIRECTION × AI MIDI × REAPER DAW</span>
      </header>

      <div class="s-body">
        <div class="rule-strip kpi-ledger-4">
          ${scoring.metrics
            .map(
              (m, idx) => `
            <div class="kpi-cell">
              <div class="kpi-num ${idx === 1 ? 'focal' : ''}">${m.value}</div>
              <div class="kpi-label">${m.label}</div>
              <div class="kpi-sub">${m.sub}</div>
            </div>`
            )
            .join('')}
        </div>

        ${renderCinemaPipelineSvg()}

        <div class="cinema-stages-row">
          ${scoring.workflow
            .map(
              (w) => `
            <div class="cinema-stage-col">
              <div class="mono" style="font-size:10px;color:var(--cinema-accent);font-weight:700;margin-bottom:5px;">${w.step} · ${w.owner}</div>
              <p class="s-text" style="font-size:12.3px;">${w.desc}</p>
            </div>`
            )
            .join('')}
        </div>

        <div class="callout-bar">
          <div class="mono" style="font-size:10px;color:var(--cinema-accent);font-weight:700;margin-bottom:3px;">WHY IT MATTERS FOR 4A &amp; BRAND TEAMS · 商业迁移价值</div>
          <p class="editorial-quote-body" style="font-size:13.2px;">${scoring.brandValue}</p>
        </div>
      </div>

      ${slideFooter(6, 'CASE 02 · AI FILM SCORING WORKFLOW (1/3)')}
    </section>

    <!-- P07 CASE 02 AI SCORING (2/3): 4 CUES CONTACT SHEET -->
    <section class="slide cinema" data-slide="7">
      <header class="s-head">
        <div class="s-head-left">
          <div class="kicker">CASE 02 · AI-ASSISTED FILM SCORING WORKFLOW (2 / 3)</div>
          <h2 class="s-title">4 支经典片段帧级重配成片总览（真实视频关键帧）</h2>
        </div>
        <a href="${profile.scoringUrl}" target="_blank" class="s-head-link" data-open-scoring="0">
          在线播放 4 支带配乐原片 ↗ orpheusss.github.io/#case-scoring
        </a>
      </header>

      <div class="s-body">
        <div class="contact-sheet-grid">
          ${scoring.cues
            .map(
              (c, cueIdx) => `
            <article class="cue-sheet-item" data-cue-idx="${cueIdx}" title="点击播放《${c.title}》带配乐原片">
              <div class="cue-still-wrap">
                <img src="${c.poster}" alt="${c.title}" />
                <span class="cue-code-tag">${c.code} · ${c.stemsCount} STEMS</span>
                <span class="cue-play-pill">▶ 播放原片</span>
              </div>
              <div class="cue-sheet-meta">
                <div>
                  <div class="mono tnum" style="font-size:10px;color:var(--cinema-ink-muted);">${c.range} · ${c.duration}</div>
                  <div style="font-family:var(--font-serif);font-size:19.5px;font-weight:700;margin:3px 0 2px;color:var(--cinema-ink);line-height:1.18;letter-spacing:0;">${c.title}</div>
                  <div style="font-family:var(--font-cinema-display);font-size:13.5px;font-weight:400;color:var(--cinema-accent);letter-spacing:0.04em;margin-bottom:7px;">${c.genre}</div>
                  <p class="s-text" style="font-size:12.2px;">${c.concept}</p>
                </div>
                <div class="cue-hit-foot">
                  KEY HIT · ${c.hits[Math.min(2, c.hits.length - 1)].t} — ${c.hits[Math.min(2, c.hits.length - 1)].note}
                </div>
              </div>
            </article>`
            )
            .join('')}
        </div>
      </div>

      ${slideFooter(7, 'CASE 02 · AI FILM SCORING WORKFLOW (2/3)')}
    </section>

    <!-- P08 CASE 02 AI SCORING (3/3): PRECISION DAW TIMELINES -->
    <section class="slide cinema" data-slide="8">
      <header class="s-head">
        <div class="s-head-left">
          <div class="kicker">CASE 02 · AI-ASSISTED FILM SCORING WORKFLOW (3 / 3)</div>
          <h2 class="s-title">多轨 DAW 时间轴与“叙事留白”精密控制拆解</h2>
        </div>
        <span class="s-head-meta">SPOTTING NOTES × REAPER MULTI-TRACK</span>
      </header>

      <div class="s-body" style="gap:12px;">
        ${renderDawSvg(
          'daw-dk',
          '1M2 · THE DARK KNIGHT (00:00.8 — 01:27.3)',
          '高压追逐推进 + 00:42.0 刻意全轨断音留白，将声场让位给卡车翻车实景撞击音效',
          [
            { pct: 0, label: '00:00' },
            { pct: 18, label: '00:15' },
            { pct: 35, label: '00:30' },
            { pct: 55, label: '00:48' },
            { pct: 74, label: '01:05' },
            { pct: 100, label: '01:27.3' },
          ],
          DARK_KNIGHT_TRACKS,
          { startPct: 47.5, endPct: 55.2, label: '00:42.0 DELIBERATE SILENCE' }
        )}

        ${renderDawSvg(
          'daw-walle',
          '1M4 · WALL·E BEAUTY SALON (00:04.0 — 02:17.0)',
          '选择性 Mickey Mousing：拨弦 / 马林巴 / 长笛交错应答，保留喜剧停顿与呼吸感',
          [
            { pct: 0, label: '00:04' },
            { pct: 20, label: '00:30' },
            { pct: 43, label: '01:00' },
            { pct: 66, label: '01:30' },
            { pct: 85, label: '01:55' },
            { pct: 100, label: '02:17.0' },
          ],
          WALLE_TRACKS
        )}

        <div class="cinema-stages-row" style="padding-top:10px;">
          <div class="cinema-stage-col">
            <div class="mono" style="font-size:10px;color:var(--cinema-accent);font-weight:700;margin-bottom:4px;">01 · 留白即张力</div>
            <p class="s-text" style="font-size:11.8px;">在 <em>Dark Knight</em> 00:42.0 处主动截断全轨配乐，把空间交还给翻车音效，再以玻璃碎响营造心理威慑。</p>
          </div>
          <div class="cinema-stage-col">
            <div class="mono" style="font-size:10px;color:var(--cinema-accent);font-weight:700;margin-bottom:4px;">02 · 严守对白空间</div>
            <p class="s-text" style="font-size:11.8px;">在 <em>2012</em> 与 <em>Star Trek</em> 舰桥台词段主动削薄配器厚度，确保配乐服务叙事而非盖过关键台词。</p>
          </div>
          <div class="cinema-stage-col">
            <div class="mono" style="font-size:10px;color:var(--cinema-accent);font-weight:700;margin-bottom:4px;">03 · 模块化复用思维</div>
            <p class="s-text" style="font-size:11.8px;">独立分轨 MIDI/FLAC 架构可一键拆分 60s 主片、15s 社媒切片与纯伴奏版本，高度契合广告投放。</p>
          </div>
        </div>
      </div>

      ${slideFooter(8, 'CASE 02 · AI FILM SCORING WORKFLOW (3/3)')}
    </section>

    <!-- P09 CASE 03 NAB (1/2): EDITORIAL FEATURE SPREAD -->
    <section class="slide" data-slide="9">
      <header class="s-head">
        <div class="s-head-left">
          <div class="kicker">CASE 03 · 4A CAMPAIGN DECONSTRUCTION (1 / 2)</div>
          <h2 class="s-title">NAB ‘Your Partner for Every Stage’ 策略与创意叙事拆解</h2>
        </div>
        <span class="s-head-meta">TBWA × MINDSHARE · JAN 2026</span>
      </header>

      <div class="s-body">
        <div class="p9-grid">
          <div class="p9-left">
            <div>
              <img class="editorial-photo" src="assets/images/folio/06-nab.jpg" alt="NAB Brand Storytelling Editorial" style="height:244px;object-position:center 42%;" />
              <div class="photo-caption">
                <span>ROY MORGAN TOP 20 TRUST</span>
                <span>3 BUSINESS SILOS</span>
              </div>
            </div>

            <div style="border-top:1.5px solid var(--ink);margin-top:14px;">
              ${nab.context
                .map(
                  (c) => `
                <div class="context-row">
                  <div class="kicker" style="margin-bottom:3px;">${c.label}</div>
                  <p class="s-text" style="font-size:12.2px;">${c.text}</p>
                </div>`
                )
                .join('')}
            </div>
          </div>

          <div class="p9-right">
            <div>
              <div class="kicker" style="margin-bottom:8px;">CREATIVE DEVICE · 核心叙事隐喻</div>
              <div class="pull-quote-block">
                <div class="pull-quote-text">${nab.message.coreIdea}</div>
                <div class="pull-quote-cn">${nab.message.deviceCn}</div>
              </div>

              <ul style="padding-left:18px;display:flex;flex-direction:column;gap:9px;font-size:12.8px;color:var(--ink-secondary);line-height:1.56;margin-top:14px;">
                ${nab.message.points.map((pt) => `<li>${pt}</li>`).join('')}
              </ul>
            </div>

            <div class="silo-bridge">
              <div class="silo-item">
                <div class="mono" style="font-size:9.5px;color:var(--accent);font-weight:600;">SILO 01 · PERSONAL BANKING</div>
                <div style="font-family:var(--font-editorial-display);font-size:15.5px;font-weight:400;margin:3px 0 2px;">个人零售与家庭储蓄</div>
                <p class="s-text" style="font-size:11.5px;">银行家角色：<span style="font-family:var(--font-quote);font-style:italic;font-size:15px;color:var(--ink);">Cheerleader</span> · 陪伴育儿、购房与人生里程碑</p>
              </div>
              <div class="silo-item">
                <div class="mono" style="font-size:9.5px;color:var(--ink-muted);font-weight:600;">SILO 02 · BUSINESS BANKING</div>
                <div style="font-family:var(--font-editorial-display);font-size:15.5px;font-weight:400;margin:3px 0 2px;">中小企业与创业成长</div>
                <p class="s-text" style="font-size:11.5px;">银行家角色：<span style="font-family:var(--font-quote);font-style:italic;font-size:15px;color:var(--ink);">Coach</span> · 提供现金流支持与灵活授信方案</p>
              </div>
              <div class="silo-item">
                <div class="mono" style="font-size:9.5px;color:var(--ink-muted);font-weight:600;">SILO 03 · PRIVATE WEALTH</div>
                <div style="font-family:var(--font-editorial-display);font-size:15.5px;font-weight:400;margin:3px 0 2px;">私人银行与长期规划</div>
                <p class="s-text" style="font-size:11.5px;">银行家角色：<span style="font-family:var(--font-quote);font-style:italic;font-size:15px;color:var(--ink);">Guide</span> · 衔接 App 自助工具与专属财富顾问</p>
              </div>
            </div>

            <div class="p9-bottom-split">
              <div>
                <div class="kicker" style="margin-bottom:6px;">TARGET PSYCHOGRAPHICS</div>
                <div style="font-size:15px;font-weight:700;margin-bottom:6px;">为什么 NAB 主动隐藏利率数字？</div>
                <p class="s-text" style="font-size:12.2px;">
                  面对经历购房、理财或创业转折的澳洲成年人，Kitchen &amp; Proctor (2015) 指出“后现代消费者”对硬销极度警觉。情感剧场切片能触发 <strong>Story Transportation（Kang et al., 2020）</strong>，大幅降低心理抵触。
                </p>
              </div>
              <div class="callout-bar" style="align-self:stretch;display:flex;flex-direction:column;justify-content:center;">
                <div class="mono" style="font-size:10px;color:var(--accent);font-weight:700;margin-bottom:5px;">BRAND ARCHITECTURE WIN</div>
                <p class="s-text" style="font-size:12.2px;color:var(--ink);">
                  “人生舞台”隐喻具备极高 <strong>可延展性（Conformability）</strong>，无需更改母品牌故事线即可统一承载个人、企业与私行三大条线，平滑衔接 NAB App 自助与人工顾问服务。
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      ${slideFooter(9, 'CASE 03 · NAB CAMPAIGN ANALYSIS (1/2)')}
    </section>

    <!-- P10 CASE 03 NAB (2/2): MEDIA SEQUENCING & UPGRADE PROPOSAL -->
    <section class="slide" data-slide="10">
      <header class="s-head">
        <div class="s-head-left">
          <div class="kicker">CASE 03 · 4A CAMPAIGN DECONSTRUCTION (2 / 2)</div>
          <h2 class="s-title">SOEP 媒介协同、序列化投放与增量优化提案</h2>
        </div>
        <span class="s-head-meta">META ADS LIBRARY 实测 · SERIALIZED SEQUENCING</span>
      </header>

      <div class="s-body" style="gap:14px;">
        <div style="border-bottom:1px solid var(--border);padding-bottom:10px;display:flex;justify-content:space-between;align-items:baseline;gap:20px;">
          <span class="kicker" style="flex-shrink:0;">TOP-OF-FUNNEL × DIGITAL SYNERGY</span>
          <p class="s-text" style="font-size:12.2px;">${nab.media.topFunnel}</p>
        </div>

        ${renderNabUpgradeSvg()}

        <div class="meta-specimen-grid">
          ${nab.media.adCards
            .map(
              (ad) => `
            <div class="meta-specimen">
              <div class="meta-specimen-head">
                <span style="color:#166534;font-weight:700;">ACTIVE · META ADS LIBRARY</span>
                <span class="tnum">${ad.id}</span>
              </div>
              <div style="font-family:var(--font-quote);font-style:italic;font-size:26px;font-weight:400;margin:9px 0 7px;line-height:1.15;color:var(--ink);">“${ad.copy}”</div>
              <div style="display:flex;align-items:baseline;gap:10px;margin-bottom:4px;">
                <span class="badge badge-accent">${ad.tag}</span>
                <span style="font-size:11px;color:var(--ink-muted);">Facebook &amp; Instagram Reels</span>
              </div>
              <p class="s-text" style="font-size:12.2px;margin-top:6px;">${ad.note}</p>
            </div>`
            )
            .join('')}
        </div>

        <div class="callout-bar" style="padding:14px 20px;">
          <div class="kicker" style="margin-bottom:4px;">ORIGINAL STRATEGIC RECOMMENDATION · 增量优化提案</div>
          <div style="font-family:var(--font-editorial-display);font-size:18px;font-weight:400;margin-bottom:5px;color:var(--ink);">${nab.recommendation.title}</div>
          <p class="s-text" style="font-size:12.4px;color:var(--ink-secondary);">${nab.recommendation.detail}</p>
        </div>
      </div>

      ${slideFooter(10, 'CASE 03 · NAB CAMPAIGN ANALYSIS (2/2)')}
    </section>

    <!-- P11 CASE 04 CRISIS PR MATRIX -->
    <section class="slide" data-slide="11">
      <header class="s-head">
        <div class="s-head-left">
          <div class="kicker">CASE 04 · PR &amp; REPUTATION STRATEGY</div>
          <h2 class="s-title">社交媒体品牌身份建构与危机公关策略矩阵</h2>
        </div>
        <span class="s-head-meta">SCCT (COOMBS) × PLATFORM AFFORDANCES</span>
      </header>

      <div class="s-body" style="gap:14px;">
        <div class="p11-top">
          <div>
            <img class="editorial-photo" src="assets/images/folio/07-crisis.jpg" alt="Social Media Reputation & Crisis Editorial" style="height:148px;object-position:center 35%;" />
            <div class="photo-caption">
              <span>IDENTITY → FRICTION → REPAIR</span>
              <span>3 BENCHMARK CASES</span>
            </div>
          </div>
          ${renderCrisisDynamicsSvg()}
        </div>

        <div class="crisis-stages-strip">
          ${crisis.threeStages
            .map(
              (st, idx) => `
            <div class="crisis-stage-cell">
              <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:4px;">
                <span class="kicker" style="color:${idx === 2 ? 'var(--accent)' : 'var(--ink-muted)'};">${st.stage}</span>
                <span class="mono" style="font-size:9.5px;color:var(--ink-muted);">${st.theory}</span>
              </div>
              <div style="font-family:var(--font-editorial-display);font-size:15.5px;font-weight:400;margin-bottom:4px;color:var(--ink);">${st.caseName}</div>
              <p class="s-text" style="font-size:11.8px;line-height:1.5;">${st.insight}</p>
            </div>`
            )
            .join('')}
        </div>

        <div>
          <div class="kicker" style="margin-bottom:7px;">${crisis.matrixTitle}</div>
          <table class="editorial-table">
            <thead>
              <tr>
                <th style="width:17%;">策略维度</th>
                <th style="width:41.5%;">Instagram Reels（强人格化与视觉共情场）</th>
                <th style="width:41.5%;">X / Twitter（公共议程与实时核查场）</th>
              </tr>
            </thead>
            <tbody>
              ${crisis.matrix
                .map(
                  (row) => `
                <tr>
                  <td>${row.dimension}</td>
                  <td>${row.ig}</td>
                  <td>${row.x}</td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>

      ${slideFooter(11, 'CASE 04 · PR & CRISIS STRATEGY MATRIX')}
    </section>

    <!-- P12 CASE 05 BRANDPULSE AI (1/2): ARCHITECTURE & LIVE SANDBOX (OBSIDIAN PRO STUDIO) -->
    <section class="slide cinema" data-slide="12">
      <header class="s-head">
        <div class="s-head-left">
          <div class="kicker">CASE 05 · AGENTIC AI PRODUCTIZATION (1 / 2)</div>
          <h2 class="s-title">BrandPulse AI：出海品牌舆情监测与 SCCT 危机决策系统</h2>
        </div>
        <a href="${profile.brandpulseUrl}" target="_blank" class="s-head-link">
          在线体验 BrandPulse AI 危机沙盘 ↗ apps/brandpulse/
        </a>
      </header>

      <div class="s-body" style="gap:12px;">
        <div class="rule-strip kpi-ledger-4">
          ${brandpulse.metrics
            .map(
              (m, idx) => `
            <div class="kpi-cell">
              <div class="kpi-num ${idx >= 2 ? 'focal' : ''}">${m.value}</div>
              <div class="kpi-label">${m.label}</div>
              <div class="kpi-sub">${m.sub}</div>
            </div>`
            )
            .join('')}
        </div>

        ${renderBrandPulseDagSvg()}

        <div class="agent-split-grid">
          <div class="agent-bento-dark" style="padding:14px 18px;">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                <span class="mono" style="font-size:9.5px;color:var(--cinema-accent);font-weight:700;">STRATEGY → EXECUTABLE SYSTEM · 产品破题</span>
                <span class="agent-cite-tag dark">DIFY WORKFLOW DSL</span>
              </div>
              <p class="s-text" style="font-size:12px;line-height:1.52;">
                直接承接 Case 01（BYD 态度层舆情 KPI）与 Case 04（SCCT 危机矩阵）：将原本停留在 PPT 里的公关框架工程化为 <strong>6 节点可控状态机</strong>，破解跨平台声量分散、澳洲式反讽漏报及“冷通稿长图”引发二次反噬三大商业痛点。
              </p>
            </div>
            <img class="editorial-photo" src="assets/images/folio/10-brandpulse.jpg" alt="BrandPulse AI Optical Titanium Prism" style="height:112px;object-position:center 52%;" />
          </div>

          <div class="agent-bento-dark" style="padding:14px 18px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span class="mono" style="font-size:9.5px;color:#60A5FA;font-weight:700;">LIVE CRISIS OUTPUT SPECIMEN · 悉尼车库谣言实测输出</span>
              <span class="agent-cite-tag emerald">ANTI-PR-SPEAK: 96/100</span>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:4px;">
              <div style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);border-left:2.5px solid #60A5FA;border-radius:10px;padding:10px 12px;">
                <div class="mono" style="font-size:9px;color:#60A5FA;margin-bottom:4px;">X / TWITTER · GOLDEN 2–4H</div>
                <p class="s-text" style="font-size:11.3px;line-height:1.48;">
                  自动定级 <strong>Victim 簇</strong>（不盲目背锅致歉），秒级输出 4 条结构化事实 Thread：同步联系 NSW Fire &amp; Rescue 核查进度 + 4 小时更新承诺 + ANCAP 五星/刀片电池官方核验入口。
                </p>
              </div>
              <div style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);border-left:2.5px solid #FF6B52;border-radius:10px;padding:10px 12px;">
                <div class="mono" style="font-size:9px;color:#FF8F7A;margin-bottom:4px;">INSTAGRAM REELS · WITHIN 24H</div>
                <p class="s-text" style="font-size:11.3px;line-height:1.48;">
                  输出 48s 自然光工程负责人手持口播大纲（严禁提词器官腔），配 <strong>Paid Media 暂停悉尼高危点位投放</strong>指令，全链路引用 <code>[SCCT-01][BYD-03][CASE-03]</code>。
                </p>
              </div>
            </div>
            <div class="mono" style="font-size:10px;color:var(--cinema-ink-muted);display:flex;justify-content:space-between;border-top:1px solid rgba(255,255,255,0.1);padding-top:7px;">
              <span>双模零泄漏架构：本地 TF-IDF RAG 零宕机演示 × sessionStorage BYOK 实时 API</span>
              <span style="color:#34D399;">0 HARDCODED KEYS</span>
            </div>
          </div>
        </div>
      </div>

      ${slideFooter(12, 'CASE 05 · BRANDPULSE AI AGENT (1/2)')}
    </section>

    <!-- P13 CASE 05 BRANDPULSE AI (2/2): RAG ARCHITECTURE & REAL 30-CASE EVAL (OBSIDIAN PRO STUDIO) -->
    <section class="slide cinema" data-slide="13">
      <header class="s-head">
        <div class="s-head-left">
          <div class="kicker">CASE 05 · AGENTIC AI PRODUCTIZATION (2 / 2)</div>
          <h2 class="s-title">分块 RAG 知识架构与 30 题真实 Live Eval 量化闭环</h2>
        </div>
        <span class="s-head-meta">GEMINI-3.5-FLASH-LITE LIVE BENCHMARK · N = 30</span>
      </header>

      <div class="s-body" style="gap:12px;">
        <div class="agent-split-grid">
          <div style="display:flex;flex-direction:column;justify-content:space-between;gap:12px;min-width:0;">
            <div class="agent-bento-dark">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span class="mono" style="font-size:9.5px;color:var(--cinema-accent);font-weight:700;">STRUCTURED RAG KNOWLEDGE BASE · 3 DOCS / 12 CHUNKS</span>
                <span class="mono" style="font-size:9.5px;color:var(--cinema-ink-muted);">TOP-K=4 · SCORE ≥0.55</span>
              </div>
              <div style="display:flex;flex-direction:column;gap:8px;margin-top:4px;">
                ${brandpulse.kbDocs
                  .map(
                    (kb) => `
                  <div style="background:rgba(255,255,255,0.035);border:1px solid rgba(255,255,255,0.09);border-radius:10px;padding:8px 11px;">
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:3px;">
                      <strong style="font-size:12px;color:#FFFFFF;">${kb.name}</strong>
                      <span class="agent-cite-tag dark">${kb.id}</span>
                    </div>
                    <p class="s-text" style="font-size:11.2px;line-height:1.45;">${kb.detail}</p>
                  </div>`
                  )
                  .join('')}
              </div>
            </div>

            <div class="agent-bento-dark" style="padding:12px 16px;">
              <img class="editorial-photo" src="assets/images/folio/11-brandpulse-scct.jpg" alt="BrandPulse SCCT Signal Transformation" style="height:108px;object-position:center;" />
              <div class="mono" style="font-size:9.5px;color:var(--cinema-ink-muted);display:flex;justify-content:space-between;">
                <span>COOMBS SCCT × PLATFORM AFFORDANCES</span>
                <span style="color:#FF8F7A;">TURBULENCE → CALIBRATED TRUST</span>
              </div>
            </div>
          </div>

          <div style="display:flex;flex-direction:column;justify-content:space-between;gap:12px;min-width:0;">
            <div class="agent-bento-dark">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
                <span class="mono" style="font-size:9.5px;color:#34D399;font-weight:700;">LIVE BENCHMARK · BASELINE 裸模型 vs BRANDPULSE RAG</span>
                <span class="agent-cite-tag emerald">REAL MEASURED DATA</span>
              </div>
              <div style="margin-top:4px;">
                ${brandpulse.evalMetrics
                  .map(
                    (em) => `
                  <div class="agent-eval-bar-row">
                    <span style="color:var(--cinema-ink);font-weight:600;">${em.label}</span>
                    <div class="agent-bar-tracks">
                      <div class="agent-bar-track"><div class="agent-bar-fill-base" style="width:${em.base}%;"></div></div>
                      <div class="agent-bar-track"><div class="agent-bar-fill-wf" style="width:${em.wf}%;"></div></div>
                    </div>
                    <span class="mono tnum" style="text-align:right;color:#34D399;font-weight:700;">${em.wf}% <span style="font-size:9.5px;color:var(--cinema-ink-muted);">(${em.delta})</span></span>
                  </div>`
                  )
                  .join('')}
              </div>
              <div class="mono" style="font-size:9.5px;color:var(--cinema-ink-muted);">
                灰条 = Baseline 单次 Prompt · 红条 = BrandPulse 6 节点 SCCT-RAG 工作流（含 6 题澳洲反讽陷阱与 8 题原产地偏见样本）
              </div>
            </div>

            <div class="agent-bento-dark" style="flex:1;justify-content:flex-start;gap:10px;">
              <div class="mono" style="font-size:9.5px;color:#60A5FA;font-weight:700;">ERROR ANALYSIS · 高频 BAD CASE 纠偏复盘</div>
              <table class="agent-mini-table">
                <thead>
                  <tr>
                    <th style="width:14%;">Case</th>
                    <th style="width:28%;">陷阱类型</th>
                    <th style="width:58%;">工作流纠偏机制</th>
                  </tr>
                </thead>
                <tbody>
                  ${brandpulse.badCases
                    .map(
                      (bc) => `
                    <tr>
                      <td class="mono" style="color:#FF8F7A;font-weight:700;">${bc.id}</td>
                      <td style="color:#FFFFFF;font-weight:600;">${bc.trap}</td>
                      <td style="color:var(--cinema-ink-sec);">${bc.fix}</td>
                    </tr>`
                    )
                    .join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div class="callout-bar" style="padding:10px 18px;">
          <p class="s-text" style="font-size:12px;color:var(--cinema-ink);">
            <strong style="color:var(--cinema-accent);">复合岗位迁移价值：</strong>投递 <strong>4A / 品牌公关部</strong> 时展现“把 SCCT 策略变为 2 小时应急提效系统”的降维能力；投递 <strong>AI 产品 / 增长</strong> 时完整覆盖 PRD 定义、Dify DAG 编排、分块 RAG 与 30 题真实 Eval 迭代闭环。
          </p>
        </div>
      </div>

      ${slideFooter(13, 'CASE 05 · BRANDPULSE AI EVAL & RAG (2/2)')}
    </section>

    <!-- P14 CASE 06 BRIEFLENS AI (APPLE PORCELAIN LIGHT STUDIO) -->
    <section class="slide" data-slide="14">
      <header class="s-head">
        <div class="s-head-left">
          <div class="kicker" style="color:var(--accent-2);">CASE 06 · GROUNDED DOCUMENT RAG × ANTI-HALLUCINATION AGENT</div>
          <h2 class="s-title">BriefLens AI：4A 英文行业研报速读与段落级溯源引擎</h2>
        </div>
        <a href="${profile.brieflensUrl}" target="_blank" class="s-head-link" style="color:var(--accent-2);">
          打开 BriefLens AI 溯源工作室 ↗ apps/brieflens/
        </a>
      </header>

      <div class="s-body" style="gap:12px;">
        <div class="rule-strip kpi-ledger-4">
          ${brieflens.metrics
            .map(
              (m, idx) => `
            <div class="kpi-cell">
              <div class="kpi-num" style="color:${idx < 2 ? 'var(--accent-2)' : 'var(--ink)'};">${m.value}</div>
              <div class="kpi-label">${m.label}</div>
              <div class="kpi-sub">${m.sub}</div>
            </div>`
            )
            .join('')}
        </div>

        <div class="agent-split-grid">
          <div style="display:flex;flex-direction:column;justify-content:space-between;gap:12px;min-width:0;">
            <div class="agent-bento-light" style="padding:14px 18px;">
              <img class="editorial-photo" src="assets/images/folio/12-brieflens.jpg" alt="BriefLens AI Apple Crystal Lens Optical Visual" style="height:156px;object-position:center 48%;" />
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin:6px 0 4px;">
                  <span class="mono" style="font-size:9.5px;color:var(--accent-2);font-weight:700;">4-NODE DETERMINISTIC PIPELINE · 杜绝提案编造数字</span>
                  <span class="agent-cite-tag">DIFY CODE + VERIFIER</span>
                </div>
                <p class="s-text" style="font-size:12px;line-height:1.55;">
                  针对 4A 策略研报研究“大模型总结无法核查原句、缺数时顺口编造市占率”痛点：由 <strong>Python Code 节点确定性注入 <code>[P01-§1]</code> 锚点</strong> → 抽取中英双语 Brief（SWOT / Persona / SOEP）→ 独立忠实度校验节点强制对未提及指标返回 <code>NOT_SPECIFIED_IN_SOURCE</code>。
                </p>
              </div>
            </div>

            <div class="agent-bento-light" style="padding:12px 18px;">
              <div class="mono" style="font-size:9.5px;color:var(--accent-2);font-weight:700;margin-bottom:6px;">LIVE 15-CASE FAITHFULNESS EVAL（GEMINI-3.5-FLASH-LITE）</div>
              ${brieflens.evalMetrics
                .map(
                  (em) => `
                <div class="agent-eval-bar-row" style="margin-bottom:7px;">
                  <span style="color:var(--ink);font-weight:600;font-size:11.2px;">${em.label}</span>
                  <div class="agent-bar-tracks">
                    <div class="agent-bar-track light"><div class="agent-bar-fill-base" style="width:${Math.max(4, em.base)}%;"></div></div>
                    <div class="agent-bar-track light"><div class="agent-bar-fill-blue" style="width:${em.wf}%;"></div></div>
                  </div>
                  <span class="mono tnum" style="text-align:right;color:var(--accent-2);font-weight:700;">${em.wf}%</span>
                </div>`
                )
                .join('')}
            </div>
          </div>

          <div style="display:flex;flex-direction:column;justify-content:space-between;gap:12px;min-width:0;">
            <div class="agent-bento-light">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span class="mono" style="font-size:9.5px;color:var(--accent-2);font-weight:700;">CURATED ENGLISH REPORT CORPUS · 三大行业精选范本</span>
                <span class="agent-cite-tag">支持拖拽导入 + MD 导出</span>
              </div>
              <div style="display:flex;flex-direction:column;gap:9px;margin-top:4px;">
                ${brieflens.reports
                  .map(
                    (rep, i) => `
                  <div style="background:var(--bg);border:1px solid var(--border);border-radius:11px;padding:10px 13px;">
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:3px;">
                      <span class="mono" style="font-size:9px;color:var(--accent-2);font-weight:700;">0${i + 1} · ${rep.tag}</span>
                      <span class="agent-cite-tag">[P01-§1] → [P02-§3]</span>
                    </div>
                    <div style="font-weight:700;font-size:12.6px;color:var(--ink);margin-bottom:3px;">${rep.title}</div>
                    <p class="s-text" style="font-size:11.5px;line-height:1.45;">${rep.note}</p>
                  </div>`
                  )
                  .join('')}
              </div>
            </div>

            <div class="callout-bar" style="border-left-color:var(--accent-2);padding:12px 16px;">
              <div class="mono" style="font-size:9.5px;color:var(--accent-2);font-weight:700;margin-bottom:4px;">INTERACTIVE GROUNDING UX · 点击溯源与零幻觉体验</div>
              <p class="s-text" style="font-size:12px;line-height:1.54;color:var(--ink);">
                在线工作台采用双栏对照交互：点击右侧任意蓝色 <code>[P02-§1]</code> 引用标签，左侧英文原文自动平滑滚动并高亮对应实证段落；面对“昆士兰 Q4 净利润率 / 小红书欧洲月活 / 代理商佣金率”等原文缺失陷阱题，实测 <strong>100% 触发结构化拒答护栏</strong>。
              </p>
            </div>
          </div>
        </div>
      </div>

      ${slideFooter(14, 'CASE 06 · BRIEFLENS AI GROUNDED RAG')}
    </section>

    <!-- P15 LOCAL PRACTICE & RESEARCH (ASYMMETRIC PHOTO + SIDEBAR SPREAD) -->
    <section class="slide" data-slide="15">
      <header class="s-head">
        <div class="s-head-left">
          <div class="kicker">07 · SELECTED LOCAL PRACTICE &amp; RESEARCH</div>
          <h2 class="s-title">本土采编实战、小红书平台研究与跨文化经历</h2>
        </div>
        <span class="s-head-meta">与简历 100% 闭环对齐 · EDITORIAL &amp; RESEARCH</span>
      </header>

      <div class="s-body">
        <div class="p12-grid">
          <!-- Col 1: Wenzhou Daily -->
          <article class="practice-col">
            <div>
              <img class="editorial-photo" src="assets/images/folio/09-wenzhou.jpg" alt="Newsroom Editorial Practice" style="height:184px;object-position:center 45%;margin-bottom:12px;" />
              <div class="kicker">${trackRecord.items[0].badge}</div>
              <div style="font-family:var(--font-editorial-display);font-size:21px;font-weight:400;margin:5px 0 3px;">${trackRecord.items[0].org}</div>
              <div style="font-size:11.8px;color:var(--accent);font-weight:600;margin-bottom:10px;">${trackRecord.items[0].role}</div>
              <ul class="practice-list">
                ${trackRecord.items[0].highlights.map((h) => `<li>${h}</li>`).join('')}
              </ul>
            </div>
            <div class="practice-takeaway">${trackRecord.items[0].slotNote}</div>
          </article>

          <!-- Col 2: Xiaohongshu Research -->
          <article class="practice-col">
            <div>
              <img class="editorial-photo" src="assets/images/folio/08-xiaohongshu.jpg" alt="Xiaohongshu Qualitative Platform Research" style="height:184px;object-position:center 30%;margin-bottom:12px;" />
              <div class="kicker">${trackRecord.items[1].badge}</div>
              <div style="font-family:var(--font-editorial-display);font-size:21px;font-weight:400;margin:5px 0 3px;">${trackRecord.items[1].org}</div>
              <div style="font-size:11.2px;color:var(--accent);font-weight:600;margin-bottom:10px;line-height:1.35;">${trackRecord.items[1].role}</div>
              <ul class="practice-list">
                ${trackRecord.items[1].highlights.map((h) => `<li>${h}</li>`).join('')}
              </ul>
            </div>
            <div class="practice-takeaway">${trackRecord.items[1].slotNote}</div>
          </article>

          <!-- Col 3: Exchange & Toolkit Sidebar -->
          <aside class="practice-sidebar">
            <div>
              <div class="kicker">${trackRecord.items[2].badge}</div>
              <div style="font-family:var(--font-editorial-display);font-size:21px;font-weight:400;margin:6px 0 4px;">${trackRecord.items[2].org}</div>
              <div style="font-size:11.8px;color:var(--accent);font-weight:600;margin-bottom:14px;">${trackRecord.items[2].role}</div>
              <ul class="practice-list" style="gap:11px;">
                ${trackRecord.items[2].highlights.map((h) => `<li>${h}</li>`).join('')}
              </ul>
            </div>
            <div class="practice-takeaway" style="border-top-color:rgba(21,21,19,0.2);">${trackRecord.items[2].slotNote}</div>
          </aside>
        </div>
      </div>

      ${slideFooter(15, 'SELECTED PRACTICE & RESEARCH')}
    </section>

    <!-- P16 BACK COVER -->
    <section class="slide" data-slide="16">
      <div class="cover-topbar">
        <span>THANK YOU FOR READING · 感谢审阅</span>
        <span>COLOPHON &amp; INTERACTIVE ECOSYSTEM</span>
        <span>WENJUN XU · 2026</span>
      </div>

      <div class="p13-grid">
        <div>
          <h2 style="font-family:var(--font-editorial-display);font-size:50px;font-weight:700;line-height:1.15;letter-spacing:-0.02em;">
            期待与您一起，<br />做出有策略、有温度的<br />AI 时代品牌好内容。
          </h2>
          <div style="font-family:var(--font-quote);font-style:italic;font-size:25px;color:var(--accent-2);margin-top:8px;">
            Strategy with Craft, Engineered as Live Agent Systems.
          </div>
          <p style="font-size:14px;color:var(--ink-secondary);margin-top:14px;max-width:580px;line-height:1.68;">
            本作品集配套<strong>全链路在线互动体验站</strong>，扫码或点击直达：播放 4 支 AI 影视配乐成片、实时测算 BYD 省油账单，并现场体验 <strong>BrandPulse AI 危机沙盘</strong> 与 <strong>BriefLens AI 英文研报溯源工作台</strong>。
          </p>

          <div class="qr-folio-card" style="border-radius:16px;background:var(--surface);border-color:var(--border);box-shadow:var(--shadow-card);">
            <img src="${profile.qrImage}" alt="Interactive Folio QR Code" />
            <div>
              <div class="kicker" style="margin-bottom:4px;color:var(--accent-2);">ONLINE INTERACTIVE FOLIO &amp; AGENT STUDIO · 扫码直达</div>
              <a href="${profile.folioUrl}" target="_blank" class="mono" style="font-size:13.5px;font-weight:600;color:var(--ink);text-decoration:underline;text-underline-position:from-font;text-underline-offset:4px;">
                ${profile.folioUrl}
              </a>
              <div style="font-size:11.8px;color:var(--ink-muted);margin-top:5px;">
                免下载体验 4 支 AI 配乐原片 · BYD 计算器 · BrandPulse AI &amp; BriefLens AI 双工作台
              </div>
            </div>
          </div>
        </div>

        <div style="border-left:1px solid var(--border);padding-left:40px;">
          <div class="kicker" style="margin-bottom:12px;">CONTACT &amp; AVAILABILITY</div>
          <div class="dossier-list">
            <div class="dossier-row"><span class="dossier-key">CANDIDATE</span><strong class="dossier-val">${profile.nameCn} · ${profile.nameEn}</strong></div>
            <div class="dossier-row"><span class="dossier-key">TARGET</span><span class="dossier-val">4A / 品牌市场部 · AI 应用策略与产品实习</span></div>
            <div class="dossier-row"><span class="dossier-key">SCHEDULE</span><strong class="dossier-val">${profile.availability}</strong></div>
            <div class="dossier-row"><span class="dossier-key">PHONE</span><strong class="dossier-val mono tnum">${DISPLAY_PHONE_NOTE}</strong></div>
            <div class="dossier-row"><span class="dossier-key">EMAIL</span><a href="mailto:${profile.email}" class="dossier-val mono" style="font-weight:700;color:var(--ink);text-decoration:none;">${profile.email}</a></div>
            <div class="dossier-row"><span class="dossier-key">AGENT STUDIO</span><a href="${profile.agentHubUrl}" target="_blank" class="dossier-val mono" style="font-weight:600;color:var(--accent-2);text-decoration:underline;">apps/ (BrandPulse · BriefLens) ↗</a></div>
            <div class="dossier-row"><span class="dossier-key">MASTER PLAN</span><span class="dossier-val">${profile.gradPlan}</span></div>
          </div>
        </div>
      </div>

      ${slideFooter(16, 'CONTACT & AVAILABILITY')}
    </section>
  `;
}

const deckRoot = document.getElementById('deckRoot');
deckRoot.innerHTML = buildDeckSlides();

// Wrap each 1440×810 slide in a fixed-ratio responsive stage wrapper
const rawSlides = [...deckRoot.querySelectorAll('.slide')];
const stageWraps = rawSlides.map((slide) => {
  const wrap = document.createElement('div');
  wrap.className = 'slide-stage-wrap';
  slide.parentNode.insertBefore(wrap, slide);
  wrap.appendChild(slide);
  return wrap;
});

/* ===== UNIFORM 16:9 VIEWPORT SCALING ===== */
const counterEl = document.getElementById('slideCounter');
const progressBarEl = document.getElementById('presentProgressBar');
const modeToggleBtn = document.getElementById('modeToggleBtn');
let activeIdx = 0;
let presentMode = false;

function computeStageScale() {
  if (IS_PDF_EXPORT) {
    document.documentElement.style.setProperty('--slide-scale', '1');
    return;
  }
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  let scale;
  if (presentMode) {
    scale = Math.min((vw - 32) / 1440, (vh - 112) / 810);
  } else if (vw <= 820) {
    scale = (vw - 16) / 1440;
  } else {
    // Fit comfortably inside desktop/laptop viewport both horizontally & vertically
    scale = Math.min(1, (vw - 64) / 1440, (vh - 88) / 810);
  }
  scale = Math.max(0.2, Math.min(1.08, scale));
  document.documentElement.style.setProperty('--slide-scale', scale.toFixed(4));
}

function updateCounter(idx) {
  activeIdx = Math.max(0, Math.min(stageWraps.length - 1, idx));
  if (counterEl) {
    counterEl.textContent = `${String(activeIdx + 1).padStart(2, '0')} / ${stageWraps.length}`;
  }
  if (progressBarEl) {
    progressBarEl.style.width = `${(((activeIdx + 1) / stageWraps.length) * 100).toFixed(2)}%`;
  }
  stageWraps.forEach((w, i) => w.classList.toggle('is-active', i === activeIdx));
}

function goToSlide(idx, instant = false) {
  updateCounter(idx);
  if (!presentMode) {
    stageWraps[activeIdx]?.scrollIntoView({ behavior: instant ? 'auto' : 'smooth', block: 'center' });
  }
}

function setPresentMode(enable) {
  presentMode = Boolean(enable);
  document.body.classList.toggle('present-mode', presentMode);
  if (modeToggleBtn) {
    modeToggleBtn.textContent = presentMode ? '连续浏览' : '单页放映';
  }
  computeStageScale();
  updateCounter(activeIdx);
  if (!presentMode) {
    stageWraps[activeIdx]?.scrollIntoView({ behavior: 'auto', block: 'center' });
  }
}

computeStageScale();
updateCounter(0);
window.addEventListener('resize', computeStageScale);

document.getElementById('prevSlideBtn')?.addEventListener('click', () => goToSlide(activeIdx - 1));
document.getElementById('nextSlideBtn')?.addEventListener('click', () => goToSlide(activeIdx + 1));
modeToggleBtn?.addEventListener('click', () => setPresentMode(!presentMode));

// Clickable TOC rows on P02
deckRoot.querySelectorAll('.toc-row[data-jump]').forEach((row) => {
  row.addEventListener('click', () => {
    const targetPage = Number(row.getAttribute('data-jump'));
    if (targetPage >= 1) goToSlide(targetPage - 1);
  });
});

// IntersectionObserver syncs slide counter during scroll mode
if ('IntersectionObserver' in window && !IS_PDF_EXPORT) {
  const observer = new IntersectionObserver(
    (entries) => {
      if (presentMode) return;
      const visible = entries.filter((en) => en.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]) {
        const idx = stageWraps.indexOf(visible[0].target);
        if (idx >= 0) updateCounter(idx);
      }
    },
    { threshold: [0.4, 0.7] }
  );
  stageWraps.forEach((w) => observer.observe(w));
}

/* ===== DARK CINEMA 4-CUE VIDEO PLAYER MODAL ===== */
const scoringModal = document.getElementById('scoringModal');
const scoringTabs = document.getElementById('scoringTabs');
const scoringVideo = document.getElementById('scoringVideo');
const scoringCueConcept = document.getElementById('scoringCueConcept');
const scoringStemList = document.getElementById('scoringStemList');
const scoringHitList = document.getElementById('scoringHitList');
let currentCueIdx = 0;

function loadCue(idx, autoplay = false) {
  const cues = D.scoring.cues;
  currentCueIdx = Math.max(0, Math.min(cues.length - 1, idx));
  const cue = cues[currentCueIdx];

  if (scoringTabs) {
    scoringTabs.innerHTML = cues
      .map(
        (c, i) => `
      <button type="button" class="cue-tab-btn ${i === currentCueIdx ? 'is-active' : ''}" data-tab-cue="${i}">
        ${c.code} · ${c.title.split('—')[0].split(':')[0].trim()} (${c.stemsCount} Stems)
      </button>`
      )
      .join('');
    scoringTabs.querySelectorAll('[data-tab-cue]').forEach((btn) => {
      btn.addEventListener('click', () => loadCue(Number(btn.getAttribute('data-tab-cue')), true));
    });
  }

  if (scoringVideo) {
    scoringVideo.poster = cue.poster;
    scoringVideo.src = cue.video;
    scoringVideo.load();
    if (autoplay) {
      scoringVideo.play().catch(() => {});
    }
  }
  if (scoringCueConcept) {
    scoringCueConcept.innerHTML = `<strong style="color:var(--cinema-ink);">${cue.title}</strong> · ${cue.genre} — ${cue.concept}`;
  }
  if (scoringStemList) {
    scoringStemList.innerHTML = cue.stems.map((st) => `<span class="stem-chip">${st}</span>`).join('');
  }
  if (scoringHitList) {
    scoringHitList.innerHTML = cue.hits
      .map(
        (h) => `
      <button type="button" class="hit-jump-btn ${h.highlight ? 'is-highlight' : ''}" data-seek="${h.sec}">
        <span class="hit-jump-time">${h.t}</span>
        <span>${h.note}</span>
      </button>`
      )
      .join('');
    scoringHitList.querySelectorAll('[data-seek]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!scoringVideo) return;
        scoringVideo.currentTime = Number(btn.getAttribute('data-seek')) || 0;
        scoringVideo.play().catch(() => {});
      });
    });
  }
}

function openScoringModal(cueIdx = 0) {
  if (!scoringModal) return;
  scoringModal.hidden = false;
  loadCue(cueIdx, false);
}

function closeModals() {
  if (scoringModal && !scoringModal.hidden) {
    scoringModal.hidden = true;
    scoringVideo?.pause();
  }
  if (calcModal && !calcModal.hidden) {
    calcModal.hidden = true;
  }
}

document.getElementById('openScoringBtn')?.addEventListener('click', () => openScoringModal(0));
deckRoot.querySelectorAll('[data-cue-idx]').forEach((card) => {
  card.addEventListener('click', () => openScoringModal(Number(card.getAttribute('data-cue-idx'))));
});
deckRoot.querySelectorAll('[data-open-scoring]').forEach((link) => {
  link.addEventListener('click', (e) => {
    if (IS_PDF_EXPORT) return;
    e.preventDefault();
    openScoringModal(Number(link.getAttribute('data-open-scoring')) || 0);
  });
});

/* ===== BYD 3-YEAR SAVINGS CALCULATOR MODAL ===== */
const calcModal = document.getElementById('calcModal');
const calcKmInput = document.getElementById('calcKmInput');
const calcFuelInput = document.getElementById('calcFuelInput');
const calcKmVal = document.getElementById('calcKmVal');
const calcFuelVal = document.getElementById('calcFuelVal');
const calcOutSave3 = document.getElementById('calcOutSave3');
const calcOutCo2 = document.getElementById('calcOutCo2');
const calcOutWeekly = document.getElementById('calcOutWeekly');

function updateByCalculator() {
  const km = Number(calcKmInput?.value || 320);
  const fuelPrice = Number(calcFuelInput?.value || 2.19);
  const weeks3yr = 156;
  const totalKm = km * weeks3yr;
  const petrolCost = (totalKm / 100) * 8.2 * fuelPrice;
  const evCost = (totalKm / 100) * 15.4 * 0.30;
  const save3 = Math.max(0, Math.round(petrolCost - evCost));
  const weekly = (save3 / weeks3yr).toFixed(1);
  const co2Tons = ((totalKm * 0.196) / 1000).toFixed(1);

  if (calcKmVal) calcKmVal.textContent = `${km} km / wk`;
  if (calcFuelVal) calcFuelVal.textContent = `AUD $${fuelPrice.toFixed(2)} / L`;
  if (calcOutSave3) calcOutSave3.textContent = `AUD $${save3.toLocaleString('en-US')}`;
  if (calcOutCo2) calcOutCo2.textContent = `${co2Tons} t`;
  if (calcOutWeekly) calcOutWeekly.textContent = `$${weekly} / wk`;
}

calcKmInput?.addEventListener('input', updateByCalculator);
calcFuelInput?.addEventListener('input', updateByCalculator);
updateByCalculator();

deckRoot.querySelectorAll('[data-open-calc]').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (calcModal) calcModal.hidden = false;
  });
});

// Close modal on button or backdrop click
document.querySelectorAll('[data-close-modal]').forEach((btn) => btn.addEventListener('click', closeModals));
[scoringModal, calcModal].forEach((backdrop) => {
  backdrop?.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModals();
  });
});

// Keyboard shortcuts (slides + modals + presentation mode)
window.addEventListener('keydown', (e) => {
  const anyModalOpen = (scoringModal && !scoringModal.hidden) || (calcModal && !calcModal.hidden);
  if (e.key === 'Escape') {
    if (anyModalOpen) {
      closeModals();
      return;
    }
    if (presentMode) {
      setPresentMode(false);
      return;
    }
  }
  if (anyModalOpen) return;

  if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'PageDown' || (presentMode && e.key === ' ')) {
    e.preventDefault();
    goToSlide(activeIdx + 1);
  } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp') {
    e.preventDefault();
    goToSlide(activeIdx - 1);
  } else if (e.key.toLowerCase() === 'f' && !e.metaKey && !e.ctrlKey) {
    setPresentMode(!presentMode);
  }
});

// Touch swipe navigation in Presentation Mode
let touchStartX = 0;
window.addEventListener(
  'touchstart',
  (e) => {
    touchStartX = e.touches[0]?.clientX || 0;
  },
  { passive: true }
);
window.addEventListener(
  'touchend',
  (e) => {
    if (!presentMode) return;
    const dx = (e.changedTouches[0]?.clientX || 0) - touchStartX;
    if (Math.abs(dx) > 48) {
      goToSlide(activeIdx + (dx < 0 ? 1 : -1));
    }
  },
  { passive: true }
);

// Deep-link handling (e.g. https://orpheusss.github.io/#case-scoring from PDF P07!)
function handleInitialHash() {
  if (IS_PDF_EXPORT) return;
  const h = window.location.hash.toLowerCase();
  if (h === '#case-scoring') {
    goToSlide(6, true);
    setTimeout(() => openScoringModal(0), 220);
  } else if (h === '#case-byd') {
    goToSlide(2, true);
  } else if (h === '#case-nab') {
    goToSlide(8, true);
  } else if (h === '#case-crisis') {
    goToSlide(10, true);
  } else if (h === '#case-brandpulse') {
    goToSlide(11, true);
  } else if (h === '#case-brieflens') {
    goToSlide(13, true);
  } else if (h === '#track-record') {
    goToSlide(14, true);
  }
}
handleInitialHash();

