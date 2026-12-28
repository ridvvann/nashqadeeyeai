"use strict";

/* ============================================================
   Nashqadeeye AI — free browser design editor
   Plain HTML/CSS/JS. Elements live in design coordinates
   (full preset resolution); the artboard is CSS-scaled to fit.
   ============================================================ */

const PRESETS = {
  instagram:    { name: "Instagram Post",    w: 1080, h: 1080 },
  story:        { name: "Story",             w: 1080, h: 1920 },
  poster:       { name: "Poster",            w: 1240, h: 1754 },
  thumbnail:    { name: "YouTube Thumbnail", w: 1280, h: 720 },
  presentation: { name: "Presentation",      w: 1920, h: 1080 }
};

const COLOR_SWATCHES = ["#ffffff","#0f172a","#7c3aed","#06b6d4","#f59e0b","#f43f5e",
  "#22c55e","#3b82f6","#ec4899","#facc15","#111827","#fef3c7"];

const GRADIENT_PRESETS = [
  ["#1e1b4b","#7c3aed",135],["#0f172a","#06b6d4",135],["#7f1d1d","#f59e0b",120],
  ["#052e16","#22c55e",135],["#831843","#f43f5e",135],["#111827","#374151",160],
  ["#fef3c7","#fda4af",135],["#e0f2fe","#a5b4fc",135]
];

const STORAGE_KEY = "nashqadeeyeai-design-v1";
let uidCounter = 1;
const uid = () => "el" + (uidCounter++) + "_" + Date.now().toString(36);

function E(type, props) {
  return Object.assign({
    id: uid(), type, x: 100, y: 100, w: 300, h: 160, rotation: 0, opacity: 1,
    fill: "#7c3aed", text: "", fontSize: 64, fontFamily: "Arial, Helvetica, sans-serif",
    bold: false, italic: false, align: "center", src: ""
  }, props || {});
}
const T = (text, props) => E("text", Object.assign({ text, fill: "#ffffff" }, props));

