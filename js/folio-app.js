import { FOLIO_ITEMS, FOLIO_PROFILE } from '../data/folio-items.js';

const gsap = window.gsap;

// ===== EXACT CONSTANTS FROM folio.md =====
const LOOP_COPIES = 3;
const N = FOLIO_ITEMS.length; // 9 items
const RENDERED = LOOP_COPIES * N; // 27 slots
const POS_MIN = N;
const POS_MAX = 2 * N;

const WHEEL_PER_EVENT_CAP = 200;
const SMOOTHING = 0.14;
const HOVER_LERP = 0.18;
const HOVER_WGHT_BONUS = 80;
const NONACTIVE_OPACITY = 0.7;

const DESKTOP_LAYOUT = {
  titleAreaVh: 80,
  titleTopVh: 10,
  titleMidVh: 40,
  titleSlotVh: 80 / 9,
  titleVisible: 9,
  titleFontVhMax: 4.5,
  titleFontVhMin: 4.2,
  imageWrapperTopVh: 0,
  imageWrapperHeightVh: 100,
  imageWrapperMidViewportVh: 50,
  imageHeightVh: 60,
  imageGapVh: 5,
  imagePitchVh: 65,
  imageOffsetPx: 0,
  pixelsPerItem: 600,
};

const MOBILE_LAYOUT = {
  titleAreaVh: 50,
  titleTopVh: 0,
  titleMidVh: 45,
  titleSlotVh: 50 / 5,
  titleVisible: 5,
  titleFontVhMax: 2.6,
  titleFontVhMin: 2.5,
  imageWrapperTopVh: 50,
  imageWrapperHeightVh: 50,
  imageWrapperMidViewportVh: 69,
  imageHeightVh: 38,
  imageGapVh: 4,
  imagePitchVh: 42,
  imageOffsetPx: 20,
  pixelsPerItem: 120,
};

// ===== DOM REFS =====
const section = document.getElementById('folioSection');
const titleStrip = document.getElementById('titleStrip');
const imageStrip = document.getElementById('imageStrip');
const counterActiveEl = document.getElementById('counterActive');
const counterTotalEl = document.getElementById('counterTotal');
const cursorRing = document.getElementById('cursorRing');
const detailMount = document.getElementById('detailMount');
const aboutBackdrop = document.getElementById('aboutBackdrop');
const aboutDrawer = document.getElementById('aboutDrawer');

counterTotalEl.textContent = String(N).padStart(2, '0');

// ===== STATE MACHINE =====
let isMobile = window.matchMedia('(max-width: 767px)').matches;
let layout = isMobile ? MOBILE_LAYOUT : DESKTOP_LAYOUT;

let targetPos = POS_MIN;
let pos = POS_MIN;
let activeIdx = POS_MIN;

let phase = 'idle'; // 'idle' | 'opening' | 'detail' | 'closing'
let detailOpen = false;
let navigating = false;
let entranceDone = false;
let aboutOpen = false;

let lastWheelTime = 0;
let onSection = true;
let isHoveringImage = false;
let hoveredTitleIdx = null;
const titleHoverProgress = new Array(RENDERED).fill(0);

const hoverCoords = { x: 0, y: 0 };
const cursorRender = { x: 0, y: 0 };
const navProxy = { value: POS_MIN };

let entranceTimeline = null;
let prevBodyOverflow = '';

// FLIP state
let hiddenIdx = null;
let sourceImageRect = null;
let sourceTitleRect = null;
let activeDetailVideo = null;

// ===== BUILD 3x LOOP DOM =====
const titleRows = [];
const titleH3s = [];
const subtitleEls = [];
const slotOuters = [];
const slotEls = [];
const slotVideos = new Array(RENDERED).fill(null);

function buildStrips() {
  titleStrip.innerHTML = '';
  imageStrip.innerHTML = '';

  for (let i = 0; i < RENDERED; i++) {
    const item = FOLIO_ITEMS[i % N];

    // Title Row
    const row = document.createElement('div');
    row.className = 'title-row';
    row.dataset.idx = String(i);

    const h3 = document.createElement('h3');
    h3.textContent = item.title;

    const credit = document.createElement('span');
    credit.className = 'title-credit';
    credit.textContent = item.creditLine || `${item.client} · ${item.year}`;

    row.appendChild(h3);
    row.appendChild(credit);

    row.addEventListener('pointerenter', () => {
      hoveredTitleIdx = i;
    });
    row.addEventListener('pointerleave', () => {
      if (hoveredTitleIdx === i) hoveredTitleIdx = null;
    });
    row.addEventListener('click', () => navigateAndOpen(i));

    titleStrip.appendChild(row);
    titleRows.push(row);
    titleH3s.push(h3);
    subtitleEls.push(credit);

    // Image/Video Slot (Reversed top stacking!)
    const outer = document.createElement('div');
    outer.className = 'image-slot-outer';

    const slot = document.createElement('div');
    slot.className = 'image-slot';

    if (item.videoSrc) {
      const video = document.createElement('video');
      video.src = item.videoSrc;
      video.poster = item.imageSrc;
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.preload = 'metadata';
      if (item.imagePosition) video.style.objectPosition = item.imagePosition;
      slot.appendChild(video);
      slotVideos[i] = video;

      const pill = document.createElement('div');
      pill.className = 'slot-video-pill';
      pill.textContent = 'Scored Film · Audio';
      slot.appendChild(pill);
    } else {
      const img = document.createElement('img');
      img.src = item.imageSrc;
      img.alt = item.title;
      img.draggable = false;
      if (item.imagePosition) img.style.objectPosition = item.imagePosition;
      slot.appendChild(img);
    }

    const grad = document.createElement('div');
    grad.className = 'slot-gradient';
    slot.appendChild(grad);

    slot.addEventListener('pointerenter', () => {
      isHoveringImage = true;
    });
    slot.addEventListener('pointerleave', () => {
      isHoveringImage = false;
    });
    slot.addEventListener('click', () => navigateAndOpen(i));

    outer.appendChild(slot);
    imageStrip.appendChild(outer);
    slotOuters.push(outer);
    slotEls.push(slot);
  }

  applyLayoutDimensions();
}

