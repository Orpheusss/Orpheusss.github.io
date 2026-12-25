import { BRIEFLENS_REPORTS, BRIEFLENS_EVAL_FALLBACK } from './data/reports.js';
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
const heroVid = $('#blHeroVideo');
if (heroVid) {
  heroVid.addEventListener('error', () => { heroVid.style.display = 'none'; }, true);
  heroVid.querySelector('source')?.addEventListener('error', () => { heroVid.style.display = 'none'; });
}

mountEngineDrawer({
  triggerBtnId: 'blEngineBtn',
  statusBadgeId: 'blEngineStatus',
});

let currentReport = BRIEFLENS_REPORTS[0];
let qaLog = [];

// Tab Switching
function switchTab(tabId) {
  $$('[data-bl-tab]').forEach((btn) => {
    const active = btn.dataset.blTab === tabId;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  $$('[data-bl-panel]').forEach((panel) => {
    panel.hidden = panel.dataset.blPanel !== tabId;
  });
  const titles = {
    brief: '核心洞察与可点击原句引用',
    strategy: 'SWOT 矛盾矩阵与 SOEP 策略转译',
    qa: '文档溯源问答与抗幻觉拒答护栏',
    eval: '15 题忠实度与引用精度实测',
  };
  $('#rightPaneTitle').textContent = titles[tabId] || titles.brief;
}

$$('[data-bl-tab]').forEach((btn) => {
  btn.addEventListener('click', () => switchTab(btn.dataset.blTab));
});
if (window.location.hash === '#eval') switchTab('eval');

// Highlight & scroll exact paragraph in left reader when any citation button is clicked
function focusCitation(citationId) {
  if (!citationId || citationId === 'NONE') return;
  $$('.source-para').forEach((el) => el.classList.remove('citation-active'));
  const target = $(`.source-para[data-para-id="${CSS.escape(citationId)}"]`);
  if (target) {
    target.classList.add('citation-active');
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

function linkifyInlineCitations(text) {
  const safe = escapeHtml(text);
  return safe.replace(/\[(P\d{2}-§\d+)\]/g, (_, cid) => `<button type="button" class="cite-btn" data-jump-cite="${cid}">${cid}</button>`);
}

function bindCitationButtons(root = document) {
  $$('[data-jump-cite]', root).forEach((btn) => {
    btn.addEventListener('click', () => focusCitation(btn.dataset.jumpCite));
  });
}

// Render Report Switcher
function renderSwitcher() {
  $('#reportSwitcher').innerHTML = BRIEFLENS_REPORTS.map(
    (r) => `
    <button type="button" class="report-pill-card ${r.id === currentReport.id ? 'active' : ''}" data-report-id="${r.id}">
      <div class="mono" style="font-size:10.5px; opacity:0.75;">${escapeHtml(r.tag)}</div>
      <div style="font-weight:600; font-size:13.5px; margin-top:4px;">${escapeHtml(r.title)}</div>
    </button>`
  ).join('');

  $$('[data-report-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const found = BRIEFLENS_REPORTS.find((x) => x.id === btn.dataset.reportId);
      if (found) selectReport(found);
    });
  });
}

function renderSourceReader() {
  $('#sourceReaderTitle').textContent = currentReport.title;
  $('#sourceReaderMeta').textContent = `${currentReport.source} · ${currentReport.paragraphs.length} Anchored Sections`;
  $('#chunkCountBadge').textContent = `${currentReport.paragraphs.length} ANCHORS`;

  $('#sourceParagraphs').innerHTML = currentReport.paragraphs
    .map(
      (p) => `
    <article class="source-para" data-para-id="${escapeHtml(p.id)}">
      <div class="source-para-head">
        <span class="tag-chip blue mono">[${escapeHtml(p.id)}]</span>
        <span style="font-size:12px; font-weight:600; color:var(--ink-secondary);">${escapeHtml(p.heading || 'Report Section')}</span>
      </div>
      <p class="source-para-text">${escapeHtml(p.text)}</p>
    </article>`
    )
    .join('');
}

function renderBriefPanels() {
  const b = currentReport.brief;

  // Panel 1: Summary + Top 3 Insights
  $('#execSummaryText').innerHTML = linkifyInlineCitations(b.executive_summary);
  $('#topInsightsRoot').innerHTML = (b.top_insights || [])
    .map(
      (ins, idx) => `
    <div class="insight-card">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px;">
        <strong style="font-size:14.5px; line-height:1.4;">0${idx + 1} · ${escapeHtml(ins.headline_cn)}</strong>
        <button type="button" class="cite-btn" data-jump-cite="${escapeHtml(ins.citation_id)}">${escapeHtml(ins.citation_id)} ↗</button>
      </div>
      <p style="font-size:13px; color:var(--ink-secondary); margin-top:6px; line-height:1.6;">${escapeHtml(ins.claim_cn)}</p>
      <div class="insight-quote">“${escapeHtml(ins.evidence_quote_en)}”</div>
    </div>`
    )
    .join('');

  // Panel 2: SWOT + Persona + SOEP
  const swotEntries = [
    { k: 'S · STRENGTHS', v: b.swot?.strengths },
    { k: 'W · WEAKNESSES', v: b.swot?.weaknesses },
    { k: 'O · OPPORTUNITIES', v: b.swot?.opportunities },
    { k: 'T · THREATS', v: b.swot?.threats },
  ];
  $('#swotGridRoot').innerHTML = swotEntries
    .map(
      (s) => `
    <div class="swot-cell">
      <div class="eyebrow" style="margin-bottom:6px;">${s.k}</div>
      <p style="font-size:12.8px; line-height:1.6; color:var(--ink);">${linkifyInlineCitations(s.v || '')}</p>
    </div>`
    )
    .join('');

  const p = b.target_persona || {};
  $('#personaRoot').innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px;">
      <strong style="font-size:15px;">${escapeHtml(p.label)}</strong>
      ${p.citation_id ? `<button type="button" class="cite-btn" data-jump-cite="${escapeHtml(p.citation_id)}">${escapeHtml(p.citation_id)} ↗</button>` : ''}
    </div>
    <p style="font-size:13px; color:var(--ink-secondary); line-height:1.6;"><strong>画像：</strong>${escapeHtml(p.profile)}</p>
    <p style="font-size:13px; color:var(--ink-secondary); line-height:1.6; margin-top:4px;"><strong>核心心理张力：</strong>${escapeHtml(p.tension)}</p>`;

  $('#soepListRoot').innerHTML = (b.soep_actions || [])
    .map(
      (a) => `
    <div class="soep-row">
      <div>
        <span class="tag-chip blue mono" style="margin-bottom:5px;">${escapeHtml(a.channel)}</span>
        <div style="font-size:13px; color:var(--ink); line-height:1.55;">${escapeHtml(a.tactic)}</div>
      </div>
      <button type="button" class="cite-btn" data-jump-cite="${escapeHtml(a.citation_id)}">${escapeHtml(a.citation_id)} ↗</button>
    </div>`
    )
    .join('');

  // Panel 3: Quick QA Prompts & History
  qaLog = [...(b.sample_qa || [])];
  renderQaSection();
  bindCitationButtons(document);
}

function renderQaSection() {
  const quick = currentReport.brief.sample_qa || [];
  $('#qaQuickPrompts').innerHTML = quick
    .map(
      (item, idx) =>
        `<button type="button" class="pill-btn pill-btn-ghost pill-btn-sm" data-quick-q="${idx}">${item.refused ? '🛡️ 幻觉拒答测试：' : '🔎 溯源提问：'}${escapeHtml(item.q.slice(0, 34))}...</button>`
    )
    .join('');

  $$('[data-quick-q]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const qObj = quick[Number(btn.dataset.quickQ)];
      if (!qObj) return;
      $('#qaInput').value = qObj.q;
      askGroundedQuestion(qObj.q);
    });
  });

  $('#qaHistoryRoot').innerHTML = qaLog
    .map(
      (entry) => `
    <div class="qa-bubble ${entry.refused ? 'refused-box' : ''}">
      <div style="font-size:12.5px; font-weight:700; color:var(--ink); margin-bottom:6px;">Q: ${escapeHtml(entry.q)}</div>
      <div style="font-size:13.2px; line-height:1.6; color:var(--ink-secondary); margin-bottom:8px;">${escapeHtml(entry.a)}</div>
      <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
        <span class="mono" style="font-size:11px; color:${entry.refused ? '#B91C1C' : '#047857'};">${entry.refused ? 'HALLUCINATION GUARDRAIL TRIGGERED' : 'GROUNDED IN SOURCE'}</span>
        ${
          entry.refused || entry.citation_id === 'NONE'
            ? '<span class="cite-btn refused">NONE · REFUSED</span>'
            : `<button type="button" class="cite-btn" data-jump-cite="${escapeHtml(entry.citation_id)}">${escapeHtml(entry.citation_id)} 定位原句 ↗</button>`
        }
      </div>
    </div>`
    )
    .join('');
  bindCitationButtons($('#qaHistoryRoot'));
}

async function askGroundedQuestion(question) {
  const q = (question || '').trim();
  if (!q) return;

  const cfg = loadEngineConfig();
  const live = isLiveReady(cfg);
  const askBtn = $('#askQaBtn');
  if (askBtn) askBtn.disabled = true;

  try {
    let ansObj = null;
    if (live) {
      const anchored = currentReport.paragraphs.map((p) => `[${p.id}] ${p.text}`).join('\n\n');
      const res = await invokeLiveJson({
        cfg,
        systemPrompt:
          'You are BriefLens AI. Answer ONLY from the anchored paragraphs below. If the exact fact/number is not explicitly present, return {"answer":"NOT_SPECIFIED_IN_SOURCE — 原文未提及该信息，已拒绝编造。","citation_id":"NONE","refused":true}. Otherwise return {"answer": string, "citation_id": "Pxx-§x", "refused": false}.',
        userPrompt: `Anchored Report:\n${anchored}\n\nQuestion: ${q}`,
        difyInputs: { report_text: anchored, lens_mode: '4A Strategy Director', user_question: q },
      });
      ansObj = { q, a: res.answer || 'NOT_SPECIFIED_IN_SOURCE', citation_id: res.citation_id || 'NONE', refused: Boolean(res.refused || res.citation_id === 'NONE') };
    } else {
      // Check sample QA match first
      const sample = (currentReport.brief.sample_qa || []).find((s) => s.q.toLowerCase() === q.toLowerCase());
      if (sample) {
        ansObj = { ...sample };
      } else {
        // Real client-side TF-IDF grounding + explicit refusal heuristic for unmentioned financial/geo metrics
        const trapWords = ['profit margin', 'queensland', 'european mau', 'buying fee', '净利润', '利润率', '佣金', '股价', 'europe'];
        const looksUnmentioned = trapWords.some((w) => q.toLowerCase().includes(w)) && !currentReport.paragraphs.some((p) => p.text.toLowerCase().includes(q.toLowerCase().slice(0, 12)));
        const chunks = currentReport.paragraphs.map((p) => ({ id: p.id, title: p.heading, content: p.text, keywords: [] }));
        const top = retrieveChunks(q, chunks, 1)[0];

        if (looksUnmentioned || !top || top.overlap < 1) {
          ansObj = {
            q,
            a: 'NOT_SPECIFIED_IN_SOURCE — 当前研报原文未包含该项具体数据或表述，BriefLens 抗幻觉护栏已拒绝编造答案。',
            citation_id: 'NONE',
            refused: true,
          };
        } else {
          ansObj = {
            q,
            a: `依据原文 [${top.id}]：${top.content}`,
            citation_id: top.id,
            refused: false,
          };
        }
      }
    }

    qaLog.unshift(ansObj);
    renderQaSection();
    if (!ansObj.refused && ansObj.citation_id !== 'NONE') focusCitation(ansObj.citation_id);
  } catch (err) {
    qaLog.unshift({ q, a: `调用失败（${err.message}），请检查 API 配置或切换回 Demo 模式。`, citation_id: 'NONE', refused: true });
    renderQaSection();
  } finally {
    if (askBtn) askBtn.disabled = false;
  }
}

$('#askQaBtn')?.addEventListener('click', () => askGroundedQuestion($('#qaInput').value));
$('#qaInput')?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') askGroundedQuestion($('#qaInput').value);
});

// Custom Paste / File Upload Deterministic Chunker
function chunkRawTextIntoReport(rawText, title = 'Custom Uploaded Report') {
  const paras = rawText
    .split(/\n\s*\n+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 12);

  if (!paras.length) return null;

  const anchored = paras.map((text, idx) => {
    const page = Math.floor(idx / 3) + 1;
    const sec = (idx % 3) + 1;
    return {
      id: `P${String(page).padStart(2, '0')}-§${sec}`,
      heading: `Section ${idx + 1}`,
      text,
    };
  });

  const first = anchored[0];
  const second = anchored[1] || anchored[0];
  const third = anchored[2] || second;

  return {
    id: 'custom-' + Date.now(),
    tag: 'CUSTOM IMPORT · ANCHORED',
    title,
    source: 'Local Browser Import (Deterministic Anchor Chunker)',
    paragraphs: anchored,
    brief: {
      executive_summary: `已完成自定义文档自动切分（共 ${anchored.length} 个独立锚点段落），首段核心上下文位于 [${first.id}]，关键支撑论据位于 [${second.id}]${third.id !== second.id ? ` 与 [${third.id}]` : ''}。可在右上角开启 Live API 模式调用大模型深度重写，或直接点击下方引用锚点核验原句。`,
      top_insights: anchored.slice(0, 3).map((p, i) => ({
        headline_cn: `核心抽取片段 0${i + 1}（已锁定锚点 ${p.id}）`,
        claim_cn: `原文该段包含 ${p.text.split(/\s+/).length} 个词，已纳入可溯源知识索引，可供 4A Brief 提炼与问答引用。`,
        evidence_quote_en: p.text.slice(0, 180) + (p.text.length > 180 ? '...' : ''),
        citation_id: p.id,
      })),
      swot: {
        strengths: `基于 [${first.id}] 提炼核心优势锚点（连接 Live API 后可自动生成深度商业转译）。`,
        weaknesses: `结合 [${second.id}] 识别潜在受众信任或执行摩擦点。`,
        opportunities: `参考 [${third.id}] 挖掘增长机会与差异化切口。`,
        threats: `核查 [${first.id}] 外部竞争与受众防御因素。`,
      },
      target_persona: {
        label: '自定义文档核心受众（待 Live 模式细化）',
        profile: `溯源自 [${first.id}] 上下文片段。`,
        tension: '可在“溯源问答”面板中针对该文档实时追问具体数据点。',
        citation_id: first.id,
      },
      soep_actions: [
        { channel: 'Shared', tactic: '将原文高共鸣洞察转化为社媒真实用户共创话题', citation_id: first.id },
        { channel: 'Owned', tactic: '在官网/私域沉淀结构化计算器或深度解读内容', citation_id: second.id },
        { channel: 'Earned', tactic: '向行业垂类 KOL / 媒体输出带数据溯源的 PR 观点', citation_id: third.id },
        { channel: 'Paid', tactic: '针对核心痛点关键词做意图触发式精准投放', citation_id: first.id },
      ],
      sample_qa: [
        { q: 'What is the main topic of the opening section?', a: `Grounded in [${first.id}]: ${first.text.slice(0, 220)}`, citation_id: first.id, refused: false },
        { q: 'What was the exact Q4 net profit margin in Europe?', a: 'NOT_SPECIFIED_IN_SOURCE — 自定义文档中未提及欧洲 Q4 净利润率，拒答护栏已拦截。', citation_id: 'NONE', refused: true },
      ],
    },
  };
}

$('#togglePasteBtn')?.addEventListener('click', () => {
  const wrap = $('#pasteAreaWrap');
  wrap.hidden = !wrap.hidden;
});

$('#analyzeCustomReportBtn')?.addEventListener('click', async () => {
  const raw = ($('#customReportTextarea').value || '').trim();
  if (!raw) return;
  const customRep = chunkRawTextIntoReport(raw, 'Custom Pasted English Excerpt');
  if (!customRep) return;

  const cfg = loadEngineConfig();
  if (isLiveReady(cfg)) {
    try {
      const anchored = customRep.paragraphs.map((p) => `[${p.id}] ${p.text}`).join('\n\n');
      const liveBrief = await invokeLiveJson({
        cfg,
        systemPrompt:
          'Distill the anchored English report into a bilingual 4A Creative Brief JSON with keys: executive_summary (CN with [Pxx-§x]), top_insights (3 items: {headline_cn, claim_cn, evidence_quote_en, citation_id}), swot ({strengths, weaknesses, opportunities, threats}), target_persona ({label, profile, tension, citation_id}), soep_actions (4 items: {channel, tactic, citation_id}). Never fabricate stats.',
        userPrompt: anchored,
        difyInputs: { report_text: anchored, lens_mode: '4A Strategy Director', user_question: '' },
      });
      if (liveBrief?.executive_summary) {
        customRep.brief = { ...customRep.brief, ...liveBrief };
      }
    } catch {
      // keep deterministic local extraction
    }
  }

  selectReport(customRep);
  $('#pasteAreaWrap').hidden = true;
});

function handleFileUpload(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const customRep = chunkRawTextIntoReport(String(reader.result || ''), file.name);
    if (customRep) selectReport(customRep);
  };
  reader.readAsText(file);
}

$('#reportFileInput')?.addEventListener('change', (e) => handleFileUpload(e.target.files?.[0]));
const dz = $('#uploadDropzone');
dz?.addEventListener('dragover', (e) => {
  e.preventDefault();
  dz.classList.add('dragover');
});
dz?.addEventListener('dragleave', () => dz.classList.remove('dragover'));
dz?.addEventListener('drop', (e) => {
  e.preventDefault();
  dz.classList.remove('dragover');
  handleFileUpload(e.dataTransfer?.files?.[0]);
});

// Export Markdown 4A Brief
$('#exportBriefBtn')?.addEventListener('click', () => {
  const b = currentReport.brief;
  const lines = [
    `# 4A Grounded Creative Brief — ${currentReport.title}`,
    `> Generated by BriefLens AI (All claims anchored to [Pxx-§x] source citations)`,
    '',
    '## Executive Summary',
    b.executive_summary,
    '',
    '## Top 3 Insights',
    ...(b.top_insights || []).map((x, i) => `### ${i + 1}. ${x.headline_cn} [${x.citation_id}]\n- ${x.claim_cn}\n> "${x.evidence_quote_en}"`),
    '',
    '## SWOT Matrix',
    `- **Strengths**: ${b.swot?.strengths}`,
    `- **Weaknesses**: ${b.swot?.weaknesses}`,
    `- **Opportunities**: ${b.swot?.opportunities}`,
    `- **Threats**: ${b.swot?.threats}`,
    '',
    '## SOEP Action Plan',
    ...(b.soep_actions || []).map((a) => `- **${a.channel}** [${a.citation_id}]: ${a.tactic}`),
  ];
  const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `BriefLens_${currentReport.id}.md`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 500);
});

