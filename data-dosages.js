/* =========================================================
   ملف: data-dosages.js (نسخة نظيفة ومستقرة - بدون تجميد)
   صنع من قبل إبراهيم إسماعيل • #made_by_Ibrahim_Ismail
   ========================================================= */

const ivFluidsData = [
  { id: "ns", n: "Normal Saline 0.9% (N/S)", type: "Isotonic", use: "تعويض السوائل، الجفاف، الصدمة، وتذويب أغلب المضادات الحيوية." },
  { id: "rl", n: "Ringer Lactate (R/L)", type: "Isotonic", use: "الحروق، النزيف، العمليات الجراحية، وتعويض الإلكتروليتات." },
  { id: "r", n: "Ringer Solution (R)", type: "Isotonic", use: "تعويض السوائل والأملاح في حالات الجفاف." },
  { id: "d5w", n: "Dextrose 5% in Water (D5W)", type: "Isotonic / Hypotonic", use: "طاقة خفيفة، هبوط سكر خفيف، وحمل بعض الأدوية." },
  { id: "d10w", n: "Dextrose 10% in Water (D10W)", type: "Hypertonic", use: "هبوط السكر وتغذية الأطفال بالسعرات." },
  { id: "d50w", n: "Dextrose 50% (D50W)", type: "Hypertonic", use: "طوارئ هبوط السكر الشديد — ببطء وريدياً." },
  { id: "d5ns", n: "Dextrose 5% in 0.9% Saline (G/S)", type: "Hypertonic", use: "تعويض السوائل والأملاح مع طاقة." },
  { id: "d5_045", n: "Dextrose 5% in 0.45% Saline", type: "Hypertonic", use: "محلول صيانة وحالات الجفاف." },
  { id: "half_ns", n: "Half Normal Saline 0.45%", type: "Hypotonic", use: "علاج ارتفاع الصوديوم والجفاف الخلوي." },
  { id: "mannitol", n: "Mannitol 20%", type: "Hypertonic", use: "تقليل ضغط الدماغ والعين وإدرار البول بالطوارئ." },
  { id: "nahco3", n: "Sodium Bicarbonate 8.4%", type: "Alkalinizing", use: "علاج الحماض الأيضي وبعض حالات التسمم." },
  { id: "para_iv", n: "Paracetamol IV 1000mg/100ml", type: "وريدي جاهز", use: "الوزن × 1.5 مل (أقصى 15 ملغ/كغ) خلال 15 دقيقة." },
  { id: "metro_iv", n: "Metronidazole IV 500mg/100ml", type: "وريدي جاهز", use: "الوزن × 1.5–2 مل خلال 30–60 دقيقة." },
  { id: "albumin", n: "Human Albumin 5% / 20%", type: "Colloid", use: "الحروق الشديدة، الصدمة، ونقص الألبومين." }
];

const syrupsData = [
  { id: "p120", n: "باراسيتامول 120mg/5ml", f: 50 / 120, eq: "(5×10×الوزن)÷120", t: "كل 6 ساعات عند اللزوم", minMonths: 1 },
  { id: "p250", n: "باراسيتامول 250mg/5ml", f: 50 / 250, eq: "(5×10×الوزن)÷250", t: "كل 6 ساعات عند اللزوم", minMonths: 6 },
  { id: "m125", n: "ميترونيدازول 125mg/5ml", f: 0.4, eq: "الوزن × 0.4", t: "كل 8 ساعات", minMonths: 1 },
  { id: "m250", n: "ميترونيدازول 250mg/5ml", f: 0.25, eq: "الوزن × 0.25", t: "كل 8 ساعات", minMonths: 6 },
  { id: "cefix", n: "سيفيكسيم 100mg/5ml", f: 0.4, eq: "الوزن × 0.4", t: "مرة واحدة يومياً", minMonths: 6 },
  { id: "ibu100", n: "بروفين 100mg/5ml", f: 0.5, eq: "الوزن ÷ 2", t: "كل 8 ساعات بعد الأكل", minMonths: 6 },
  { id: "azi200", n: "أزيثرومايسين 200mg/5ml", f: 0.25, eq: "الوزن × 0.25", t: "مرة يومياً (3 أيام)", minMonths: 6 },
  { id: "aug228", n: "أوكمنتين 228mg/5ml", f: 0.5, eq: "الوزن × 0.5", t: "كل 12 ساعة", minMonths: 2 },
  { id: "aug457", n: "أوكمنتين 457mg/5ml", f: 0.28, eq: "الوزن × 0.28", t: "كل 12 ساعة", minMonths: 3 },
  { id: "cefdin", n: "سيفدينير 125mg/5ml", f: 0.28, eq: "الوزن × 0.28", t: "كل 12 ساعة", minMonths: 6 },
  { id: "ondan", n: "أوندانسيترون (Zofran) 4mg/5ml", f: 0.187, eq: "0.15 ملغ/كغ", t: "كل 8 ساعات", minMonths: 6 },
  { id: "cetir", n: "سيتريزين 5mg/5ml", f: 0.25, eq: "2.5–5 مل حسب العمر", t: "مرة ليلاً", minMonths: 24 },
  { id: "ambrox", n: "أمبروكسول 15mg/5ml", f: 0.2, eq: "2.5–5 مل حسب العمر", t: "بعد الأكل", minMonths: 24 }
];