function applyLayoutDimensions() {
  const L = layout;
  imageStrip.style.height = `${RENDERED * L.imagePitchVh}dvh`;

  for (let i = 0; i < RENDERED; i++) {
    titleRows[i].style.height = `${L.titleSlotVh}dvh`;
    slotOuters[i].style.top = `${(RENDERED - 1 - i) * L.imagePitchVh}dvh`;
    slotOuters[i].style.height = `${L.imagePitchVh}dvh`;
    slotEls[i].style.height = `${L.imageHeightVh}dvh`;
  }
}

buildStrips();

// Sync responsive breakpoint
const mq = window.matchMedia('(max-width: 767px)');
mq.addEventListener('change', (e) => {
  isMobile = e.matches;
  layout = isMobile ? MOBILE_LAYOUT : DESKTOP_LAYOUT;
  applyLayoutDimensions();
});

// Sync video playback ONLY on active reel slot
function syncActiveVideos(newActiveIdx) {
  for (let i = 0; i < RENDERED; i++) {
    const vid = slotVideos[i];
    if (!vid) continue;
    if (i === newActiveIdx && !detailOpen) {
      vid.play().catch(() => {});
    } else if (!vid.paused) {
      vid.pause();
    }
  }
}

// ===== SINGLE rAF TICKER (Exact folio.md Section 7) =====
function tick() {
  // 1. Wheel-idle snap (90ms)
  if (!navigating && !detailOpen && !aboutOpen && entranceDone && performance.now() - lastWheelTime > 90) {
    const snapped = Math.round(targetPos);
    if (snapped !== targetPos) targetPos = snapped;
  }

  // 2. Smooth lerp
  let next =
    Math.abs(targetPos - pos) < 0.0005
      ? targetPos
      : pos + (targetPos - pos) * SMOOTHING;

  // 3. Invisible teleport inside [POS_MIN, POS_MAX)
  while (next < POS_MIN) {
    next += N;
    targetPos += N;
  }
  while (next >= POS_MAX) {
    next -= N;
    targetPos -= N;
  }
  pos = next;

  const L = layout;
  const vh = window.innerHeight / 100;

  // 4. Title strip translate
  const titleStripY = (L.titleMidVh - (next + 0.5) * L.titleSlotVh) * vh;
  titleStrip.style.transform = `translate3d(0, ${titleStripY.toFixed(2)}px, 0)`;

  // 5. Image strip translate (OPPOSITE direction!)
  const imageStripY =
    (L.imageWrapperMidViewportVh -
      L.imageWrapperTopVh -
      L.imagePitchVh / 2 -
      (RENDERED - 1) * L.imagePitchVh +
      next * L.imagePitchVh) *
      vh +
    L.imageOffsetPx;
  imageStrip.style.transform = `translate3d(0, ${imageStripY.toFixed(2)}px, 0)`;

  // 6. Per-slot opacity + scale
  for (let i = 0; i < RENDERED; i++) {
    const el = slotEls[i];
    const dist = Math.abs(i - next);
    let opacity, scale;
    if (dist < 1) {
      const t = 1 - dist;
      opacity = 0.78 + 0.22 * t;
      scale = 0.93 + 0.07 * t;
    } else if (dist < 2) {
      const t = 1 - (dist - 1);
      opacity = 0.18 + 0.6 * t;
      scale = 0.84 + 0.09 * t;
    } else {
      opacity = 0.18;
      scale = 0.84;
    }
    el.style.opacity = opacity.toFixed(3);
    el.style.transform = `scale(${scale.toFixed(4)})`;
  }

  // 7. Per-row colour, opacity, variable wght, size
  for (let i = 0; i < RENDERED; i++) {
    const row = titleRows[i];
    const h3 = titleH3s[i];
    const dist = Math.abs(i - next);
    const tColor = Math.max(0, 1 - dist * 2);
    const tType = Math.max(0, 1 - dist * 0.55);

    const targetHover = hoveredTitleIdx !== null && i % N === hoveredTitleIdx % N ? 1 : 0;
    const curHover = titleHoverProgress[i];
    const nextHover = curHover + (targetHover - curHover) * HOVER_LERP;
    titleHoverProgress[i] = nextHover;

    row.style.color = `color-mix(in srgb, var(--foreground) ${(tColor * 100).toFixed(1)}%, var(--muted))`;
    row.style.opacity = (NONACTIVE_OPACITY + (1 - NONACTIVE_OPACITY) * tColor).toFixed(3);

    const wght = 420 + 200 * tType + nextHover * HOVER_WGHT_BONUS;
    row.style.fontVariationSettings = `"wght" ${wght.toFixed(0)}`;
    row.style.fontWeight = String(Math.round(wght));

    const fontVh = L.titleFontVhMin + (L.titleFontVhMax - L.titleFontVhMin) * tType;
    h3.style.fontSize = `${fontVh.toFixed(2)}dvh`;
  }

  // 8. Active row inline credit subtitle
  for (let i = 0; i < RENDERED; i++) {
    const sub = subtitleEls[i];
    const dist = Math.abs(i - next);
    const t = Math.max(0, 1 - dist * 2.8);
    sub.style.opacity = t.toFixed(3);
    sub.style.transform = `translateX(${((1 - t) * -10).toFixed(2)}px)`;
  }

  // 9. Active index & video play-state
  const rounded = Math.max(0, Math.min(RENDERED - 1, Math.round(next)));
  if (rounded !== activeIdx) {
    activeIdx = rounded;
    counterActiveEl.textContent = String((activeIdx % N) + 1).padStart(2, '0');
    syncActiveVideos(activeIdx);
  }

  // 10. Cursor ring lerp
  const visible = isHoveringImage && onSection && !detailOpen && !aboutOpen && entranceDone;
  const cLerp = visible ? 0.22 : 1;
  cursorRender.x += (hoverCoords.x - cursorRender.x) * cLerp;
  cursorRender.y += (hoverCoords.y - cursorRender.y) * cLerp;
  cursorRing.style.transform = `translate3d(${cursorRender.x.toFixed(2)}px, ${cursorRender.y.toFixed(2)}px, 0)`;
  cursorRing.style.opacity = visible ? '1' : '0';

  requestAnimationFrame(tick);
}

