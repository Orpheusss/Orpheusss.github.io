/**
 * Shared Dual-Mode Agent Inference Client & Secure BYOK Drawer
 * - Mode A (default): Zero-Config Demo + Client-side TF-IDF RAG Engine (100% static / offline-safe)
 * - Mode B (live):    Direct Gemini API / DeepSeek OpenAI-Compatible API / Dify Workflow API / Custom Proxy
 * Keys are stored strictly in browser sessionStorage (cleared on tab close or manual clear).
 */

const STORAGE_KEY = 'agent_studio_live_config_v1';

export const DEFAULT_ENGINE_CONFIG = {
  mode: 'demo', // 'demo' | 'live'
  provider: 'gemini', // 'gemini' | 'deepseek' | 'dify' | 'proxy'
  apiKey: '',
  model: 'gemini-3.5-flash-lite',
  baseUrl: '',
  proxyUrl: '',
};

export function loadEngineConfig() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_ENGINE_CONFIG };
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_ENGINE_CONFIG, ...parsed };
  } catch {
    return { ...DEFAULT_ENGINE_CONFIG };
  }
}

export function saveEngineConfig(cfg) {
  const clean = {
    mode: cfg.mode === 'live' ? 'live' : 'demo',
    provider: cfg.provider || 'gemini',
    apiKey: (cfg.apiKey || '').trim(),
    model: (cfg.model || 'gemini-3.5-flash-lite').trim(),
    baseUrl: (cfg.baseUrl || '').trim(),
    proxyUrl: (cfg.proxyUrl || '').trim(),
  };
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(clean));
  } catch {
    // ignore storage errors in restricted environments
  }
  return clean;
}