/* ---------------- Templates ---------------- */
const TEMPLATES = [
  {
    name: "Bold Sale", preset: "instagram",
    thumb: { bg: "linear-gradient(135deg,#7c2d12,#f59e0b)", bars: [[8,10,55,14,"#fff"],[8,32,84,22,"#fff"],[8,62,40,12,"#111827"]] },
    build: () => ({
      bg: { type: "gradient", c1: "#7c2d12", c2: "#f59e0b", angle: 135 },
      elements: [
        E("circle", { x: 760, y: -140, w: 460, h: 460, fill: "#ffffff", opacity: 0.16 }),
        E("circle", { x: -120, y: 820, w: 380, h: 380, fill: "#7c2d12", opacity: 0.35 }),
        T("LIMITED TIME", { x: 90, y: 120, w: 560, h: 60, fontSize: 40, bold: true, align: "left", fill: "#ffedd5" }),
        T("BIG\nSALE", { x: 84, y: 190, w: 760, h: 380, fontSize: 215, bold: true, align: "left", fontFamily: "Impact, 'Arial Black', sans-serif" }),
        E("rect", { x: 92, y: 610, w: 430, h: 96, fill: "#111827" }),
        T("UP TO 50% OFF", { x: 92, y: 622, w: 430, h: 72, fontSize: 44, bold: true, fill: "#facc15" }),
        T("Shop the collection before it's gone.\nFree delivery on orders over $50.", { x: 92, y: 770, w: 700, h: 120, fontSize: 38, align: "left", fill: "#fff7ed" }),
        E("star", { x: 850, y: 700, w: 150, h: 150, fill: "#facc15", rotation: 15 })
      ]
    })
  },
  {
    name: "Minimal Quote", preset: "story",
    thumb: { bg: "#f8f5ef", bars: [[18,26,64,8,"#111827"],[18,42,64,8,"#111827"],[40,66,20,6,"#b45309"]] },
    build: () => ({
      bg: { type: "solid", c1: "#f8f5ef", c2: "#f8f5ef", angle: 135 },
      elements: [
        E("line", { x: 440, y: 300, w: 200, h: 8, fill: "#b45309" }),
        T("“Design is\nintelligence\nmade visible.”", { x: 90, y: 560, w: 900, h: 560, fontSize: 118, fill: "#111827", fontFamily: "Georgia, 'Times New Roman', serif" }),
        T("— ALINA WHEELER", { x: 290, y: 1250, w: 500, h: 60, fontSize: 36, bold: true, fill: "#b45309" }),
        E("circle", { x: 470, y: 1560, w: 140, h: 140, fill: "#111827", opacity: 0.08 })
      ]
    })
  },
  {
    name: "Tech Webinar", preset: "presentation",
    thumb: { bg: "linear-gradient(135deg,#0f172a,#155e75)", bars: [[7,16,46,16,"#fff"],[7,40,34,9,"#67e8f9"],[7,72,22,11,"#7c3aed"],[72,18,22,58,"#164e63"]] },
    build: () => ({
      bg: { type: "gradient", c1: "#0f172a", c2: "#155e75", angle: 120 },
      elements: [
        E("rect", { x: 1420, y: 120, w: 380, h: 840, fill: "#06b6d4", opacity: 0.14 }),
        E("circle", { x: 1520, y: 250, w: 180, h: 180, fill: "#7c3aed", opacity: 0.85 }),
        E("triangle", { x: 1560, y: 560, w: 160, h: 150, fill: "#f59e0b", rotation: 12 }),
        T("LIVE WEBINAR", { x: 130, y: 140, w: 520, h: 60, fontSize: 40, bold: true, align: "left", fill: "#67e8f9" }),
        T("Building AI\nProducts That\nPeople Love", { x: 124, y: 220, w: 1150, h: 470, fontSize: 128, bold: true, align: "left" }),
        T("Practical lessons on shipping full-stack apps with AI features — from idea to launch.", { x: 130, y: 730, w: 980, h: 110, fontSize: 40, align: "left", fill: "#cbd5e1" }),
        E("rect", { x: 130, y: 890, w: 380, h: 92, fill: "#7c3aed" }),
        T("REGISTER FREE", { x: 130, y: 904, w: 380, h: 64, fontSize: 38, bold: true })
      ]
    })
  },
  {
    name: "Food Promo", preset: "instagram",
    thumb: { bg: "#14532d", bars: [[10,12,60,18,"#fef3c7"],[10,38,44,10,"#fff"],[58,52,34,34,"#f59e0b"]] },
    build: () => ({
      bg: { type: "solid", c1: "#14532d", c2: "#14532d", angle: 135 },
      elements: [
        E("circle", { x: 590, y: 430, w: 560, h: 560, fill: "#f59e0b" }),
        E("circle", { x: 660, y: 500, w: 420, h: 420, fill: "#fef3c7" }),
        T("🍔", { x: 740, y: 590, w: 260, h: 240, fontSize: 190 }),
        T("TASTE THE\nDIFFERENCE", { x: 80, y: 110, w: 820, h: 300, fontSize: 116, bold: true, align: "left", fill: "#fef3c7", fontFamily: "'Trebuchet MS', Verdana, sans-serif" }),
        T("Fresh ingredients. Bold flavor.\nMade to order, every single day.", { x: 86, y: 460, w: 560, h: 130, fontSize: 40, align: "left", fill: "#dcfce7" }),
        E("rect", { x: 86, y: 860, w: 400, h: 100, fill: "#f43f5e" }),
        T("ORDER NOW →", { x: 86, y: 876, w: 400, h: 68, fontSize: 42, bold: true })
      ]
    })
  },
  {
    name: "Video Thumbnail", preset: "thumbnail",
    thumb: { bg: "linear-gradient(120deg,#111827,#7c3aed)", bars: [[6,18,58,24,"#facc15"],[6,52,42,16,"#fff"],[76,24,18,44,"#f43f5e"]] },
    build: () => ({
      bg: { type: "gradient", c1: "#111827", c2: "#7c3aed", angle: 120 },
      elements: [
        E("star", { x: 1060, y: 60, w: 150, h: 150, fill: "#facc15", rotation: 18 }),
        T("I BUILT IT\nIN 24 HOURS!", { x: 60, y: 90, w: 900, h: 340, fontSize: 138, bold: true, align: "left", fill: "#facc15", fontFamily: "Impact, 'Arial Black', sans-serif" }),
        E("rect", { x: 66, y: 500, w: 560, h: 110, fill: "#f43f5e" }),
        T("FULL TUTORIAL ▶", { x: 66, y: 520, w: 560, h: 72, fontSize: 50, bold: true }),
        T("💻", { x: 950, y: 380, w: 280, h: 260, fontSize: 210 })
      ]
    })
  }
];

/* ---------------- State ---------------- */
const state = {
  preset: "instagram",
  bg: { type: "gradient", c1: "#1e1b4b", c2: "#7c3aed", angle: 135 },
  elements: [],
  selectedId: null,
  scale: 0.5,
  fitMode: true
};
let history = [], historyIndex = -1, historyTimer = null;

const $ = (id) => document.getElementById(id);
const artboard = $("artboard"), scaler = $("artboardScaler"), stageScroll = $("stageScroll");
const preset = () => PRESETS[state.preset];
const selected = () => state.elements.find(e => e.id === state.selectedId) || null;
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