const pediatricCatalog = [
  { id: "d123", name: "1,2,3 Syrup", active: "باراسيتامول + سودوإيفيدرين + كلورفينيرامين", cat: "cold", sedating: true, perKg: 0.35, freq: "3-4 مرات", timing: "بعد الأكل", conc: "مركب" },
  { id: "chlomal", name: "Chlomal (هستادين)", active: "Chlorpheniramine", cat: "cold", sedating: true, perKg: 0.16, freq: "3-4 مرات", timing: "بعد الأكل", conc: "2mg/5ml" },
  { id: "zomax", name: "Zomax", active: "Azithromycin", cat: "abx", sedating: false, perKg: 0.25, freq: "مرة يومياً", timing: "قبل/بعد الأكل", conc: "200mg/5ml" },
  { id: "para", name: "Paracetamol", active: "باراسيتامول", cat: "fever", sedating: false, perKg: 0.41, freq: "كل 6 ساعات", timing: "عند اللزوم", conc: "120mg/5ml" },
  { id: "ibu", name: "Ibuprofen", active: "إيبوبروفين", cat: "fever", sedating: false, perKg: 0.5, freq: "كل 8 ساعات", timing: "بعد الأكل", conc: "100mg/5ml" },
  { id: "ambrox", name: "Ambroxol", active: "أمبروكسول", cat: "cough", sedating: false, perKg: 0.2, freq: "2-3 مرات", timing: "بعد الأكل", conc: "15mg/5ml" },
  { id: "zofran", name: "Zofran", active: "Ondansetron", cat: "gi", sedating: false, perKg: 0.187, freq: "كل 8 ساعات", timing: "قبل الأكل", conc: "4mg/5ml" }
];

const CART_STORAGE_KEY = "pharma_cart_ids_v1";
let cartSelectedIds = (() => {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "null");
    return Array.isArray(saved) ? saved : ["d123", "chlomal", "zomax"];
  } catch (_) {
    return ["d123", "chlomal", "zomax"];
  }
})();
let currentCartCat = "all";

function saveCartIds() {
  try { localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartSelectedIds)); } catch (_) {}
}

function switchDosageSub(targetId, btn) {
  const map = [
    ["subSyrupBox", "btnSubSyrup"],
    ["subIvBox", "btnSubIv"],
    ["subCartBox", "btnSubCart"]
  ];
  map.forEach(([boxId, btnId]) => {
    const box = document.getElementById(boxId);
    const b = document.getElementById(btnId);
    if (box) box.style.display = boxId === targetId ? "block" : "none";
    if (b) b.classList.toggle("active", boxId === targetId || b === btn);
  });
  if (targetId === "subCartBox") renderCartSystem();
  if (targetId === "subIvBox") { updateIvCalc(); renderIvList(document.getElementById("ivSearch")?.value || ""); }
}