export function clearEngineConfig() {
  try {
    sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
  return { ...DEFAULT_ENGINE_CONFIG };
}

export function isLiveReady(cfg) {
  if (!cfg || cfg.mode !== 'live') return false;
  if (cfg.provider === 'proxy') return Boolean(cfg.proxyUrl);
  return Boolean(cfg.apiKey);
}

/**
 * Lightweight client-side TF-IDF cosine/overlap RAG retriever
 * Used both in Demo fallback mode AND as client-side RAG context builder for Live Gemini/DeepSeek calls.
 */
export function retrieveChunks(queryText, chunks, topK = 3) {
  const stopWords = new Set(['the', 'and', 'for', 'with', 'that', 'this', 'from', 'are', 'was', 'have', 'been', 'will', 'your', 'about', 'into', 'they', 'their', 'what', 'when', 'where', 'which']);
  const tokenize = (s) =>
    (s || '')
      .toLowerCase()
      .match(/[a-z0-9#]+|[\u4e00-\u9fa5]{2,}/g)
      ?.filter((w) => w.length > 1 && !stopWords.has(w)) || [];

  const qTokens = tokenize(queryText);
  const qSet = new Set(qTokens);

  const scored = chunks.map((chunk) => {
    const corpusText = `${chunk.title || ''} ${(chunk.keywords || []).join(' ')} ${chunk.content || ''}`;
    const cTokens = tokenize(corpusText);
    const cSet = new Set(cTokens);

    let overlap = 0;
    let kwBoost = 0;
    qSet.forEach((tok) => {
      if (cSet.has(tok)) overlap += 1;
      if ((chunk.keywords || []).some((k) => k.toLowerCase().includes(tok) || tok.includes(k.toLowerCase()))) {
        kwBoost += 1.8;
      }
    });

    const norm = Math.sqrt(Math.max(1, qSet.size) * Math.max(1, cSet.size));
    const rawScore = (overlap + kwBoost) / norm;
    const score = Math.min(0.98, Math.max(0.18, Number((0.42 + rawScore * 0.95).toFixed(2))));
    return { ...chunk, score, overlap: overlap + kwBoost };
  });

  scored.sort((a, b) => b.overlap - a.overlap || b.score - a.score);
  return scored.slice(0, topK);
}

function stripJsonFence(text) {
  return String(text || '')
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
}

/**
 * Unified Live LLM JSON caller across Gemini, DeepSeek (OpenAI-compatible), Dify Workflow, or Proxy.
 */
export async function invokeLiveJson({ cfg, systemPrompt, userPrompt, difyInputs = {} }) {
  if (!isLiveReady(cfg)) {
    throw new Error('Live API 未配置，已自动回退至本地演示引擎。');
  }

  if (cfg.provider === 'proxy') {
    const res = await fetch(cfg.proxyUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ systemPrompt, userPrompt, difyInputs }),
    });
    if (!res.ok) throw new Error(`Proxy HTTP ${res.status}`);
    return await res.json();
  }

  if (cfg.provider === 'dify') {
    const endpoint = (cfg.baseUrl || 'https://api.dify.ai/v1').replace(/\/+$/, '') + '/workflows/run';
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${cfg.apiKey}`,
      },
      body: JSON.stringify({
        inputs: difyInputs,
        response_mode: 'blocking',
        user: 'agent-studio-reviewer',
      }),
    });
    if (!res.ok) throw new Error(`Dify HTTP ${res.status}`);
    const data = await res.json();
    return data?.data?.outputs || data;
  }

  if (cfg.provider === 'deepseek') {
    const endpoint = (cfg.baseUrl || 'https://api.deepseek.com/v1').replace(/\/+$/, '') + '/chat/completions';
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${cfg.apiKey}`,
      },
      body: JSON.stringify({
        model: cfg.model || 'deepseek-chat',
        temperature: 0.15,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
      }),
    });
    if (!res.ok) throw new Error(`DeepSeek HTTP ${res.status}`);
    const data = await res.json();
    return JSON.parse(stripJsonFence(data.choices?.[0]?.message?.content || '{}'));
  }

  // Default: Google Gemini REST API
  const model = cfg.model || 'gemini-3.5-flash-lite';
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(cfg.apiKey)}`;
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
      generationConfig: {
        temperature: 0.15,
        responseMimeType: 'application/json',
      },
    }),
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`Gemini HTTP ${res.status}: ${errText.slice(0, 140)}`);
  }
  const data = await res.json();
  const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
  return JSON.parse(stripJsonFence(raw));
}

/**
 * Mounts the shared BYOK / Live Engine Configuration Modal into any studio page.
 */
export function mountEngineDrawer({ triggerBtnId, statusBadgeId, onChange }) {
  const triggerBtn = document.getElementById(triggerBtnId);
  const statusEl = document.getElementById(statusBadgeId);

  const backdrop = document.createElement('div');
  backdrop.className = 'studio-modal-backdrop';
  backdrop.id = 'engineModalBackdrop';
  backdrop.hidden = true;
  backdrop.innerHTML = `
    <div class="studio-modal" role="dialog" aria-modal="true" aria-labelledby="engineModalTitle">
      <div class="studio-modal-head">
        <div>
          <div class="eyebrow" style="margin-bottom:4px;">INFERENCE RUNTIME · 双模式切换</div>
          <h3 id="engineModalTitle">配置推理引擎（Demo / Live API）</h3>
        </div>
        <button type="button" class="icon-close-btn" id="engineModalClose" aria-label="关闭设置">✕</button>
      </div>
      <div class="security-callout">
        <strong>零密钥泄漏架构：</strong>默认启用 <strong>零配置本地演示模式</strong>（预计算真实 Trace + 浏览器端 TF-IDF 知识检索）。如需面试现场演示真实大模型推理，填入的 API Key 仅保存于当前标签页 <code>sessionStorage</code>，关闭即焚毁，绝不写入任何服务器或仓库。
      </div>
      <div class="form-field">
        <label for="engMode">运行模式</label>
        <select id="engMode">
          <option value="demo">Demo 零配置模式（开箱即用 · 本地真实 RAG）</option>
          <option value="live">Live 实时推理模式（真调用 Gemini / DeepSeek / Dify）</option>
        </select>
      </div>
      <div id="liveFieldsWrap">
        <div class="form-field">
          <label for="engProvider">模型 / 工作流提供商</label>
          <select id="engProvider">
            <option value="gemini">Google Gemini API (默认 gemini-3.5-flash-lite)</option>
            <option value="deepseek">DeepSeek / OpenAI 兼容接口 (deepseek-chat)</option>
            <option value="dify">Dify Cloud Workflow API (导入本工程 DSL)</option>
            <option value="proxy">自定义 Cloudflare Worker 安全代理 URL</option>
          </select>
        </div>
        <div class="form-field" id="engKeyField">
          <label for="engApiKey">API Key（仅存 sessionStorage）</label>
          <input id="engApiKey" type="password" placeholder="粘贴你的 Gemini / DeepSeek / Dify Key" autocomplete="off" />
        </div>
        <div class="form-field" id="engModelField">
          <label for="engModel">模型名称</label>
          <input id="engModel" type="text" placeholder="gemini-3.5-flash-lite" />
        </div>
        <div class="form-field" id="engBaseUrlField" hidden>
          <label for="engBaseUrl">API Base URL（可选）</label>
          <input id="engBaseUrl" type="url" placeholder="https://api.dify.ai/v1" />
        </div>
        <div class="form-field" id="engProxyField" hidden>
          <label for="engProxyUrl">Cloudflare Worker Proxy URL</label>
          <input id="engProxyUrl" type="url" placeholder="https://your-agent-proxy.workers.dev" />
        </div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:20px;flex-wrap:wrap;">
        <button type="button" class="pill-btn pill-btn-ghost pill-btn-sm" id="engClearBtn">清除密钥并恢复 Demo</button>
        <div style="display:flex;gap:8px;">
          <button type="button" class="pill-btn pill-btn-ghost pill-btn-sm" id="engCancelBtn">取消</button>
          <button type="button" class="pill-btn pill-btn-primary pill-btn-sm" id="engSaveBtn">保存并应用</button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(backdrop);

  const els = {
    mode: backdrop.querySelector('#engMode'),
    provider: backdrop.querySelector('#engProvider'),
    apiKey: backdrop.querySelector('#engApiKey'),
    model: backdrop.querySelector('#engModel'),
    baseUrl: backdrop.querySelector('#engBaseUrl'),
    proxyUrl: backdrop.querySelector('#engProxyUrl'),
    liveWrap: backdrop.querySelector('#liveFieldsWrap'),
    keyField: backdrop.querySelector('#engKeyField'),
    modelField: backdrop.querySelector('#engModelField'),
    baseUrlField: backdrop.querySelector('#engBaseUrlField'),
    proxyField: backdrop.querySelector('#engProxyField'),
  };

  function syncFieldVisibility() {
    const isLive = els.mode.value === 'live';
    els.liveWrap.style.opacity = isLive ? '1' : '0.45';
    els.liveWrap.style.pointerEvents = isLive ? 'auto' : 'none';
    const p = els.provider.value;
    els.keyField.hidden = p === 'proxy';
    els.modelField.hidden = p === 'dify' || p === 'proxy';
    els.baseUrlField.hidden = p !== 'dify' && p !== 'deepseek';
    els.proxyField.hidden = p !== 'proxy';
    if (p === 'gemini' && (!els.model.value || els.model.value === 'deepseek-chat')) {
      els.model.value = 'gemini-3.5-flash-lite';
    } else if (p === 'deepseek' && (!els.model.value || els.model.value.startsWith('gemini'))) {
      els.model.value = 'deepseek-chat';
    }
  }

  function updateStatusBadge(cfg) {
    if (!statusEl) return;
    const live = isLiveReady(cfg);
    statusEl.innerHTML = `<span class="engine-dot ${live ? 'live' : ''}"></span><span>${live ? `LIVE · ${cfg.provider.toUpperCase()}` : 'DEMO · LOCAL RAG'}</span>`;
  }

  function openModal() {
    const cfg = loadEngineConfig();
    els.mode.value = cfg.mode;
    els.provider.value = cfg.provider;
    els.apiKey.value = cfg.apiKey;
    els.model.value = cfg.model;
    els.baseUrl.value = cfg.baseUrl;
    els.proxyUrl.value = cfg.proxyUrl;
    syncFieldVisibility();
    backdrop.hidden = false;
  }

  function closeModal() {
    backdrop.hidden = true;
  }

  els.mode.addEventListener('change', syncFieldVisibility);
  els.provider.addEventListener('change', syncFieldVisibility);
  triggerBtn?.addEventListener('click', openModal);
  backdrop.querySelector('#engineModalClose').addEventListener('click', closeModal);
  backdrop.querySelector('#engCancelBtn').addEventListener('click', closeModal);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });

  backdrop.querySelector('#engSaveBtn').addEventListener('click', () => {
    const saved = saveEngineConfig({
      mode: els.mode.value,
      provider: els.provider.value,
      apiKey: els.apiKey.value,
      model: els.model.value,
      baseUrl: els.baseUrl.value,
      proxyUrl: els.proxyUrl.value,
    });
    updateStatusBadge(saved);
    closeModal();
    onChange?.(saved);
  });

  backdrop.querySelector('#engClearBtn').addEventListener('click', () => {
    const reset = clearEngineConfig();
    updateStatusBadge(reset);
    closeModal();
    onChange?.(reset);
  });

  const initial = loadEngineConfig();
  updateStatusBadge(initial);
  return { openModal, closeModal, getConfig: loadEngineConfig };
}