let toastTimer = null;
function toast(msg) {
  const t = $("toast"); t.textContent = msg; t.hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.hidden = true; }, 2600);
  $("statusText").textContent = msg;
}

/* ---------------- History ---------------- */
function snapshot() {
  return JSON.stringify({ preset: state.preset, bg: state.bg, elements: state.elements });
}
function pushHistory(immediate) {
  const doPush = () => {
    const snap = snapshot();
    if (history[historyIndex] === snap) return;
    history = history.slice(0, historyIndex + 1);
    history.push(snap);
    if (history.length > 80) history.shift();
    historyIndex = history.length - 1;
    updateUndoButtons();
  };
  if (immediate) { clearTimeout(historyTimer); doPush(); }
  else { clearTimeout(historyTimer); historyTimer = setTimeout(doPush, 450); }
}
function restore(snap) {
  const data = JSON.parse(snap);
  state.preset = data.preset; state.bg = data.bg; state.elements = data.elements;
  if (!selected()) state.selectedId = null;
  $("presetSelect").value = state.preset;
  syncBgControls(); fitZoom(); render(); syncProps();
}
function undo() { if (historyIndex > 0) { historyIndex--; restore(history[historyIndex]); updateUndoButtons(); } }
function redo() { if (historyIndex < history.length - 1) { historyIndex++; restore(history[historyIndex]); updateUndoButtons(); } }
function updateUndoButtons() {
  $("undoBtn").disabled = historyIndex <= 0;
  $("redoBtn").disabled = historyIndex >= history.length - 1;
}

/* ---------------- Rendering ---------------- */
function bgCSS(bg) {
  return bg.type === "gradient"
    ? `linear-gradient(${bg.angle}deg, ${bg.c1}, ${bg.c2})`
    : bg.c1;
}
function applyElementStyle(node, el) {
  node.style.left = el.x + "px"; node.style.top = el.y + "px";
  node.style.width = el.w + "px"; node.style.height = el.h + "px";
  node.style.opacity = el.opacity;
  node.style.transform = `rotate(${el.rotation}deg)`;
  if (el.type === "text") {
    node.style.color = el.fill;
    node.style.fontSize = el.fontSize + "px";
    node.style.fontFamily = el.fontFamily;
    node.style.fontWeight = el.bold ? "800" : "400";
    node.style.fontStyle = el.italic ? "italic" : "normal";
    const inner = node.querySelector(".text-inner");
    if (inner) { inner.textContent = el.text; inner.style.textAlign = el.align; }
  } else if (el.type !== "image") {
    node.style.background = el.fill;
    if (el.type === "circle") node.style.borderRadius = "50%";
    if (el.type === "triangle") node.style.clipPath = "polygon(50% 0, 100% 100%, 0 100%)";
    if (el.type === "star") node.style.clipPath =
      "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)";
    if (el.type === "line") node.style.borderRadius = "999px";
  }
}
function render() {
  const p = preset();
  artboard.style.width = p.w + "px"; artboard.style.height = p.h + "px";
  artboard.style.background = bgCSS(state.bg);
  artboard.style.transform = `scale(${state.scale})`;
  scaler.style.width = (p.w * state.scale) + "px";
  scaler.style.height = (p.h * state.scale) + "px";
  $("zoomLabel").textContent = Math.round(state.scale * 100) + "%";
  $("presetHint").textContent = `Exports at full ${p.w}×${p.h} resolution.`;

  artboard.innerHTML = "";
  for (const el of state.elements) {
    const node = document.createElement("div");
    node.className = "el el-" + el.type + (el.id === state.selectedId ? " selected" : "");
    node.dataset.id = el.id;
    node.setAttribute("role", "button");
    node.setAttribute("aria-label", elementLabel(el));
    if (el.type === "text") {
      const inner = document.createElement("div");
      inner.className = "text-inner"; node.appendChild(inner);
    } else if (el.type === "image") {
      const img = document.createElement("img");
      img.src = el.src; img.alt = "Uploaded image element"; img.draggable = false;
      node.appendChild(img);
    }
    applyElementStyle(node, el);
    if (el.id === state.selectedId) {
      /* Handles are sized in design units but kept ~constant on screen. */
      const hs = clamp(20 / state.scale, 20, 76);
      const rot = document.createElement("div");
      rot.className = "handle handle-rotate"; rot.dataset.handle = "rotate";
      rot.textContent = "⟳"; rot.setAttribute("aria-label", "Drag to rotate");
      rot.style.width = hs + "px"; rot.style.height = hs + "px";
      rot.style.top = -(hs * 2.1) + "px"; rot.style.fontSize = (hs * 0.55) + "px";
      rot.style.borderWidth = Math.max(2, hs * 0.14) + "px";
      const res = document.createElement("div");
      res.className = "handle handle-resize"; res.dataset.handle = "resize";
      res.setAttribute("aria-label", "Drag to resize");
      res.style.width = hs + "px"; res.style.height = hs + "px";
      res.style.right = (-hs / 2 - 2) + "px"; res.style.bottom = (-hs / 2 - 2) + "px";
      res.style.borderWidth = Math.max(2, hs * 0.14) + "px";
      node.appendChild(rot); node.appendChild(res);
    }
    artboard.appendChild(node);
  }
}
function elementLabel(el) {
  if (el.type === "text") return "Text: " + (el.text.split("\n")[0] || "empty");
  return el.type[0].toUpperCase() + el.type.slice(1) + " element";
}
function nodeFor(el) { return artboard.querySelector(`[data-id="${el.id}"]`); }