// ===== ENTRANCE AUTO-SCROLL (Exact folio.md Section 10) =====
function skipEntranceIfRunning() {
  if (entranceDone) return;
  if (entranceTimeline) {
    entranceTimeline.kill();
    entranceTimeline = null;
  }
  gsap.set([titleStrip, imageStrip], { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' });
  gsap.set(section.querySelectorAll('[data-chrome]'), { opacity: 1, y: 0 });
  entranceDone = true;
  document.body.style.overflow = prevBodyOverflow;
  syncActiveVideos(activeIdx);
}

function runEntrance() {
  prevBodyOverflow = document.body.style.overflow;
  document.body.style.overflow = 'hidden';

  const tl = gsap.timeline({
    onComplete: () => {
      entranceDone = true;
      document.body.style.overflow = prevBodyOverflow;
      entranceTimeline = null;
      syncActiveVideos(activeIdx);
    },
  });
  entranceTimeline = tl;

  tl.fromTo(
    [titleStrip, imageStrip],
    { opacity: 0, y: 28, scale: 1.04, filter: 'blur(14px)' },
    { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', duration: 0.9, ease: 'power4.out', stagger: 0.06 },
    0
  );

  tl.fromTo(
    section.querySelectorAll('[data-chrome]'),
    { opacity: 0, y: 8 },
    { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.05 },
    0.5
  );

  const entranceProxy = { value: POS_MIN };
  // Land cleanly on BYD (0) or random item after ~1.4+ cycles
  const randomOffset = Math.floor(Math.random() * N);
  const cycleDistance = Math.floor(1.4 * N) + randomOffset;

  tl.to(
    entranceProxy,
    {
      value: POS_MIN + cycleDistance,
      duration: 1.7,
      ease: 'power4.out',
      onUpdate: () => {
        let v = entranceProxy.value;
        while (v < POS_MIN) v += N;
        while (v >= POS_MAX) v -= N;
        pos = v;
        targetPos = v;
      },
    },
    0
  );
}

// ===== WHEEL, TOUCH & POINTER INPUT (Exact folio.md Section 8) =====
section.addEventListener('pointerenter', () => {
  onSection = true;
});
section.addEventListener('pointerleave', () => {
  onSection = false;
  isHoveringImage = false;
});
section.addEventListener('pointermove', (e) => {
  const rect = section.getBoundingClientRect();
  hoverCoords.x = e.clientX - rect.left;
  hoverCoords.y = e.clientY - rect.top;
});

window.addEventListener(
  'wheel',
  (e) => {
    if (!onSection || detailOpen || aboutOpen) return;
    if (e.target?.closest?.('[data-no-wheel]')) return;
    e.preventDefault();
    if (!entranceDone) skipEntranceIfRunning();
    if (navigating) {
      gsap.killTweensOf(navProxy);
      navigating = false;
    }
    lastWheelTime = performance.now();
    const delta = Math.max(-WHEEL_PER_EVENT_CAP, Math.min(WHEEL_PER_EVENT_CAP, e.deltaY));
    targetPos += delta / layout.pixelsPerItem;
  },
  { passive: false }
);

let touchY = 0;
section.addEventListener(
  'touchstart',
  (e) => {
    if (detailOpen || aboutOpen) return;
    if (e.target?.closest?.('[data-no-wheel]')) return;
    if (!entranceDone) skipEntranceIfRunning();
    touchY = e.touches[0]?.clientY ?? 0;
  },
  { passive: true }
);

section.addEventListener(
  'touchmove',
  (e) => {
    if (detailOpen || aboutOpen) return;
    if (e.target?.closest?.('[data-no-wheel]')) return;
    e.preventDefault();
    if (!entranceDone) skipEntranceIfRunning();
    const y = e.touches[0]?.clientY ?? touchY;
    const delta = touchY - y;
    touchY = y;
    if (navigating) {
      gsap.killTweensOf(navProxy);
      navigating = false;
    }
    lastWheelTime = performance.now();
    const capped = Math.max(-WHEEL_PER_EVENT_CAP, Math.min(WHEEL_PER_EVENT_CAP, delta));
    targetPos += capped / layout.pixelsPerItem;
  },
  { passive: false }
);

// ===== CLICK-ANYWHERE GLIDE NAVIGATION (Exact folio.md Section 9) =====
function navigateAndOpen(i) {
  if (phase !== 'idle' || aboutOpen) return;
  if (!entranceDone) skipEntranceIfRunning();

  const currentIdx = activeIdx;
  if (i === currentIdx) {
    openDetailFromActiveAt(currentIdx);
    return;
  }

  const currentPos = pos;
  const currentLogical = ((Math.round(currentPos) % N) + N) % N;
  const clickedLogical = ((i % N) + N) % N;
  let delta = clickedLogical - currentLogical;
  if (delta > N / 2) delta -= N;
  if (delta < -N / 2) delta += N;

  if (delta === 0) {
    openDetailFromActiveAt(currentIdx);
    return;
  }

  navProxy.value = currentPos;
  navigating = true;
  gsap.killTweensOf(navProxy);
  gsap.to(navProxy, {
    value: currentPos + delta,
    duration: 0.85 + Math.abs(delta) * 0.11,
    ease: 'power3.inOut',
    onUpdate: () => {
      let v = navProxy.value;
      while (v < POS_MIN) v += N;
      while (v >= POS_MAX) v -= N;
      pos = v;
      targetPos = v;
    },
    onComplete: () => {
      navigating = false;
      requestAnimationFrame(() => openDetailFromActiveAt(activeIdx));
    },
  });
}

// ===== DETAIL PANEL CONTENT BUILDER =====
function renderDeepContent(item) {
  if (item.detailType === 'byd') {
    return `
      <div class="d-card" data-detail-reveal>
        <div class="d-card-kicker">SOEP 四维整合传播矩阵 · Macnamara et al.</div>
        <div class="soep-mini-grid">
          ${item.soep
            .map(
              (s) => `
            <div class="soep-mini">
              <strong>${s.code} · ${s.label}</strong>
              ${s.desc}
            </div>`
            )
            .join('')}
        </div>
      </div>

      <div class="d-card" data-detail-reveal>
        <div class="d-card-kicker">OWNED MICROSITE DEMO · 可交互 3 年省油与减碳计算器</div>
        <div class="mini-calc-row">
          <div class="mini-calc-head"><span>每周通勤里程</span><span id="dKmVal" style="font-family:var(--font-mono);">320 km / 周</span></div>
          <input id="dKmSlider" type="range" min="100" max="800" step="20" value="320" />
        </div>
        <div class="mini-calc-row" style="margin-bottom:4px;">
          <div class="mini-calc-head"><span>澳洲无铅汽油单价</span><span id="dPetrolVal" style="font-family:var(--font-mono);">AUD $2.15 / L</span></div>
          <input id="dPetrolSlider" type="range" min="1.6" max="2.8" step="0.05" value="2.15" />
        </div>
        <div class="mini-calc-out">
          <div class="mini-calc-stat"><strong id="dSave3yr">$6,645</strong><span>3 年省油 (AUD)</span></div>
          <div class="mini-calc-stat"><strong id="dCo2Saved">9.8 t</strong><span>3 年减碳 (CO₂)</span></div>
          <div class="mini-calc-stat"><strong id="dWeeklyDiff">$42.6</strong><span>每周净省 (AUD)</span></div>
        </div>
      </div>
    `;
  }

  if (item.detailType === 'scoring') {
    return `
      <div class="d-card" data-detail-reveal>
        <div class="d-card-kicker">SPOTTING NOTES · 点击时间戳直接跳转并开声播放</div>
        <div>
          ${item.hits
            .map(
              (h) => `
            <div class="hit-item ${h.highlight ? 'hl' : ''}" data-seek-sec="${h.sec}">
              <span class="hit-t">${h.t}</span>
              <span>${h.note}</span>
            </div>`
            )
            .join('')}
        </div>
        <div class="d-card-kicker" style="margin-top:12px;margin-bottom:4px;">REAPER MULTI-TRACK STEMS (${item.stems.length} 轨)</div>
        <div class="stem-wrap">
          ${item.stems.map((s) => `<span class="stem-chip">${s}</span>`).join('')}
        </div>
      </div>
    `;
  }

  if (item.detailType === 'nab') {
    return `
      <div class="d-card" data-detail-reveal>
        <div class="d-card-kicker">META ADS LIBRARY · 序列化切片投放实测</div>
        <div class="soep-mini-grid">
          ${item.adCards
            .map(
              (ad) => `
            <div class="soep-mini">
              <span style="font-family:var(--font-mono);font-size:10px;color:#15803D;">● Active · ${ad.id}</span>
              <strong style="margin-top:4px;font-size:13px;">“${ad.copy}”</strong>
              ${ad.note}
            </div>`
            )
            .join('')}
        </div>
        <p style="font-size:12.5px;color:#3E3C37;margin-top:12px;line-height:1.58;">
          <strong>增量优化建议：</strong>${item.recommendation}
        </p>
      </div>
    `;
  }

  if (item.detailType === 'crisis') {
    return `
      <div class="d-card" data-detail-reveal>
        <div class="d-card-kicker">SCCT × 平台可供性执行矩阵（INSTAGRAM REELS vs X）</div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${item.matrix
            .map(
              (row) => `
            <div class="soep-mini">
              <strong>${row.dim}</strong>
              <div><span style="color:var(--accent);font-weight:600;">IG Reels：</span>${row.ig}</div>
              <div style="margin-top:2px;"><span style="color:var(--foreground);font-weight:600;">X / Twitter：</span>${row.x}</div>
            </div>`
            )
            .join('')}
        </div>
      </div>
    `;
  }

  if (item.detailType === 'agent') {
    return `
      <div class="d-card" data-detail-reveal>
        <div class="d-card-kicker">LIVE AGENT WORKSPACE &amp; MEASURED ARCHITECTURE</div>
        <ul style="padding-left:18px;display:flex;flex-direction:column;gap:8px;font-size:12.8px;color:#3E3C37;line-height:1.6;margin-bottom:14px;">
          ${item.bullets.map((b) => `<li>${b}</li>`).join('')}
        </ul>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <a href="${item.launchUrl}" target="_blank" style="display:inline-flex;align-items:center;gap:6px;padding:9px 16px;border-radius:999px;background:#0071E3;color:#FFFFFF;font-size:12.5px;font-weight:600;text-decoration:none;">
            ${item.launchLabel}
          </a>
          <a href="${item.dslUrl}" download style="display:inline-flex;align-items:center;gap:6px;padding:9px 14px;border-radius:999px;background:#F5F5F7;color:#1D1D1F;border:1px solid rgba(29,29,31,0.16);font-size:12px;font-weight:600;text-decoration:none;">
            下载 Dify DSL (.yml) ↓
          </a>
        </div>
      </div>
    `;
  }

  return `
    <div class="d-card" data-detail-reveal>
      <div class="d-card-kicker">CORE DELIVERABLES &amp; METHODOLOGY</div>
      <ul style="padding-left:18px;display:flex;flex-direction:column;gap:8px;font-size:12.8px;color:#3E3C37;line-height:1.6;">
        ${item.bullets.map((b) => `<li>${b}</li>`).join('')}
      </ul>
    </div>
  `;
}

// ===== SHARED-ELEMENT FLIP OPEN (Exact folio.md Section 11) =====
function openDetailFromActiveAt(idx) {
  if (phase !== 'idle' || !entranceDone) return;

  const slot = slotEls[idx];
  const h3 = titleH3s[idx];
  const item = FOLIO_ITEMS[idx % N];

  // Capture source rects synchronously BEFORE hiding
  sourceImageRect = slot.getBoundingClientRect();
  sourceTitleRect = h3.getBoundingClientRect();
  hiddenIdx = idx;

  // Capture video timestamp if video item
  const srcVid = slotVideos[idx];
  const startTime = srcVid ? srcVid.currentTime : 0;

  slot.style.visibility = 'hidden';
  h3.style.visibility = 'hidden';

  phase = 'opening';
  detailOpen = true;
  syncActiveVideos(-1);
  document.body.style.overflow = 'hidden';

  const mediaHtml = item.videoSrc
    ? `
      <video id="detailVideo" src="${item.videoSrc}" poster="${item.imageSrc}" playsinline loop muted style="object-position:${item.imagePosition || 'center'}"></video>
      <div class="slot-gradient"></div>
      <div class="video-controls-bar" data-detail-reveal>
        <div style="display:flex;gap:8px;align-items:center;">
          <button id="vcToggleSound" class="vc-btn accent" type="button">🔊 开启配乐声音</button>
          <button id="vcTogglePlay" class="vc-btn" type="button">暂停</button>
        </div>
        <span id="vcTime" class="vc-time">00:00</span>
      </div>
    `
    : `
      <img src="${item.imageSrc}" alt="${item.title}" style="object-position:${item.imagePosition || 'center'}" />
      <div class="slot-gradient"></div>
    `;

  const leftInner = `
    <div class="detail-left" data-no-wheel>
      <button id="detailBackBtn" class="back-btn" data-detail-reveal type="button">← Back to Reel</button>
      <h2 id="detailTitle" class="detail-title">${item.title}</h2>
      <div class="detail-cn-sub" data-detail-reveal>${item.titleCn}</div>
      <p class="detail-summary" data-detail-reveal>${item.summary}</p>

      <div class="detail-meta-grid" data-detail-reveal>
        <div><div class="meta-cell-label">Client</div><div class="meta-cell-val">${item.client}</div></div>
        <div><div class="meta-cell-label">Year</div><div class="meta-cell-val">${item.year}</div></div>
        <div><div class="meta-cell-label">Industry</div><div class="meta-cell-val">${item.industry}</div></div>
        <div><div class="meta-cell-label">Discipline</div><div class="meta-cell-val">${item.discipline}</div></div>
      </div>

      <div class="detail-kpi-strip" data-detail-reveal>
        ${item.kpis
          .map(
            (k) => `
          <div class="d-kpi">
            <div class="d-kpi-val">${k.value}</div>
            <div class="d-kpi-label">${k.label}</div>
          </div>`
          )
          .join('')}
      </div>

      <div class="detail-tags" data-detail-reveal>
        ${item.tags.map((t) => `<span class="d-tag">${t}</span>`).join('')}
      </div>

      <div class="detail-deep">
        ${renderDeepContent(item)}
      </div>

      <blockquote class="detail-quote" data-detail-reveal>
        ${item.quote}
        <cite>${item.quoteAuthor}</cite>
      </blockquote>

      <div class="detail-cta-row" data-detail-reveal>
        <a class="cta-primary" href="${FOLIO_PROFILE.pdfUrl}" download>下载完整 16:9 高清 PDF ↓</a>
        <button id="detailContactBtn" class="cta-secondary" type="button">联系徐闻君 · 实习预约</button>
      </div>
    </div>
  `;

  const rightInner = `
    <div class="detail-right" data-no-wheel>
      <div id="detailImageFrame" class="detail-image-frame">${mediaHtml}</div>
      <button id="detailCloseBtn" class="detail-close-btn" data-detail-reveal type="button" aria-label="Close">✕</button>
    </div>
  `;

  detailMount.innerHTML = isMobile
    ? `
      <div id="detailRoot" class="detail-overlay">
        <div class="detail-scrim" data-detail-scrim></div>
        <div class="detail-mobile-scroll" data-no-wheel>
          ${leftInner}
          ${rightInner}
        </div>
      </div>
    `
    : `
      <div id="detailRoot" class="detail-overlay">
        <div class="detail-scrim" data-detail-scrim></div>
        ${leftInner}
        ${rightInner}
      </div>
    `;

  const root = document.getElementById('detailRoot');
  const scrim = root.querySelector('[data-detail-scrim]');
  const imgEl = document.getElementById('detailImageFrame');
  const titleEl = document.getElementById('detailTitle');

  // Wire close handlers (Back, X, bare scrim click)
  document.getElementById('detailBackBtn')?.addEventListener('click', handleClose);
  document.getElementById('detailCloseBtn')?.addEventListener('click', handleClose);
  scrim?.addEventListener('click', handleClose);
  document.getElementById('detailContactBtn')?.addEventListener('click', () => {
    openAboutDrawer();
  });

  // Wire BYD interactive calculator if present
  const kmS = document.getElementById('dKmSlider');
  const petS = document.getElementById('dPetrolSlider');
  if (kmS && petS) {
    const recalc = () => {
      const km = Number(kmS.value);
      const petrol = Number(petS.value);
      document.getElementById('dKmVal').textContent = `${km} km / 周`;
      document.getElementById('dPetrolVal').textContent = `AUD $${petrol.toFixed(2)} / L`;
      const weeklyPetrol = (km / 100) * 9.0 * petrol;
      const weeklyEv = (km / 100) * 15.5 * 0.28;
      const weeklyDiff = Math.max(0, weeklyPetrol - weeklyEv);
      const save3 = Math.round(weeklyDiff * 52 * 3);
      const co2 = (((km / 100) * 9.0 * 52 * 3) * 2.31) / 1000;
      document.getElementById('dSave3yr').textContent = `$${save3.toLocaleString()}`;
      document.getElementById('dCo2Saved').textContent = `${co2.toFixed(1)} t`;
      document.getElementById('dWeeklyDiff').textContent = `$${weeklyDiff.toFixed(1)}`;
    };
    kmS.addEventListener('input', recalc);
    petS.addEventListener('input', recalc);
    recalc();
  }

  // Wire Video controls & clickable Spotting Notes
  const detailVid = document.getElementById('detailVideo');
  activeDetailVideo = detailVid;
  if (detailVid) {
    detailVid.currentTime = startTime;
    detailVid.play().catch(() => {});

    const soundBtn = document.getElementById('vcToggleSound');
    const playBtn = document.getElementById('vcTogglePlay');
    const timeEl = document.getElementById('vcTime');

    const updateSoundUI = () => {
      if (!soundBtn) return;
      soundBtn.textContent = detailVid.muted ? '🔊 开启配乐声音' : '🔇 静音';
      soundBtn.classList.toggle('accent', detailVid.muted);
    };
    soundBtn?.addEventListener('click', () => {
      detailVid.muted = !detailVid.muted;
      if (detailVid.paused) detailVid.play().catch(() => {});
      updateSoundUI();
    });
    playBtn?.addEventListener('click', () => {
      if (detailVid.paused) {
        detailVid.play().catch(() => {});
        playBtn.textContent = '暂停';
      } else {
        detailVid.pause();
        playBtn.textContent = '播放';
      }
    });
    detailVid.addEventListener('timeupdate', () => {
      if (!timeEl) return;
      const s = detailVid.currentTime || 0;
      const mm = String(Math.floor(s / 60)).padStart(2, '0');
      const ss = (s % 60).toFixed(1).padStart(4, '0');
      timeEl.textContent = `${mm}:${ss}`;
    });

    root.querySelectorAll('[data-seek-sec]').forEach((el) => {
      el.addEventListener('click', () => {
        detailVid.currentTime = Number(el.dataset.seekSec);
        detailVid.muted = false;
        detailVid.play().catch(() => {});
        updateSoundUI();
        if (playBtn) playBtn.textContent = '暂停';
      });
    });
  }

  // ===== EXECUTE PIXEL-PERFECT FLIP TWEENS =====
  gsap.fromTo(scrim, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: 'power2.out' });

  // Image FLIP (0.95s power4.out)
  if (sourceImageRect && imgEl) {
    const target = imgEl.getBoundingClientRect();
    const dx = sourceImageRect.left - target.left;
    const dy = sourceImageRect.top - target.top;
    const sx = sourceImageRect.width / target.width;
    const sy = sourceImageRect.height / target.height;
    gsap.set(imgEl, {
      visibility: 'visible',
      transformOrigin: 'top left',
      x: dx,
      y: dy,
      scaleX: sx,
      scaleY: sy,
    });
    gsap.to(imgEl, {
      x: 0,
      y: 0,
      scaleX: 1,
      scaleY: 1,
      duration: 0.95,
      ease: 'power4.out',
    });
  }

  // Title FLIP + Items-Above Lift (0.95s power4.out)
  if (sourceTitleRect && titleEl) {
    const target = titleEl.getBoundingClientRect();
    const dx = sourceTitleRect.left - target.left;
    const dy = sourceTitleRect.top - target.top;
    const s = sourceTitleRect.height / target.height;
    gsap.set(titleEl, {
      visibility: 'visible',
      transformOrigin: 'top left',
      x: dx,
      y: dy,
      scale: s,
    });
    gsap.to(titleEl, {
      x: 0,
      y: 0,
      scale: 1,
      duration: 0.95,
      ease: 'power4.out',
      onComplete: () => {
        phase = 'detail';
      },
    });

    const lift = sourceTitleRect.top - target.top;
    if (lift !== 0) {
      for (let i = 0; i < idx; i++) {
        gsap.to(titleRows[i], { y: -lift, duration: 0.95, ease: 'power4.out' });
      }
    }
  } else {
    phase = 'detail';
  }

  // Accessory reveal stagger (delay 0.25s)
  gsap.fromTo(
    root.querySelectorAll('[data-detail-reveal]'),
    { y: 24, opacity: 0, filter: 'blur(8px)' },
    { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.9, ease: 'power4.out', stagger: 0.045, delay: 0.25 }
  );
}

// ===== REVERSE FLIP CLOSE (Exact folio.md Section 12) =====
function handleClose() {
  if (phase === 'closing' || phase === 'idle') return;
  phase = 'closing';

  const root = document.getElementById('detailRoot');
  const imgEl = document.getElementById('detailImageFrame');
  const titleEl = document.getElementById('detailTitle');
  const scrim = root?.querySelector('[data-detail-scrim]');
  gsap.killTweensOf([imgEl, titleEl, scrim]);

  // Sync video time back & mute during close flight
  if (activeDetailVideo) {
    activeDetailVideo.muted = true;
    if (hiddenIdx !== null && slotVideos[hiddenIdx]) {
      slotVideos[hiddenIdx].currentTime = activeDetailVideo.currentTime;
    }
  }

  if (root) {
    gsap.to(root.querySelectorAll('[data-detail-reveal]'), {
      y: 14,
      opacity: 0,
      filter: 'blur(6px)',
      duration: 0.35,
      ease: 'power3.in',
      stagger: 0.02,
    });
    if (scrim) {
      gsap.to(scrim, { opacity: 0, duration: 0.55, delay: 0.25, ease: 'power2.in' });
    }
  }

  if (sourceImageRect && imgEl) {
    // Scroll mobile container back to top smoothly if needed before measuring? Measure live rect:
    const target = imgEl.getBoundingClientRect();
    const sx = sourceImageRect.width / target.width;
    const sy = sourceImageRect.height / target.height;
    gsap.to(imgEl, {
      x: (gsap.getProperty(imgEl, 'x') || 0) + (sourceImageRect.left - target.left),
      y: (gsap.getProperty(imgEl, 'y') || 0) + (sourceImageRect.top - target.top),
      scaleX: sx,
      scaleY: sy,
      duration: 0.85,
      ease: 'power3.inOut',
      delay: 0.05,
    });
  }

  if (sourceTitleRect && titleEl) {
    const target = titleEl.getBoundingClientRect();
    const s = sourceTitleRect.height / target.height;
    gsap.to(titleEl, {
      x: (gsap.getProperty(titleEl, 'x') || 0) + (sourceTitleRect.left - target.left),
      y: (gsap.getProperty(titleEl, 'y') || 0) + (sourceTitleRect.top - target.top),
      scale: s,
      duration: 0.85,
      ease: 'power3.inOut',
      delay: 0.05,
      onComplete: finalizeClose,
    });

    if (hiddenIdx !== null) {
      for (let i = 0; i < hiddenIdx; i++) {
        gsap.to(titleRows[i], { y: 0, duration: 0.85, ease: 'power3.inOut', delay: 0.05 });
      }
    }
  } else {
    finalizeClose();
  }
}

function finalizeClose() {
  if (hiddenIdx !== null) {
    slotEls[hiddenIdx].style.visibility = '';
    titleH3s[hiddenIdx].style.visibility = '';
    for (let i = 0; i < hiddenIdx; i++) {
      gsap.set(titleRows[i], { clearProps: 'transform' });
    }
  }
  hiddenIdx = null;
  sourceImageRect = null;
  sourceTitleRect = null;
  activeDetailVideo = null;
  detailMount.innerHTML = '';
  detailOpen = false;
  phase = 'idle';
  document.body.style.overflow = prevBodyOverflow;
  syncActiveVideos(activeIdx);
}

// ===== ABOUT & CONTACT DRAWER =====
function renderAboutDrawer() {
  const p = FOLIO_PROFILE;
  aboutDrawer.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;">
      <span style="font-family:var(--font-mono);font-size:10.5px;letter-spacing:0.16em;text-transform:uppercase;color:var(--accent);">CANDIDATE PROFILE · 候选人档案</span>
      <button id="closeAboutBtn" class="chrome-btn" style="font-size:13px;" type="button">✕ CLOSE</button>
    </div>
    <div>
      <h2 style="font-size:32px;font-weight:650;letter-spacing:-0.02em;">${p.nameCn} · ${p.nameEn}</h2>
      <p style="font-size:13.5px;color:#4A4843;margin-top:6px;">${p.targetRoles}</p>
    </div>
    <div class="d-card">
      <div class="d-card-kicker">EDUCATION &amp; AVAILABILITY</div>
      <div style="font-size:13.5px;font-weight:600;">${p.university}</div>
      <div style="font-size:12.5px;color:#4A4843;margin-top:3px;">${p.degree}</div>
      <div style="font-size:12.5px;font-weight:600;color:var(--accent);margin-top:8px;">${p.availability}</div>
      <div style="font-size:12px;color:var(--muted);margin-top:3px;">${p.gradPlan}</div>
    </div>
    <div style="display:flex;flex-direction:column;gap:10px;">
      ${p.highlights
        .map(
          (h) => `
        <div class="d-card" style="padding:12px 14px;">
          <div style="font-family:var(--font-mono);font-size:10px;color:var(--accent);font-weight:700;">${h.num} · ${h.title}</div>
          <p style="font-size:12.5px;color:#3E3C37;margin-top:4px;line-height:1.55;">${h.desc}</p>
        </div>`
        )
        .join('')}
    </div>
    <div class="d-card">
      <div class="d-card-kicker">DIRECT CONTACT</div>
      <div style="font-family:var(--font-mono);font-size:14px;font-weight:700;">${p.email}</div>
      <div style="font-size:12px;color:var(--muted);margin-top:4px;">${p.phoneMasked}</div>
    </div>
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:auto;">
      <a class="cta-primary" href="${p.pdfUrl}" download>下载 16:9 高清 PDF ↓</a>
      <a class="cta-secondary" href="${p.deckUrl}" target="_blank">16:9 幻灯片预览 ↗</a>
      <a class="cta-secondary" href="${p.classicUrl}" target="_blank">完整长页版 ↗</a>
    </div>
  `;
  document.getElementById('closeAboutBtn')?.addEventListener('click', closeAboutDrawer);
}

function openAboutDrawer() {
  aboutOpen = true;
  aboutBackdrop.classList.add('open');
  gsap.fromTo(aboutDrawer, { x: 40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.35, ease: 'power3.out' });
}

function closeAboutDrawer() {
  aboutOpen = false;
  aboutBackdrop.classList.remove('open');
}

renderAboutDrawer();
document.getElementById('openAboutBtn')?.addEventListener('click', openAboutDrawer);
aboutBackdrop.addEventListener('click', (e) => {
  if (e.target === aboutBackdrop) closeAboutDrawer();
});

// Keyboard support: Esc closes Detail/About; ArrowUp/Down steps reel; Enter opens active item
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (aboutOpen) closeAboutDrawer();
    else if (detailOpen) handleClose();
    return;
  }
  if (detailOpen || aboutOpen) return;
  if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
    e.preventDefault();
    if (!entranceDone) skipEntranceIfRunning();
    lastWheelTime = performance.now();
    targetPos = Math.round(targetPos) + 1;
  } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
    e.preventDefault();
    if (!entranceDone) skipEntranceIfRunning();
    lastWheelTime = performance.now();
    targetPos = Math.round(targetPos) - 1;
  } else if (e.key === 'Enter' && entranceDone && phase === 'idle') {
    openDetailFromActiveAt(activeIdx);
  }
});

// Handle direct hash links (e.g. from PDF P07 #case-scoring -> jump straight to Dark Knight / 2012!)
if (window.location.hash === '#case-scoring') {
  pos = POS_MIN + 1;
  targetPos = POS_MIN + 1;
}

// Start rAF ticker & entrance timeline
requestAnimationFrame(tick);
runEntrance();