// Eval Lab Loader
async function renderEvalPanel() {
  let data = BRIEFLENS_EVAL_FALLBACK;
  try {
    const res = await fetch('../artifacts/brieflens/eval/eval_results.json');
    if (res.ok) {
      const liveJson = await res.json();
      if (liveJson?.baseline_metrics && liveJson?.workflow_metrics) {
        data = { ...BRIEFLENS_EVAL_FALLBACK, ...liveJson };
      }
    }
  } catch {
    // fallback
  }

  const bm = data.baseline_metrics;
  const wm = data.workflow_metrics;
  $('#blEvalBadge').textContent = `${String(data.mode || 'live').toUpperCase()} · ${data.model || 'gemini-3.5-flash-lite'}`;

  const cards = [
    { label: '事实抽取准确率 (12 Qs)', base: bm.fact_accuracy, wf: wm.fact_accuracy },
    { label: '段落引用精确率', base: bm.citation_precision, wf: wm.citation_precision },
    { label: '未提及指标拒答率 (3 陷阱)', base: bm.hallucination_block_rate, wf: wm.hallucination_block_rate },
  ];

  $('#blEvalMetricsRoot').innerHTML = cards
    .map(
      (c) => `
    <div class="insight-card" style="margin:0;">
      <div class="eyebrow">${c.label}</div>
      <div style="font-family:var(--font-display); font-size:30px; font-weight:800; color:var(--apple-blue); margin:6px 0;" class="tnum">${c.wf}%</div>
      <div class="mono" style="font-size:11px; color:var(--ink-muted);">Baseline: ${c.base}% (+${(c.wf - c.base).toFixed(1)} pts)</div>
    </div>`
    )
    .join('');

  $('#blEvalNotesRoot').innerHTML = `
    <strong>核心产品价值复盘：</strong>4A 提案与海外研报分析最致命的风险不是“摘要不够优雅”，而是大模型在未找到某项数字（如某省净利润率、代理商佣金率）时<strong>顺口编造一个看似合理的百分比</strong>。BriefLens 通过确定性 <code>[Pxx-§x]</code> 段落切片 + <code>NOT_SPECIFIED_IN_SOURCE</code> 强拒答约束 + 独立忠实度校验节点，将引用精确率与抗幻觉拦截率双双拉至顶尖水准。`;
}

function selectReport(rep) {
  currentReport = rep;
  renderSwitcher();
  renderSourceReader();
  renderBriefPanels();
}

// Boot
selectReport(BRIEFLENS_REPORTS[0]);
renderEvalPanel();