/* ---------------- Zoom ---------------- */
function fitZoom() {
  const p = preset();
  const availW = Math.max(200, stageScroll.clientWidth - 56);
  const availH = Math.max(200, stageScroll.clientHeight - 56);
  state.scale = clamp(Math.min(availW / p.w, availH / p.h), 0.02, 1.5);
  state.fitMode = true;
}
function setZoom(factor) {
  state.scale = clamp(state.scale * factor, 0.02, 3);
  state.fitMode = false; render();
}

/* ---------------- Selection & properties ---------------- */
function select(id) { state.selectedId = id; render(); syncProps(); }
function syncProps() {
  const el = selected();
  $("noSelection").hidden = !!el;
  $("propsBody").hidden = !el;
  if (!el) return;
  $("selectedName").textContent = elementLabel(el);
  const isText = el.type === "text", isImage = el.type === "image";
  $("textProps").style.display = isText ? "" : "none";
  $("fillColor").parentElement.style.display = isImage ? "none" : "";
  $("fillSwatches").style.display = isImage ? "none" : "";
  $("fillLabel").textContent = isText ? "Text color" : "Fill color";
  if (isText) {
    $("textContent").value = el.text;
    $("fontFamily").value = el.fontFamily;
    $("fontSize").value = el.fontSize;
    $("fontSizeVal").textContent = Math.round(el.fontSize);
    $("boldBtn").setAttribute("aria-pressed", String(el.bold));
    $("italicBtn").setAttribute("aria-pressed", String(el.italic));
    document.querySelectorAll(".align-btn").forEach(b =>
      b.classList.toggle("active", b.dataset.align === el.align));
  }
  $("fillColor").value = el.fill;
  $("opacityRange").value = Math.round(el.opacity * 100);
  $("opacityVal").textContent = Math.round(el.opacity * 100) + "%";
  $("rotationRange").value = Math.round(el.rotation);
  $("rotationVal").textContent = Math.round(el.rotation) + "°";
  $("elWidth").value = Math.round(el.w);
  $("elHeight").value = Math.round(el.h);
}
function updateSelected(mutator, immediate) {
  const el = selected(); if (!el) return;
  mutator(el);
  const node = nodeFor(el);
  if (node) applyElementStyle(node, el);
  pushHistory(immediate);
}

/* ---------------- Add / arrange ---------------- */
function addElement(el) {
  state.elements.push(el);
  state.selectedId = el.id;
  render(); syncProps(); pushHistory(true);
  toast(elementLabel(el) + " added — drag it into place.");
}
function centerBox(w, h) {
  const p = preset();
  return { x: Math.round((p.w - w) / 2), y: Math.round((p.h - h) / 2), w, h };
}
function addShape(type) {
  const p = preset(), base = Math.round(Math.min(p.w, p.h) * 0.3);
  const sizes = { rect: [base * 1.4, base], circle: [base, base], triangle: [base, base * 0.9],
                  star: [base, base], line: [base * 1.8, 10] };
  const [w, h] = sizes[type];
  addElement(E(type, Object.assign(centerBox(Math.round(w), Math.round(h)),
    { fill: type === "star" ? "#f59e0b" : "#7c3aed" })));
}
function duplicateSelected() {
  const el = selected(); if (!el) return;
  const copy = JSON.parse(JSON.stringify(el));
  copy.id = uid(); copy.x += 40; copy.y += 40;
  state.elements.push(copy); state.selectedId = copy.id;
  render(); syncProps(); pushHistory(true); toast("Duplicated.");
}
function deleteSelected() {
  const el = selected(); if (!el) return;
  state.elements = state.elements.filter(e => e.id !== el.id);
  state.selectedId = null; render(); syncProps(); pushHistory(true); toast("Deleted.");
}
function moveLayer(dir) {
  const el = selected(); if (!el) return;
  const i = state.elements.indexOf(el), j = i + dir;
  if (j < 0 || j >= state.elements.length) { toast(dir > 0 ? "Already at the front." : "Already at the back."); return; }
  [state.elements[i], state.elements[j]] = [state.elements[j], state.elements[i]];
  render(); pushHistory(true);
  toast(dir > 0 ? "Brought forward." : "Sent backward.");
}