function updateSyrupCalc() {
  const ds = document.getElementById("drugSelect");
  const wInput = document.getElementById("childWeight");
  const aInput = document.getElementById("childAge");
  const uSelect = document.getElementById("childAgeUnit");
  const res = document.getElementById("calcResult");
  if (!ds || !wInput || !res) return;

  const w = parseFloat(wInput.value) || 0;
  const ageVal = parseFloat(aInput?.value) || 0;
  const ageUnit = uSelect?.value || "years";
  const ageMonths = ageUnit === "years" ? ageVal * 12 : ageVal;
  const s = syrupsData.find((x) => x.id === ds.value);

  if (!s || w <= 0) {
    res.innerHTML = `<div class="result-main">-- مل</div><div>أدخل وزن الطفل بشكل صحيح</div>`;
    return;
  }

  const ml = (w * s.f).toFixed(2);
  const ageText = ageVal > 0 ? `${ageVal} ${ageUnit === "years" ? "سنة" : "شهر"}` : "غير محدد";
  const warn = ageVal > 0 && s.minMonths && ageMonths < s.minMonths
    ? `<div class="note-box" style="margin-top:8px;text-align:right;">⚠️ يُفضّل من عمر ${s.minMonths >= 12 ? (s.minMonths / 12) + " سنة" : s.minMonths + " أشهر"} فما فوق.</div>`
    : "";

  const summary = `${s.n}\nالوزن: ${w} كغ | العمر: ${ageText}\nالجرعة: ${ml} مل\nالتكرار: ${s.t}`;
  res.innerHTML = `
    <div class="result-main">${ml} مل (cc)</div>
    <div style="font-weight:700;margin:4px 0;">${s.t}</div>
    <div style="font-size:0.8rem;color:var(--text-muted);margin-bottom:8px;">العمر: ${ageText} • ${s.eq}</div>
    <div class="btn-row" style="justify-content:center;">
      <button class="copy-btn" onclick='copyText(${JSON.stringify(summary)}, this)'>📋 نسخ</button>
      <button class="print-btn" onclick='printReceipt("جرعة طفل", ${JSON.stringify(summary)})'>🖨️ طباعة</button>
    </div>
    ${warn}
  `;
}

function updateIvCalc() {
  const ivSel = document.getElementById("ivSelect");
  const vol = parseFloat(document.getElementById("ivVolume")?.value) || 0;
  const hrs = parseFloat(document.getElementById("ivHours")?.value) || 0;
  const df = parseFloat(document.getElementById("ivDropFactor")?.value) || 20;
  const res = document.getElementById("ivCalcResult");
  if (!res) return;

  if (vol <= 0 || hrs <= 0) {
    res.innerHTML = `<div class="result-main">-- قطرة/دقيقة</div>`;
    return;
  }

  const mlHr = (vol / hrs).toFixed(1);
  const gtt = Math.round((vol * df) / (hrs * 60));
  const ivName = ivFluidsData.find((x) => x.id === ivSel?.value)?.n || "";
  const txt = `${ivName}\nالحجم: ${vol} مل | المدة: ${hrs} ساعة | المعامل: ${df}\nالسرعة: ${mlHr} مل/ساعة | التقطير: ${gtt} قطرة/دقيقة`;

  res.innerHTML = `
    <div class="result-main">${gtt} قطرة / دقيقة</div>
    <div style="font-weight:800;margin:4px 0;">${mlHr} مل / ساعة</div>
    <div class="btn-row" style="justify-content:center;margin-top:8px;">
      <button class="copy-btn" onclick='copyText(${JSON.stringify(txt)}, this)'>📋 نسخ</button>
      <button class="print-btn" onclick='printReceipt("مغذي وريدي", ${JSON.stringify(txt)})'>🖨️ طباعة</button>
    </div>
  `;
}

function renderSyrupsGrid(filter = "") {
  const grid = document.getElementById("syrupGrid");
  if (!grid) return;
  const q = filter.trim().toLowerCase();
  grid.innerHTML = syrupsData
    .filter((s) => s.n.toLowerCase().includes(q))
    .map((s) => `<div class="mini-card"><strong>${s.n}</strong>${s.eq}<br><small style="color:var(--text-muted)">${s.t}</small></div>`)
    .join("");
}

function renderIvList(filter = "") {
  const grid = document.getElementById("ivGrid");
  if (!grid) return;
  const q = filter.trim().toLowerCase();
  grid.innerHTML = ivFluidsData
    .filter((x) => x.n.toLowerCase().includes(q) || x.use.toLowerCase().includes(q))
    .map((x) => `<div class="mini-card"><strong>${x.n}</strong><span class="badge" style="margin:3px 0 6px;">${x.type}</span><br>${x.use}</div>`)
    .join("");
}

function setQuickAge(years, weight) {
  const a = document.getElementById("cartAgeYears");
  const w = document.getElementById("cartWeight");
  if (a) a.value = years;
  if (w) w.value = weight;
  renderCartSystem();
}

function filterCartCatalog(cat, btn) {
  currentCartCat = cat;
  if (btn && btn.parentElement) {
    btn.parentElement.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
  }
  renderCartSystem();
}

function toggleCartDrug(id) {
  cartSelectedIds = cartSelectedIds.includes(id)
    ? cartSelectedIds.filter((x) => x !== id)
    : [...cartSelectedIds, id];
  saveCartIds();
  renderCartSystem();
}

function clearCartList() {
  cartSelectedIds = [];
  saveCartIds();
  renderCartSystem();
}

