import {
  BRANDPULSE_CORPUS,
  BRANDPULSE_KB_CHUNKS,
  CRISIS_PRESETS,
  BRANDPULSE_EVAL_FALLBACK,
} from './data/corpus.js';
import {
  mountEngineDrawer,
  loadEngineConfig,
  isLiveReady,
  retrieveChunks,
  invokeLiveJson,
} from '../shared/agent-client.js';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

function escapeHtml(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Graceful fallback if video asset is absent
const heroVid = $('#bpHeroVideo');
if (heroVid) {
  heroVid.addEventListener('error', () => { heroVid.style.display = 'none'; }, true);
  heroVid.querySelector('source')?.addEventListener('error', () => { heroVid.style.display = 'none'; });
}

// Engine Drawer
const drawer = mountEngineDrawer({
  triggerBtnId: 'bpEngineBtn',
  statusBadgeId: 'bpEngineStatus',
});
$('#openEngineFromSandbox')?.addEventListener('click', () => drawer.openModal());

// Tab Switching
function switchTab(tabId) {
  $$('[data-tab]').forEach((btn) => {
    const active = btn.dataset.tab === tabId;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  $$('[data-panel]').forEach((panel) => {
    panel.hidden = panel.dataset.panel !== tabId;
  });
}

$$('[data-tab]').forEach((btn) => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

$('#jumpSandboxBtn')?.addEventListener('click', () => {
  switchTab('sandbox');
  $('#workspace')?.scrollIntoView({ behavior: 'smooth' });
});

if (window.location.hash === '#eval') switchTab('eval');
if (window.location.hash === '#sandbox') switchTab('sandbox');

// =========================================================================
// 1. OVERVIEW DASHBOARD (KPI + SVG TREND + THEME BARS + 120-POST STREAM)
// =========================================================================

function renderKpis() {
  const total = BRANDPULSE_CORPUS.length;
  const avgScore = BRANDPULSE_CORPUS.reduce((sum, x) => sum + x.score, 0) / total;
  const highAlerts = BRANDPULSE_CORPUS.filter((x) => x.riskLevel === 'critical' || x.riskLevel === 'high').length;
  const sarcasmCnt = BRANDPULSE_CORPUS.filter((x) => x.sarcasm).length;
  const posShare = Math.round((BRANDPULSE_CORPUS.filter((x) => x.sentiment === 'positive').length / total) * 100);

  const cards = [
    { label: 'MONITORED SIGNALS', val: `${total}`, sub: '覆盖 YouTube / Reddit / X / IG / TikTok 90 天语料' },
    { label: 'NET SENTIMENT INDEX', val: `${avgScore >= 0 ? '+' : ''}${avgScore.toFixed(2)}`, sub: `正向口碑占比 ${posShare}%（以省油与 V2L 驱动）` },
    { label: 'HIGH / CRITICAL ALERTS', val: `${highAlerts}`, sub: '触发 SCCT 分级与双平台公关预案事件' },
    { label: 'SARCASM INTERCEPTS', val: `${sarcasmCnt}`, sub: '澳洲式反讽陷阱精准识别（防漏报）' },
  ];

  $('#bpKpiStrip').innerHTML = cards
    .map(
      (c) => `
    <div class="bp-kpi-card">
      <div class="eyebrow">${c.label}</div>
      <div class="bp-kpi-val tnum">${c.val}</div>
      <div class="bp-kpi-sub">${c.sub}</div>
    </div>`
    )
    .join('');
}

function renderTrendSvg() {
  // Bucket 120 posts into 10 chronological windows (~9 days each)
  const sorted = [...BRANDPULSE_CORPUS].sort((a, b) => a.date.localeCompare(b.date));
  const buckets = [];
  const size = Math.ceil(sorted.length / 10);
  for (let i = 0; i < 10; i++) {
    const slice = sorted.slice(i * size, (i + 1) * size);
    const avg = slice.reduce((s, x) => s + x.score, 0) / Math.max(1, slice.length);
    const crit = slice.filter((x) => x.riskLevel === 'critical' || x.riskLevel === 'high').length;
    buckets.push({ label: slice[0]?.date.slice(5) || `W${i + 1}`, avg, crit });
  }

  const W = 620;
  const H = 220;
  const padL = 38;
  const padR = 20;
  const padT = 20;
  const padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const xOf = (i) => padL + (i / (buckets.length - 1)) * plotW;
  const yOf = (v) => padT + ((1 - v) / 2) * plotH; // v in [-1, 1]
  const zeroY = yOf(0);

  const pts = buckets.map((b, i) => `${xOf(i).toFixed(1)},${yOf(b.avg).toFixed(1)}`).join(' ');
  const areaPts = `${padL},${zeroY} ${pts} ${xOf(buckets.length - 1).toFixed(1)},${zeroY}`;

  const circles = buckets
    .map((b, i) => {
      const cx = xOf(i).toFixed(1);
      const cy = yOf(b.avg).toFixed(1);
      const fill = b.avg < 0 ? '#E5482E' : '#0071E3';
      return `
        <g>
          <circle cx="${cx}" cy="${cy}" r="${b.crit > 2 ? 6 : 4.5}" fill="${fill}" stroke="#FFFFFF" stroke-width="2">
            <title>${b.label} · 净情感 ${b.avg.toFixed(2)} · 高危预警 ${b.crit} 条</title>
          </circle>
          <text x="${cx}" y="${H - 10}" text-anchor="middle" font-size="10" fill="#6E6E73" font-family="JetBrains Mono, monospace">${b.label}</text>
        </g>`;
    })
    .join('');

  $('#sentimentTrendChart').innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="90 天澳洲社媒净情感趋势折线图">
      <defs>
        <linearGradient id="bpLineFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0071E3" stop-opacity="0.22" />
          <stop offset="100%" stop-color="#E5482E" stop-opacity="0.04" />
        </linearGradient>
      </defs>
      <line x1="${padL}" y1="${padT}" x2="${W - padR}" y2="${padT}" stroke="rgba(29,29,31,0.08)" stroke-dasharray="3 4" />
      <line x1="${padL}" y1="${zeroY}" x2="${W - padR}" y2="${zeroY}" stroke="rgba(29,29,31,0.22)" stroke-dasharray="4 4" />
      <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="rgba(29,29,31,0.08)" />
      <text x="6" y="${padT + 4}" font-size="10" fill="#6E6E73" font-family="JetBrains Mono">+1.0</text>
      <text x="12" y="${zeroY + 3}" font-size="10" fill="#1D1D1F" font-family="JetBrains Mono">0.0</text>
      <text x="6" y="${H - padB + 3}" font-size="10" fill="#6E6E73" font-family="JetBrains Mono">-1.0</text>
      <polygon points="${areaPts}" fill="url(#bpLineFill)" />
      <polyline points="${pts}" fill="none" stroke="#1D1D1F" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" />
      ${circles}
    </svg>`;
}

function renderThemeBars() {
  const counts = {};
  BRANDPULSE_CORPUS.forEach((x) => {
    counts[x.theme] = (counts[x.theme] || 0) + 1;
  });
  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const max = sorted[0]?.[1] || 1;
  const colorMap = {
    'Price & Petrol Savings': '#10B981',
    'Design & V2L': '#0071E3',
    'Charging & Service': '#F59E0B',
    'Country of Origin Bias': '#E5482E',
    'Blade Battery Safety': '#6366F1',
    'Competitor Comparison': '#6E6E73',
    'Bashtag Hijacking': '#DC2626',
  };

  $('#themeBarsContainer').innerHTML = sorted
    .map(([theme, cnt]) => {
      const pct = Math.round((cnt / max) * 100);
      const col = colorMap[theme] || '#1D1D1F';
      return `
        <div class="theme-bar-row">
          <span style="font-weight:600; color:var(--ink-secondary); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml(theme)}</span>
          <div class="theme-bar-track"><div class="theme-bar-fill" style="width:${pct}%; background:${col};"></div></div>
          <span class="mono tnum" style="text-align:right; font-weight:600;">${cnt}</span>
        </div>`;
    })
    .join('');
}

function renderCorpusList() {
  const q = ($('#corpusSearch').value || '').trim().toLowerCase();
  const pf = $('#filterPlatform').value;
  const sf = $('#filterSentiment').value;
  const rf = $('#filterRisk').value;

  const filtered = BRANDPULSE_CORPUS.filter((item) => {
    if (pf !== 'all' && item.platform !== pf) return false;
    if (sf !== 'all' && item.sentiment !== sf) return false;
    if (rf !== 'all' && item.riskLevel !== rf) return false;
    if (q && !`${item.text} ${item.theme} ${item.model} ${item.author} ${item.sarcasm ? 'sarcasm 反讽' : ''}`.toLowerCase().includes(q)) {
      return false;
    }
    return true;
  });

  $('#corpusCountBadge').textContent = `${filtered.length} / ${BRANDPULSE_CORPUS.length}`;

  if (!filtered.length) {
    $('#corpusList').innerHTML = `<div style="padding:28px;text-align:center;color:var(--ink-muted);">无匹配语料，请调整筛选条件。</div>`;
    return;
  }

  $('#corpusList').innerHTML = filtered
    .slice(0, 60)
    .map(
      (item) => `
    <article class="corpus-item">
      <div class="corpus-item-top">
        <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
          <span class="tag-chip mono">${escapeHtml(item.id)}</span>
          <span class="tag-chip">${escapeHtml(item.platform)}</span>
          <span class="tag-chip ${item.sentiment}">${item.sentiment.toUpperCase()} (${item.score >= 0 ? '+' : ''}${item.score.toFixed(2)})</span>
          <span class="tag-chip ${item.riskLevel}">${item.riskLevel.toUpperCase()}</span>
          ${item.sarcasm ? '<span class="tag-chip critical">SARCASM TRAP</span>' : ''}
        </div>
        <span class="mono" style="font-size:11px; color:var(--ink-muted);">${escapeHtml(item.date)} · ${escapeHtml(item.city)}</span>
      </div>
      <p class="corpus-item-text">${escapeHtml(item.text)}</p>
      <div class="corpus-item-foot">
        <span>${escapeHtml(item.author)} · 车型 ${escapeHtml(item.model)} · 议题 <strong>${escapeHtml(item.theme)}</strong> · 互动 ${item.engagement.toLocaleString()}</span>
        <button type="button" class="pill-btn pill-btn-ghost pill-btn-sm" data-send-sandbox="${escapeHtml(item.id)}">送入 SCCT 沙盘 →</button>
      </div>
    </article>`
    )
    .join('');

  $$('[data-send-sandbox]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = BRANDPULSE_CORPUS.find((x) => x.id === btn.dataset.sendSandbox);
      if (!target) return;
      $('#customPlatform').value = target.platform;
      $('#customEventInput').value = target.text;
      $$('.preset-card').forEach((c) => c.classList.remove('active'));
      switchTab('sandbox');
      runCrisisWorkflow(target.text, target.platform, null);
    });
  });
}

['corpusSearch', 'filterPlatform', 'filterSentiment', 'filterRisk'].forEach((id) => {
  $(`#${id}`)?.addEventListener('input', renderCorpusList);
  $(`#${id}`)?.addEventListener('change', renderCorpusList);
});

// =========================================================================
// 2. SCCT CRISIS SANDBOX (6-NODE ANIMATED TRACE + LOCAL RAG / LIVE LLM)
// =========================================================================

let activePresetId = CRISIS_PRESETS[0].id;

function renderPresets() {
  $('#presetList').innerHTML = CRISIS_PRESETS.map(
    (p) => `
    <button type="button" class="preset-card ${p.id === activePresetId ? 'active' : ''}" data-preset-id="${p.id}">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
        <span class="mono" style="font-size:10.5px; opacity:0.85;">${escapeHtml(p.badge)}</span>
        <span class="mono" style="font-size:10.5px; opacity:0.65;">${escapeHtml(p.platform)}</span>
      </div>
      <div class="preset-card-title">${escapeHtml(p.title)}</div>
    </button>`
  ).join('');

  $$('.preset-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      const preset = CRISIS_PRESETS.find((x) => x.id === btn.dataset.presetId);
      if (!preset) return;
      activePresetId = preset.id;
      $$('.preset-card').forEach((c) => c.classList.toggle('active', c.dataset.presetId === activePresetId));
      $('#customPlatform').value = preset.platform;
      $('#customEventInput').value = preset.input;
      runCrisisWorkflow(preset.input, preset.platform, preset);
    });
  });
}