/* ---------------- Pointer interaction ---------------- */
let drag = null;
artboard.addEventListener("pointerdown", (ev) => {
  const handle = ev.target.closest("[data-handle]");
  const node = ev.target.closest(".el");
  if (!node) { select(null); return; }
  const el = state.elements.find(e => e.id === node.dataset.id);
  if (!el) return;
  if (state.selectedId !== el.id) select(el.id);
  const rect = nodeFor(el).getBoundingClientRect();
  drag = {
    mode: handle ? handle.dataset.handle : "move",
    id: el.id, startX: ev.clientX, startY: ev.clientY,
    orig: JSON.parse(JSON.stringify(el)),
    centerX: rect.left + rect.width / 2, centerY: rect.top + rect.height / 2,
    startAngle: Math.atan2(ev.clientY - (rect.top + rect.height / 2),
                           ev.clientX - (rect.left + rect.width / 2)) * 180 / Math.PI
  };
  ev.preventDefault();
});
window.addEventListener("pointermove", (ev) => {
  if (!drag) return;
  const el = state.elements.find(e => e.id === drag.id); if (!el) return;
  const dx = (ev.clientX - drag.startX) / state.scale;
  const dy = (ev.clientY - drag.startY) / state.scale;
  const p = preset(), o = drag.orig;
  if (drag.mode === "move") {
    el.x = clamp(o.x + dx, -el.w + 40, p.w - 40);
    el.y = clamp(o.y + dy, -el.h + 40, p.h - 40);
  } else if (drag.mode === "resize") {
    const rad = o.rotation * Math.PI / 180;
    const dw = dx * Math.cos(rad) + dy * Math.sin(rad);
    const dh = -dx * Math.sin(rad) + dy * Math.cos(rad);
    el.w = Math.max(20, o.w + dw);
    el.h = Math.max(el.type === "line" ? 4 : 20, o.h + dh);
    if (el.type === "text") el.fontSize = clamp(o.fontSize * (el.w / o.w), 10, 400);
  } else if (drag.mode === "rotate") {
    const ang = Math.atan2(ev.clientY - drag.centerY, ev.clientX - drag.centerX) * 180 / Math.PI;
    let rot = o.rotation + (ang - drag.startAngle);
    const snapped = Math.round(rot / 45) * 45;
    if (Math.abs(rot - snapped) < 4) rot = snapped;
    el.rotation = ((rot + 540) % 360) - 180;
  }
  const node = nodeFor(el);
  if (node) applyElementStyle(node, el);
});
window.addEventListener("pointerup", () => {
  if (!drag) return;
  drag = null; syncProps(); pushHistory(true);
});

/* ---------------- Background ---------------- */
function syncBgControls() {
  $("bgColor1").value = state.bg.c1;
  $("bgColor2").value = state.bg.c2;
  $("bgAngle").value = state.bg.angle;
  $("bgAngleVal").textContent = state.bg.angle + "°";
}
function setBg(bg, msg) {
  state.bg = bg; syncBgControls(); render(); pushHistory(true);
  if (msg) toast(msg);
}