function calcCartDoseMl(item, weight, ageYears) {
  if (ageYears >= 18) return "حسب وصفة البالغ";
  return ((Math.round(weight * item.perKg * 4) / 4).toFixed(2)) + " مل";
}

function renderCartSystem() {
  const grid = document.getElementById("selectedCartGrid");
  const catGrid = document.getElementById("catalogCartGrid");
  const conflictBox = document.getElementById("cartConflictBox");
  const badge = document.getElementById("cartCountBadge");
  if (!grid || !catGrid) return;

  const w = parseFloat(document.getElementById("cartWeight")?.value) || 10;
  const age = parseFloat(document.getElementById("cartAgeYears")?.value) || 3;
  if (badge) badge.textContent = `${cartSelectedIds.length} دواء`;

  const selected = pediatricCatalog.filter((x) => cartSelectedIds.includes(x.id));
  const sedating = selected.filter((x) => x.sedating);

  if (conflictBox) {
    conflictBox.innerHTML = sedating.length >= 2
      ? `<div class="note-box">⚠️ لا تجمعهما: ${sedating.map((x) => x.name).join(" و ")} — كلاهما مضاد هيستامين منوّم.</div>`
      : "";
  }

  grid.innerHTML = selected.length
    ? selected.map((item) => `
        <div class="mini-card">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong>${item.name}</strong>
            <button class="copy-btn" style="background:var(--danger)" onclick="toggleCartDrug('${item.id}')">✕</button>
          </div>
          <div style="font-size:0.78rem;color:var(--text-muted);">${item.active}</div>
          <div style="font-size:1.2rem;font-weight:900;color:var(--accent);margin:6px 0;">${calcCartDoseMl(item, w, age)}</div>
          <div style="font-size:0.78rem;">⏱️ ${item.freq} • ${item.timing} • <span dir="ltr">${item.conc}</span></div>
        </div>`).join("")
    : `<div class="mini-card">القائمة فارغة — أضف أدوية من الأسفل.</div>`;

  const list = pediatricCatalog.filter((x) => currentCartCat === "all" || x.cat === currentCartCat);
  catGrid.innerHTML = list.map((item) => {
    const added = cartSelectedIds.includes(item.id);
    return `
      <div class="mini-card">
        <strong>${item.name}</strong>
        <div style="font-size:0.78rem;color:var(--text-muted);margin-bottom:6px;">${item.active} (${item.conc})</div>
        <button class="copy-btn" onclick="toggleCartDrug('${item.id}')">${added ? "✓ مضاف (إزالة)" : "+ إضافة"}</button>
      </div>`;
  }).join("");
}

function printCartList() {
  const w = parseFloat(document.getElementById("cartWeight")?.value) || 10;
  const age = parseFloat(document.getElementById("cartAgeYears")?.value) || 3;
  const items = pediatricCatalog.filter((x) => cartSelectedIds.includes(x.id));
  if (!items.length) return;
  const lines = items.map((item) => `- ${item.name}: ${calcCartDoseMl(item, w, age)} | ${item.freq} | ${item.timing}`).join("\n");
  printReceipt(`صرف أطفال (العمر: ${age} | الوزن: ${w} كغ)`, lines);
}

document.addEventListener("DOMContentLoaded", () => {
  const ds = document.getElementById("drugSelect");
  if (ds) {
    ds.innerHTML = syrupsData.map((s) => `<option value="${s.id}">${s.n}</option>`).join("");
    ds.addEventListener("change", updateSyrupCalc);
  }
  ["childWeight", "childAge", "childAgeUnit"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) { el.addEventListener("input", updateSyrupCalc); el.addEventListener("change", updateSyrupCalc); }
  });

  const ivSel = document.getElementById("ivSelect");
  if (ivSel) {
    ivSel.innerHTML = ivFluidsData.map((x) => `<option value="${x.id}">${x.n}</option>`).join("");
    ivSel.addEventListener("change", updateIvCalc);
  }
  ["ivVolume", "ivHours", "ivDropFactor"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) { el.addEventListener("input", updateIvCalc); el.addEventListener("change", updateIvCalc); }
  });

  ["cartWeight", "cartAgeYears"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", renderCartSystem);
  });

  document.getElementById("syrupSearch")?.addEventListener("input", (e) => renderSyrupsGrid(e.target.value));
  document.getElementById("ivSearch")?.addEventListener("input", (e) => renderIvList(e.target.value));

  updateSyrupCalc();
  updateIvCalc();
  renderSyrupsGrid();
  renderIvList();
  renderCartSystem();
});