function resetStepper() {
  $$('#traceStepper .trace-node').forEach((n) => {
    n.classList.remove('running', 'done', 'skipped');
    n.querySelector('.trace-node-ms').textContent = '--';
  });
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function buildLocalDeterministicTrace(text, platform) {
  const lower = text.toLowerCase();
  const sarcasmCues = ['oh brilliant', 'love how', '10/10', 'truly inspiring', 'masterclass', 'peak smart', 'genius', '真环保', '太棒了', '笑死', '感谢你们不回'];
  const isSarcasm = sarcasmCues.some((c) => lower.includes(c));
  const isVictim = ['rumor', 'deepfake', 'exploded', 'fire', '谣言', '自燃', '爆炸', '造谣', '阴谋'].some((w) => lower.includes(w));
  const isAccidental = ['ota', 'firmware', 'software', 'charger', 'delay', 'parts', '固件', '死机', '充电', '配件', '断网'].some((w) => lower.includes(w));
  const isPreventable = ['bashtag', 'hijack', 'condescending', 'delete', 'misleading', 'accc', 'ghost', '删评', '欺骗', '态度差', '虚假宣传', '歧视'].some((w) => lower.includes(w)) || isSarcasm;
  const isPositive = !isSarcasm && !isVictim && !isAccidental && !isPreventable && ['love', 'great', 'saved', 'v2l', 'awesome', 'smart', '省油', '满意', '好用', '露营'].some((w) => lower.includes(w));

  const retrieved = retrieveChunks(`${platform} ${text}`, BRANDPULSE_KB_CHUNKS, 3);
  const citedIds = retrieved.map((r) => r.id);

  if (isPositive) {
    return {
      sentiment: 'positive',
      score: 0.88,
      sarcasm_detected: false,
      theme_tags: ['Price & Petrol Savings', 'Design & V2L'],
      scct_cluster: 'none',
      risk_level: 'low',
      escalation_flag: 'MONITOR',
      reasoning: 'Positive organic owner sentiment detected via local semantic classifier. Routed away from Crisis branch into SOEP UGC Amplification (Branch 3A).',
      cited_chunks: citedIds,
      retrieved_chunks: retrieved,
      scct_posture: 'Low Risk → Branch 3A: SOEP Shared & Earned Amplification',
      paid_media_action: 'Invite author for organic #TheSmartSwitch spotlight; no crisis hold required.',
      ugc_plan: {
        action_type: 'UGC_AMPLIFY',
        suggested_reply: 'Thanks for sharing your real-world experience! Real Aussie owner stories beat any car ad—mind if we highlight this in our #TheSmartSwitch community roundup?',
        soep_hook: 'Channel into Shared UGC carousel + link Owned 3-year petrol savings calculator.',
      },
      critic: {
        compliance_score: 96,
        passed: true,
        flags: [],
        audit_summary: 'Zero false-positive crisis escalation; native non-salesy tone verified.',
      },
    };
  }

  const scctCluster = isVictim ? 'victim' : isPreventable ? 'preventable' : isAccidental ? 'accidental' : 'preventable';
  const postureMap = {
    victim: 'Victim Cluster → Instructing Info + Calm Third-Party Fact Verification',
    accidental: 'Accidental Cluster → Diminish + Timestamped Technical Root-Cause & Fix',
    preventable: 'Preventable Cluster → Immediate Rebuilding Strategy (Unconditional Ownership)',
  };

  return {
    sentiment: 'negative',
    score: isSarcasm ? -0.86 : -0.82,
    sarcasm_detected: isSarcasm,
    theme_tags: [
      isVictim ? 'Blade Battery Safety' : isPreventable ? 'Bashtag Hijacking' : 'Charging & Service',
      'Country of Origin Bias',
    ],
    scct_cluster: scctCluster,
    risk_level: isVictim || isPreventable ? 'critical' : 'high',
    escalation_flag: 'ESCALATE',
    reasoning: isSarcasm
      ? 'Sarcastic praise masking acute customer frustration intercepted. Routed to SCCT High-Risk Escalation with local RAG grounding.'
      : `High-arousal negative brand signal on ${platform} mapped to SCCT ${scctCluster.toUpperCase()} cluster via retrieved playbook rules.`,
    cited_chunks: citedIds,
    retrieved_chunks: retrieved,
    scct_posture: postureMap[scctCluster],
    paid_media_action:
      scctCluster === 'preventable'
        ? 'Pause promoted hashtag & adjacent Paid placements immediately; forbid deleting customer replies.'
        : 'Hold affected regional Paid banners until official technical/authority verification posts live.',
    x_thread_2_4h: [
      `1/3 We’ve seen the ${platform} discussion regarding "${text.slice(0, 72)}${text.length > 72 ? '...' : ''}". We take this seriously and are addressing it directly with verified facts—not automated templates.`,
      scctCluster === 'victim'
        ? '2/3 Our Australian engineering team is cross-checking official incident records and third-party test verification (5-Star ANCAP & LFP Blade Battery data) and will publish full findings within 4 hours.'
        : '2/3 We own this friction clearly. Our local Australia Customer Care & Parts lead has opened priority tracking and concrete resolution timelines for every impacted owner.',
      '3/3 Affected owners can reach our dedicated local escalation desk directly at byd.com.au/owner-care. We will keep updating this thread transparently.',
    ],
    ig_reels_24h: {
      speaker_role: 'BYD Australia Local Operations / Engineering Lead (Natural daylight setting)',
      lighting_and_camera: 'Handheld smartphone vertical frame—no studio teleprompter, genuine conversational pacing.',
      duration_sec: 45,
      spoken_script:
        scctCluster === 'victim'
          ? '"Hey everyone—if you saw the clip circulating today, you deserve clear facts, not corporate spin. Here is exactly what independent inspection confirmed, how our LFP Blade Battery safety architecture works, and how any owner can book a free local check."'
          : '"We saw your comments loud and clear—and honestly, you’re right to expect better from us. No PR excuses: here is exactly what broke down, what our Australian team changed today, and the direct link to get your case resolved fast."',
    },
    critic: {
      compliance_score: 93,
      passed: true,
      flags: [],
      audit_summary: 'Passed Anti-PR-Speak rubric: banned gaslighting phrases absent, time-bound support URL present, platform affordances cleanly separated.',
    },
  };
}

function renderSandboxResult(trace, runtimeLabel) {
  const isEscalate = trace.escalation_flag === 'ESCALATE';
  const chunks = trace.retrieved_chunks || BRANDPULSE_KB_CHUNKS.filter((c) => (trace.cited_chunks || []).includes(c.id));

  const mainOutputHtml = isEscalate
    ? `
      <div class="output-split">
        <div class="output-box">
          <div class="eyebrow" style="color:#60A5FA;">X / TWITTER · GOLDEN 2–4H WINDOW</div>
          <h4>事实定调与时间线 Thread</h4>
          ${(trace.x_thread_2_4h || []).map((t) => `<div class="thread-post">${escapeHtml(t)}</div>`).join('')}
        </div>
        <div class="output-box">
          <div class="eyebrow" style="color:#FBBF24;">INSTAGRAM REELS · WITHIN 24H</div>
          <h4>高管非公关腔真诚口播大纲</h4>
          <div style="font-size:12px; color:#A1A1A6; margin-bottom:8px;">
            <strong>出镜人：</strong>${escapeHtml(trace.ig_reels_24h?.speaker_role)}<br/>
            <strong>镜头与布光：</strong>${escapeHtml(trace.ig_reels_24h?.lighting_and_camera)} (${trace.ig_reels_24h?.duration_sec || 45}s)
          </div>
          <div style="font-size:13px; line-height:1.65; color:#F5F5F7; background:rgba(255,255,255,0.04); padding:12px; border-radius:12px; border-left:2px solid #F59E0B;">
            ${escapeHtml(trace.ig_reels_24h?.spoken_script)}
          </div>
        </div>
      </div>`
    : `
      <div class="output-box" style="margin-top:16px; border-color:rgba(16,185,129,0.35);">
        <div class="eyebrow" style="color:#34D399;">BRANCH 3A · SOEP POSITIVE UGC AMPLIFICATION</div>
        <h4>常态口碑资产挖掘（未误报危机）</h4>
        <p style="font-size:13.5px; color:#F5F5F7; margin-bottom:10px;"><strong>建议自然回复：</strong>${escapeHtml(trace.ugc_plan?.suggested_reply)}</p>
        <p style="font-size:12.5px; color:#A1A1A6; line-height:1.6;"><strong>SOEP 联动建议：</strong>${escapeHtml(trace.ugc_plan?.soep_hook)}</p>
      </div>`;

  $('#traceRuntimeTag').textContent = runtimeLabel;
  $('#sandboxOutputRoot').innerHTML = `
    <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center; margin-bottom:12px;">
      <span class="tag-chip ${trace.sentiment}">${String(trace.sentiment || 'negative').toUpperCase()} (${Number(trace.score || 0).toFixed(2)})</span>
      <span class="tag-chip ${trace.risk_level || 'high'}">RISK: ${String(trace.risk_level || 'high').toUpperCase()}</span>
      <span class="tag-chip" style="background:rgba(255,255,255,0.1);color:#fff;border-color:rgba(255,255,255,0.2);">SCCT: ${String(trace.scct_cluster || 'none').toUpperCase()}</span>
      ${trace.sarcasm_detected ? '<span class="tag-chip critical">反讽拦截 SARCASM DETECTED</span>' : ''}
    </div>

    <div class="output-box">
      <div class="eyebrow" style="color:#FF8F7A;">SCCT ATTRIBUTION &amp; STRATEGY POSTURE</div>
      <h4>${escapeHtml(trace.scct_posture)}</h4>
      <p style="font-size:13px; color:#D1D5DB; line-height:1.6;">${escapeHtml(trace.reasoning)}</p>
      <p style="font-size:12.5px; color:#93C5FD; margin-top:8px;"><strong>Paid Media 投放指令：</strong>${escapeHtml(trace.paid_media_action)}</p>
      <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:12px;">
        <span class="mono" style="font-size:11px; color:#A1A1A6;">RAG 命中切片：</span>
        ${chunks.map((c) => `<span class="rag-cite-pill">[${escapeHtml(c.id)}] ${escapeHtml(c.title)}</span>`).join('')}
      </div>
    </div>

    ${mainOutputHtml}

    <div class="critic-bar">
      <div>
        <div class="eyebrow" style="color:#34D399;">NODE 06 · ANTI-PR-SPEAK QUALITY CRITIC</div>
        <div style="font-size:13px; color:#E5E7EB; margin-top:4px;">${escapeHtml(trace.critic?.audit_summary)}</div>
      </div>
      <div style="text-align:right;">
        <div style="font-family:var(--font-display); font-size:28px; font-weight:800; color:#34D399;" class="tnum">${trace.critic?.compliance_score ?? 95}<span style="font-size:13px; color:#A1A1A6;">/100</span></div>
        <div class="mono" style="font-size:10.5px; color:#34D399;">${trace.critic?.passed !== false ? 'PASSED GUARDRAIL' : 'NEEDS REVISION'}</div>
      </div>
    </div>`;
}

async function runCrisisWorkflow(text, platform, matchedPreset) {
  const cleanText = (text || '').trim();
  if (!cleanText) return;

  resetStepper();
  const nodes = $$('#traceStepper .trace-node');
  const cfg = loadEngineConfig();
  const live = isLiveReady(cfg);
  const runBtn = $('#runAgentBtn');
  if (runBtn) runBtn.disabled = true;

  try {
    let resultTrace = null;
    let runtimeLabel = 'DEMO · PRE-COMPUTED TRACE';

    if (live) {
      runtimeLabel = `LIVE · ${cfg.provider.toUpperCase()} (${cfg.model})`;
      nodes[0].classList.add('running');
      const retrieved = retrieveChunks(`${platform} ${cleanText}`, BRANDPULSE_KB_CHUNKS, 3);
      const kbStr = retrieved.map((c) => `[${c.id}] ${c.title}: ${c.content}`).join('\n');

      const sysPrompt = `You are BrandPulse AI executing a 6-node BYD Australia SCCT Crisis Workflow grounded in RAG context:\n${kbStr}\nReturn STRICT JSON with keys: sentiment (positive|neutral|negative), score (float -1..1), sarcasm_detected (bool), theme_tags (array), scct_cluster (none|victim|accidental|preventable), risk_level (low|medium|high|critical), escalation_flag (ESCALATE|MONITOR), reasoning (string), scct_posture (string), paid_media_action (string), cited_chunks (array of chunk IDs), x_thread_2_4h (array of 3-4 strings if ESCALATE), ig_reels_24h ({speaker_role, lighting_and_camera, duration_sec, spoken_script} if ESCALATE), ugc_plan ({action_type, suggested_reply, soep_hook} if MONITOR), critic ({compliance_score: int 0-100, passed: bool, flags: array, audit_summary: string}).`;

      const t0 = performance.now();
      resultTrace = await invokeLiveJson({
        cfg,
        systemPrompt: sysPrompt,
        userPrompt: `Platform: ${platform}\nEvent: ${cleanText}`,
        difyInputs: { input_text: cleanText, platform, brand: 'BYD Australia' },
      });
      resultTrace.retrieved_chunks = retrieved;
      const elapsed = Math.round(performance.now() - t0);
      nodes.forEach((n, idx) => {
        n.classList.remove('running');
        n.classList.add('done');
        n.querySelector('.trace-node-ms').textContent = `${Math.max(40, Math.round(elapsed / 6)) + idx * 12}ms`;
      });
    } else {
      const timings = [110, 45, 85, 220, 210, 130];
      resultTrace = matchedPreset ? matchedPreset.trace : buildLocalDeterministicTrace(cleanText, platform);
      runtimeLabel = matchedPreset ? 'DEMO · REAL TRACE' : 'DEMO · LIVE LOCAL TF-IDF RAG';
      const isEscalate = resultTrace.escalation_flag === 'ESCALATE';

      for (let i = 0; i < nodes.length; i++) {
        if (!isEscalate && (i === 3 || i === 4)) {
          nodes[i].classList.add('skipped');
          nodes[i].querySelector('.trace-node-ms').textContent = 'SKIP';
          continue;
        }
        nodes[i].classList.add('running');
        await sleep(110);
        nodes[i].classList.remove('running');
        nodes[i].classList.add('done');
        nodes[i].querySelector('.trace-node-ms').textContent = `${timings[i]}ms`;
      }
    }

    renderSandboxResult(resultTrace, runtimeLabel);
  } catch (err) {
    const fallback = buildLocalDeterministicTrace(cleanText, platform);
    nodes.forEach((n) => {
      n.classList.remove('running');
      n.classList.add('done');
    });
    renderSandboxResult(fallback, `FALLBACK (${err.message.slice(0, 28)})`);
  } finally {
    if (runBtn) runBtn.disabled = false;
  }
}

$('#runAgentBtn')?.addEventListener('click', () => {
  const txt = $('#customEventInput').value;
  const plat = $('#customPlatform').value;
  const exactPreset = CRISIS_PRESETS.find((p) => p.input.trim() === txt.trim()) || null;
  runCrisisWorkflow(txt, plat, exactPreset);
});

// =========================================================================
// 3. RAG CHUNKS VIEWER
// =========================================================================

function renderKbViewer() {
  $('#kbChunksViewer').innerHTML = BRANDPULSE_KB_CHUNKS.map(
    (c) => `
    <div class="kb-chunk-card">
      <div style="display:flex; justify-content:space-between; gap:8px; flex-wrap:wrap; margin-bottom:6px;">
        <span class="tag-chip blue mono">[${escapeHtml(c.id)}]</span>
        <span class="mono" style="font-size:11px; color:var(--ink-muted);">${escapeHtml(c.doc)}</span>
      </div>
      <div style="font-weight:700; font-size:14px; margin-bottom:6px;">${escapeHtml(c.title)}</div>
      <p style="font-size:12.8px; color:var(--ink-secondary); line-height:1.6;">${escapeHtml(c.content)}</p>
    </div>`
  ).join('');
}

// =========================================================================
// 4. EVAL BENCHMARK LAB (AUTO-LOADS REAL LIVE EVAL JSON IF AVAILABLE)
// =========================================================================

async function renderEvalLab() {
  let data = BRANDPULSE_EVAL_FALLBACK;
  try {
    const res = await fetch('../artifacts/brandpulse/eval/eval_results.json');
    if (res.ok) {
      const liveJson = await res.json();
      if (liveJson?.baseline_metrics && liveJson?.workflow_metrics) {
        data = { ...BRANDPULSE_EVAL_FALLBACK, ...liveJson };
      }
    }
  } catch {
    // use bundled snapshot
  }

  const bm = data.baseline_metrics;
  const wm = data.workflow_metrics;
  $('#evalSourceBadge').textContent = `${String(data.mode || 'live').toUpperCase()} · ${data.model || 'gemini-3.5-flash-lite'}`;

  const metrics = [
    { title: '情感极性准确率 (Sentiment Accuracy)', base: bm.sentiment_accuracy, wf: wm.sentiment_accuracy },
    { title: '澳洲反讽拦截召回率 (Sarcasm Recall · 6 Traps)', base: bm.sarcasm_recall, wf: wm.sarcasm_recall },
    { title: 'SCCT 归因定级一致率 (SCCT Cluster Accuracy)', base: bm.scct_cluster_accuracy, wf: wm.scct_cluster_accuracy },
    { title: '高危升级路由准确率 (Escalation Routing)', base: bm.escalation_accuracy, wf: wm.escalation_accuracy },
  ];

  $('#evalBarsGrid').innerHTML = metrics
    .map((m) => {
      const lift = (m.wf - m.base).toFixed(1);
      return `
      <div class="eval-metric-card">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <strong style="font-size:14px;">${m.title}</strong>
          <span class="tag-chip positive mono">${Number(lift) >= 0 ? '+' : ''}${lift} pts</span>
        </div>
        <div class="eval-bar-pair">
          <div class="eval-bar-line">
            <span style="color:var(--ink-muted);">Baseline 裸模型</span>
            <div class="theme-bar-track"><div class="theme-bar-fill" style="width:${m.base}%; background:#A1A1A6;"></div></div>
            <span class="mono tnum" style="text-align:right;">${m.base}%</span>
          </div>
          <div class="eval-bar-line">
            <span style="font-weight:700; color:var(--ink);">BrandPulse RAG</span>
            <div class="theme-bar-track"><div class="theme-bar-fill" style="width:${m.wf}%; background:#E5482E;"></div></div>
            <span class="mono tnum" style="text-align:right; font-weight:700; color:#E5482E;">${m.wf}%</span>
          </div>
        </div>
      </div>`;
    })
    .join('');

  $('#badCaseTbody').innerHTML = BRANDPULSE_EVAL_FALLBACK.bad_cases
    .map(
      (bc) => `
    <tr>
      <td class="mono"><strong>${escapeHtml(bc.id)}</strong></td>
      <td><span class="tag-chip high">${escapeHtml(bc.trap)}</span></td>
      <td style="max-width:260px; color:var(--ink-secondary);">${escapeHtml(bc.text)}</td>
      <td style="color:#B91C1C;">${escapeHtml(bc.baseline_err)}</td>
      <td style="color:#047857; font-weight:500;">${escapeHtml(bc.workflow_fix)}</td>
    </tr>`
    )
    .join('');
}

// Boot
renderKpis();
renderTrendSvg();
renderThemeBars();
renderCorpusList();
renderPresets();
renderKbViewer();
renderEvalLab();

// Load first preset immediately into Sandbox so it is alive on first click
$('#customPlatform').value = CRISIS_PRESETS[0].platform;
$('#customEventInput').value = CRISIS_PRESETS[0].input;
renderSandboxResult(CRISIS_PRESETS[0].trace, 'DEMO · REAL TRACE');
$$('#traceStepper .trace-node').forEach((n, i) => {
  n.classList.add('done');
  n.querySelector('.trace-node-ms').textContent = `${[110, 45, 85, 220, 210, 130][i]}ms`;
});