/* ---------------- Templates UI ---------------- */
function loadTemplate(tpl) {
  const built = tpl.build();
  state.preset = tpl.preset; state.bg = built.bg; state.elements = built.elements;
  state.selectedId = null;
  $("presetSelect").value = tpl.preset;
  syncBgControls(); fitZoom(); render(); syncProps(); pushHistory(true);
  toast(`Template “${tpl.name}” loaded — every element is editable.`);
}
function buildTemplateGrid() {
  const grid = $("templateGrid");
  for (const tpl of TEMPLATES) {
    const btn = document.createElement("button");
    btn.type = "button"; btn.className = "template-card";
    btn.setAttribute("aria-label", "Load template " + tpl.name);
    const thumb = document.createElement("div");
    thumb.className = "template-thumb"; thumb.style.background = tpl.thumb.bg;
    for (const [x, y, w, h, c] of tpl.thumb.bars) {
      const bar = document.createElement("span");
      bar.style.cssText = `left:${x}%;top:${y}%;width:${w}%;height:${h}%;background:${c}`;
      thumb.appendChild(bar);
    }
    const name = document.createElement("span");
    name.className = "template-name"; name.textContent = tpl.name;
    btn.append(thumb, name);
    btn.addEventListener("click", () => loadTemplate(tpl));
    grid.appendChild(btn);
  }
}
function buildSwatches() {
  const bgRow = $("bgSwatches"), fillRow = $("fillSwatches");
  for (const color of COLOR_SWATCHES) {
    const b1 = document.createElement("button");
    b1.type = "button"; b1.className = "swatch"; b1.style.background = color;
    b1.setAttribute("aria-label", "Set background to " + color);
    b1.addEventListener("click", () =>
      setBg({ type: "solid", c1: color, c2: state.bg.c2, angle: state.bg.angle }, "Background color applied."));
    bgRow.appendChild(b1);

    const b2 = document.createElement("button");
    b2.type = "button"; b2.className = "swatch"; b2.style.background = color;
    b2.setAttribute("aria-label", "Set element color to " + color);
    b2.addEventListener("click", () => {
      if (!selected()) { toast("Select an element first."); return; }
      updateSelected(el => { el.fill = color; }, true); syncProps();
    });
    fillRow.appendChild(b2);
  }
  const gradRow = $("gradientPresets");
  for (const [c1, c2, angle] of GRADIENT_PRESETS) {
    const g = document.createElement("button");
    g.type = "button"; g.className = "gradient-swatch";
    g.style.background = `linear-gradient(${angle}deg, ${c1}, ${c2})`;
    g.setAttribute("aria-label", `Apply gradient ${c1} to ${c2}`);
    g.addEventListener("click", () =>
      setBg({ type: "gradient", c1, c2, angle }, "Gradient background applied."));
    gradRow.appendChild(g);
  }
}

/* ---------------- Save / load / clear ---------------- */
function saveDesign() {
  try {
    localStorage.setItem(STORAGE_KEY, snapshot());
    toast("Design saved in this browser.");
  } catch (err) {
    toast("Save failed — the design (likely a large image) exceeds browser storage.");
  }
}
function loadDesign() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) { toast("No saved design found yet — hit Save first."); return; }
  try {
    restore(raw); pushHistory(true); toast("Saved design loaded.");
  } catch (err) { toast("Saved design could not be read."); }
}

/* ---------------- Export PNG ---------------- */
function starPath(ctx, w, h) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? 0.5 : 0.21;
    const a = -Math.PI / 2 + i * Math.PI / 5;
    const x = Math.cos(a) * w * r, y = Math.sin(a) * h * r;
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.closePath();
}
function wrapLines(ctx, text, maxWidth) {
  const lines = [];
  for (const para of String(text).split("\n")) {
    const words = para.split(/\s+/).filter(Boolean);
    if (!words.length) { lines.push(""); continue; }
    let line = words[0];
    for (let i = 1; i < words.length; i++) {
      const test = line + " " + words[i];
      if (ctx.measureText(test).width > maxWidth && line) { lines.push(line); line = words[i]; }
      else line = test;
    }
    lines.push(line);
  }
  return lines;
}
function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}
async function exportPNG() {
  const p = preset();
  const canvas = document.createElement("canvas");
  canvas.width = p.w; canvas.height = p.h;
  const ctx = canvas.getContext("2d");

  if (state.bg.type === "gradient") {
    const rad = (state.bg.angle - 90) * Math.PI / 180;
    const cx = p.w / 2, cy = p.h / 2;
    const len = Math.abs(p.w * Math.cos(rad)) + Math.abs(p.h * Math.sin(rad));
    const grad = ctx.createLinearGradient(
      cx - Math.cos(rad) * len / 2, cy - Math.sin(rad) * len / 2,
      cx + Math.cos(rad) * len / 2, cy + Math.sin(rad) * len / 2);
    grad.addColorStop(0, state.bg.c1); grad.addColorStop(1, state.bg.c2);
    ctx.fillStyle = grad;
  } else ctx.fillStyle = state.bg.c1;
  ctx.fillRect(0, 0, p.w, p.h);

  for (const el of state.elements) {
    ctx.save();
    ctx.globalAlpha = el.opacity;
    ctx.translate(el.x + el.w / 2, el.y + el.h / 2);
    ctx.rotate(el.rotation * Math.PI / 180);
    const hw = el.w / 2, hh = el.h / 2;
    ctx.fillStyle = el.fill;
    if (el.type === "rect" || el.type === "line") {
      ctx.fillRect(-hw, -hh, el.w, el.h);
    } else if (el.type === "circle") {
      ctx.beginPath(); ctx.ellipse(0, 0, hw, hh, 0, 0, Math.PI * 2); ctx.fill();
    } else if (el.type === "triangle") {
      ctx.beginPath(); ctx.moveTo(0, -hh); ctx.lineTo(hw, hh); ctx.lineTo(-hw, hh);
      ctx.closePath(); ctx.fill();
    } else if (el.type === "star") {
      starPath(ctx, el.w, el.h); ctx.fill();
    } else if (el.type === "image") {
      try {
        const img = await loadImage(el.src);
        const scale = Math.max(el.w / img.naturalWidth, el.h / img.naturalHeight);
        const sw = el.w / scale, sh = el.h / scale;
        ctx.drawImage(img, (img.naturalWidth - sw) / 2, (img.naturalHeight - sh) / 2,
                      sw, sh, -hw, -hh, el.w, el.h);
      } catch (err) { /* skip unreadable image */ }
    } else if (el.type === "text") {
      ctx.font = `${el.italic ? "italic " : ""}${el.bold ? "800 " : "400 "}${el.fontSize}px ${el.fontFamily}`;
      ctx.textAlign = el.align; ctx.textBaseline = "middle";
      const lines = wrapLines(ctx, el.text, el.w);
      const lineH = el.fontSize * 1.15;
      const tx = el.align === "left" ? -hw : el.align === "right" ? hw : 0;
      lines.forEach((line, i) => {
        ctx.fillText(line, tx, -((lines.length - 1) * lineH) / 2 + i * lineH);
      });
    }
    ctx.restore();
  }

  const a = document.createElement("a");
  a.download = `nashqadeeyeai-${state.preset}-${p.w}x${p.h}.png`;
  a.href = canvas.toDataURL("image/png");
  a.click();
  toast(`Exported PNG at ${p.w}×${p.h}.`);
}

/* ---------------- Wire up controls ---------------- */
function init() {
  buildTemplateGrid(); buildSwatches();

  $("presetSelect").addEventListener("change", (ev) => {
    state.preset = ev.target.value; fitZoom(); render(); pushHistory(true);
    toast(`Canvas: ${preset().name} (${preset().w}×${preset().h}).`);
  });
  $("addHeadingBtn").addEventListener("click", () => {
    const p = preset(), w = Math.round(p.w * 0.7);
    addElement(T("Add a heading", Object.assign(centerBox(w, 150),
      { fontSize: Math.round(Math.min(p.w, p.h) * 0.09), bold: true })));
  });
  $("addTextBtn").addEventListener("click", () => {
    const p = preset(), w = Math.round(p.w * 0.55);
    addElement(T("Add a little bit of body text", Object.assign(centerBox(w, 110),
      { fontSize: Math.round(Math.min(p.w, p.h) * 0.04) })));
  });
  document.querySelectorAll("[data-shape]").forEach(btn =>
    btn.addEventListener("click", () => addShape(btn.dataset.shape)));

  $("imageUpload").addEventListener("change", (ev) => {
    const file = ev.target.files[0];
    ev.target.value = "";
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const p = preset();
        const maxW = p.w * 0.6, maxH = p.h * 0.6;
        const s = Math.min(maxW / img.naturalWidth, maxH / img.naturalHeight, 1);
        const w = Math.max(40, Math.round(img.naturalWidth * s));
        const h = Math.max(40, Math.round(img.naturalHeight * s));
        addElement(E("image", Object.assign(centerBox(w, h), { src: reader.result })));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });

  $("bgSolidBtn").addEventListener("click", () =>
    setBg({ type: "solid", c1: $("bgColor1").value, c2: $("bgColor2").value,
            angle: Number($("bgAngle").value) }, "Solid background applied."));
  $("bgGradientBtn").addEventListener("click", () =>
    setBg({ type: "gradient", c1: $("bgColor1").value, c2: $("bgColor2").value,
            angle: Number($("bgAngle").value) }, "Gradient background applied."));
  $("bgAngle").addEventListener("input", (ev) => {
    $("bgAngleVal").textContent = ev.target.value + "°";
    if (state.bg.type === "gradient") {
      state.bg.angle = Number(ev.target.value); render(); pushHistory(false);
    }
  });
  $("bgColor1").addEventListener("input", (ev) => {
    if (state.bg.type === "solid") { state.bg.c1 = ev.target.value; render(); pushHistory(false); }
  });
  $("bgColor2").addEventListener("input", (ev) => {
    if (state.bg.type === "gradient") { state.bg.c2 = ev.target.value; render(); pushHistory(false); }
  });

  $("undoBtn").addEventListener("click", undo);
  $("redoBtn").addEventListener("click", redo);
  $("zoomInBtn").addEventListener("click", () => setZoom(1.25));
  $("zoomOutBtn").addEventListener("click", () => setZoom(0.8));
  $("zoomFitBtn").addEventListener("click", () => { fitZoom(); render(); });
  $("saveBtn").addEventListener("click", saveDesign);
  $("loadBtn").addEventListener("click", loadDesign);
  $("clearBtn").addEventListener("click", () => {
    if (!state.elements.length) { toast("Canvas is already empty."); return; }
    state.elements = []; state.selectedId = null;
    render(); syncProps(); pushHistory(true);
    toast("Canvas cleared — Undo brings it back.");
  });
  $("exportBtn").addEventListener("click", exportPNG);

  /* Properties */
  $("textContent").addEventListener("input", (ev) =>
    updateSelected(el => { el.text = ev.target.value; }, false));
  $("fontFamily").addEventListener("change", (ev) =>
    updateSelected(el => { el.fontFamily = ev.target.value; }, true));
  $("fontSize").addEventListener("input", (ev) => {
    $("fontSizeVal").textContent = ev.target.value;
    updateSelected(el => { el.fontSize = Number(ev.target.value); }, false);
  });
  $("boldBtn").addEventListener("click", () => {
    updateSelected(el => { el.bold = !el.bold; }, true); syncProps();
  });
  $("italicBtn").addEventListener("click", () => {
    updateSelected(el => { el.italic = !el.italic; }, true); syncProps();
  });
  document.querySelectorAll(".align-btn").forEach(btn =>
    btn.addEventListener("click", () => {
      updateSelected(el => { el.align = btn.dataset.align; }, true); syncProps();
    }));
  $("fillColor").addEventListener("input", (ev) =>
    updateSelected(el => { el.fill = ev.target.value; }, false));
  $("opacityRange").addEventListener("input", (ev) => {
    $("opacityVal").textContent = ev.target.value + "%";
    updateSelected(el => { el.opacity = Number(ev.target.value) / 100; }, false);
  });
  $("rotationRange").addEventListener("input", (ev) => {
    $("rotationVal").textContent = ev.target.value + "°";
    updateSelected(el => { el.rotation = Number(ev.target.value); }, false);
  });
  $("elWidth").addEventListener("change", (ev) => {
    updateSelected(el => { el.w = clamp(Number(ev.target.value) || el.w, 10, 4000); }, true); syncProps();
  });
  $("elHeight").addEventListener("change", (ev) => {
    updateSelected(el => { el.h = clamp(Number(ev.target.value) || el.h, 4, 4000); }, true); syncProps();
  });
  $("forwardBtn").addEventListener("click", () => moveLayer(1));
  $("backwardBtn").addEventListener("click", () => moveLayer(-1));
  $("duplicateBtn").addEventListener("click", duplicateSelected);
  $("deleteBtn").addEventListener("click", deleteSelected);

  window.addEventListener("resize", () => { if (state.fitMode) { fitZoom(); render(); } });
  document.addEventListener("keydown", (ev) => {
    const tag = (ev.target.tagName || "").toLowerCase();
    const typing = tag === "input" || tag === "textarea" || tag === "select" || ev.target.isContentEditable;
    if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "s") {
      ev.preventDefault(); saveDesign(); return;
    }
    if (typing) return;
    if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "z") {
      ev.preventDefault(); ev.shiftKey ? redo() : undo();
    } else if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "y") {
      ev.preventDefault(); redo();
    } else if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "d") {
      ev.preventDefault(); duplicateSelected();
    } else if (ev.key === "Delete" || ev.key === "Backspace") {
      if (selected()) { ev.preventDefault(); deleteSelected(); }
    } else if (ev.key.startsWith("Arrow") && selected()) {
      ev.preventDefault();
      const step = ev.shiftKey ? 10 : 1;
      updateSelected(el => {
        if (ev.key === "ArrowLeft") el.x -= step;
        if (ev.key === "ArrowRight") el.x += step;
        if (ev.key === "ArrowUp") el.y -= step;
        if (ev.key === "ArrowDown") el.y += step;
      }, false);
    }
  });

  /* Start with a template so the editor opens alive. */
  const built = TEMPLATES[0].build();
  state.preset = TEMPLATES[0].preset; state.bg = built.bg; state.elements = built.elements;
  $("presetSelect").value = state.preset;
  syncBgControls();
  requestAnimationFrame(() => { fitZoom(); render(); syncProps(); pushHistory(true); });
}
document.addEventListener("DOMContentLoaded", init);
