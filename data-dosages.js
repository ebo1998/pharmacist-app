/* =========================================================
   ملف: data-dosages.js
   القسم: حاسبة جرعات الشرابات والمغذيات الوريدية (1 مل = 1 سي سي)
   صنع من قبل إبراهيم إسماعيل • #made_by_Ibrahim_Ismail
   ========================================================= */

const ivData = [
  {
    n: "باراسيتامول وريدي (Paracetamol IV)",
    d: "الوزن × 1.5 مل (1 مل = 1 سي سي) — أقصى جرعة 15 ملغ/كغ"
  },
  {
    n: "ميترونيدازول وريدي (Metronidazole IV)",
    d: "الوزن × 2 مل (1 مل = 1 سي سي) — أو 1.5 مل/كغ للجرعة القياسية (7.5 ملغ/كغ)"
  }
];

const syrupsData = [
  { id: "p120", n: "باراسيتامول (Paracetamol) 120mg/5ml", f: 50 / 120, eq: "(5 × 10 × الوزن) ÷ 120", t: "كل 6 ساعات عند اللزوم" },
  { id: "p250", n: "باراسيتامول (Paracetamol) 250mg/5ml", f: 50 / 250, eq: "(5 × 10 × الوزن) ÷ 250", t: "كل 6 ساعات عند اللزوم" },
  { id: "m125", n: "ميترونيدازول (Metronidazole) 125mg/5ml", f: 0.4, eq: "الوزن × 0.4", t: "كل 8 ساعات (3 مرات باليوم)" },
  { id: "m250", n: "ميترونيدازول (Metronidazole) 250mg/5ml", f: 0.25, eq: "الوزن × 0.25", t: "كل 8 ساعات (3 مرات باليوم)" },
  { id: "cefix", n: "سيفيكسيم (Cefixime) 100mg/5ml", f: 0.4, eq: "الوزن × 0.4", t: "مرة واحدة باليوم" },
  { id: "ibu100", n: "بروفين (Ibuprofen) 100mg/5ml", f: 0.5, eq: "الوزن ÷ 2 (أو × 0.25 للجرعة الخفيفة)", t: "كل 8 ساعات" },
  { id: "ibu200", n: "بروفين (Ibuprofen) 200mg/5ml", f: 0.25, eq: "الوزن ÷ 4", t: "كل 8 ساعات" },
  { id: "azi200", n: "أزيثرومايسين (Azithromycin) 200mg/5ml", f: 0.25, eq: "الوزن × 0.25", t: "مرة واحدة باليوم (لمدة 3 أيام)" },
  { id: "azi300", n: "أزيثرومايسين (Azithromycin) 300mg/5ml", f: 0.167, eq: "الوزن × 0.167", t: "مرة واحدة باليوم (لمدة 3 أيام)" },
  { id: "aug156", n: "أوكمنتين (Augmentin) 156mg/5ml", f: 0.533, eq: "الوزن × 0.533", t: "كل 8 ساعات" },
  { id: "aug312", n: "أوكمنتين (Augmentin) 312mg/5ml", f: 0.266, eq: "الوزن × 0.266 (تم التصحيح)", t: "كل 8 ساعات" },
  { id: "aug228", n: "أوكمنتين (Augmentin) 228mg/5ml", f: 0.5, eq: "الوزن × 0.5", t: "كل 12 ساعة" },
  { id: "aug457", n: "أوكمنتين (Augmentin) 457mg/5ml", f: 0.28, eq: "الوزن × 0.28", t: "كل 12 ساعة" },
  { id: "amox125", n: "أموكسيسيلين (Amoxicillin) 125mg/5ml", f: 0.4, eq: "الوزن × 0.4", t: "كل 8 ساعات" },
  { id: "amox250", n: "أموكسيسيلين (Amoxicillin) 250mg/5ml", f: 0.2, eq: "الوزن × 0.2", t: "كل 8 ساعات" },
  { id: "cefdin", n: "سيفدينير (Cefdinir) 125mg/5ml", f: 0.28, eq: "الوزن × 0.28", t: "كل 12 ساعة (مرتان باليوم)" },
  { id: "ceph125", n: "سيفاليكسين (Cephalexin) 125mg/5ml", f: 0.66, eq: "الوزن × 0.66 (تم التصحيح)", t: "كل 8 ساعات" },
  { id: "ceph250", n: "سيفاليكسين (Cephalexin) 250mg/5ml", f: 0.33, eq: "الوزن × 0.33 (تم التصحيح)", t: "كل 8 ساعات" },
  { id: "cefadr", n: "سيفادروكسيل (Cefadroxil) 250mg/5ml", f: 0.6, eq: "الوزن × 0.6", t: "كل 12 ساعة" },
  { id: "cefac125", n: "سيفاكلور (Cefaclor) 125mg/5ml", f: 0.24, eq: "الوزن × 0.24", t: "كل 8 ساعات (3 مرات باليوم)" },
  { id: "cefac250", n: "سيفاكلور (Cefaclor) 250mg/5ml", f: 0.12, eq: "الوزن × 0.12", t: "كل 8 ساعات (3 مرات باليوم)" },
  { id: "cefur125", n: "سيفيوروكزيم (Cefuroxime) 125mg/5ml", f: 0.4, eq: "الوزن × 0.4", t: "كل 12 ساعة (مرتان باليوم)" },
  { id: "cefur250", n: "سيفيوروكزيم (Cefuroxime) 250mg/5ml", f: 0.2, eq: "الوزن × 0.2", t: "كل 12 ساعة (مرتان باليوم)" },
  { id: "cefp50", n: "سيفبودوكسيم (Cefpodoxime) 50mg/5ml", f: 0.5, eq: "الوزن × 0.5", t: "كل 12 ساعة (مرتان باليوم)" },
  { id: "cefp100", n: "سيفبودوكسيم (Cefpodoxime) 100mg/5ml", f: 0.25, eq: "الوزن × 0.25", t: "كل 12 ساعة (مرتان باليوم)" },
  { id: "clari", n: "كلاريثروميسين (Clarithromycin) 125mg/5ml", f: 0.3, eq: "الوزن × 0.3", t: "كل 12 ساعة (مرتان باليوم)" },
  { id: "eryth", n: "إريثرومايسين (Erythromycin) 200mg/5ml", f: 0.25, eq: "الوزن × 0.25", t: "كل 6 ساعات (4 مرات باليوم)" },
  { id: "novom", n: "No-Vomit (دومبيريدون) 5mg/5ml", f: 0.2, eq: "الوزن × 0.2", t: "كل 8 ساعات قبل الأكل" },
  // إضافات عالمية
  { id: "ondan", n: "⭐ أوندانسيترون (Zofran) 4mg/5ml", f: 0.187, eq: "0.15 ملغ/كغ", t: "كل 8 ساعات للقيء الشديد" },
  { id: "cetir", n: "⭐ سيتريزين شراب (Cetirizine) 5mg/5ml", f: 0.25, eq: "2.5 مل (2-5 سنوات) / 5-10 مل (+6 سنوات)", t: "مرة واحدة ليلاً للحساسية" },
  { id: "lorat", n: "⭐ لوراتادين شراب (Loratadine) 5mg/5ml", f: 0.2, eq: "5 مل (<30 كغ) / 10 مل (>30 كغ)", t: "مرة واحدة باليوم" },
  { id: "ambrox", n: "⭐ أمبروكسول (Ambroxol) 15mg/5ml", f: 0.2, eq: "2.5-5 مل حسب العمر", t: "مذيب بلغم بعد الأكل" }
];

/* دالة حساب معدل تقطير المغذي الوريدي (IV Drip Rate) */
function calcIvDrip(volumeMl, hours, dropFactor = 20) {
  if (!volumeMl || !hours || hours <= 0) return null;
  const mlPerHr = (volumeMl / hours).toFixed(1);
  const gttPerMin = Math.round((volumeMl * dropFactor) / (hours * 60));
  return { mlPerHr, gttPerMin };
}

/* دالة عرض المغذيات الوريدية */
function renderIvList() {
  const ivGrid = document.getElementById("ivGrid");
  if (!ivGrid) return;
  ivGrid.innerHTML = ivData
    .map((x) => `<div class="mini-card"><strong>${x.n}</strong>${x.d}</div>`)
    .join("");
}

/* دالة حساب جرعة الشراب */
function updateSyrupCalc() {
  const ds = document.getElementById("drugSelect");
  const wInput = document.getElementById("childWeight");
  const res = document.getElementById("calcResult");
  if (!ds || !wInput || !res) return;

  const w = parseFloat(wInput.value) || 0;
  const s = syrupsData.find((x) => x.id === ds.value);
  if (!s || w <= 0) {
    res.innerHTML = `<div class="result-main">-- مل (cc)</div><div>أدخل وزن الطفل بشكل صحيح</div>`;
    return;
  }

  const ml = (w * s.f).toFixed(2);
  const txt = `${s.n}\nالوزن: ${w} كغ\nالجرعة: ${ml} مل (سي سي)\nالتكرار: ${s.t}`;

  res.innerHTML = `
    <div class="result-main">${ml} مل (cc)</div>
    <div style="font-weight:700; margin:4px 0;">${s.t}</div>
    <div style="font-size:0.8rem; color:var(--text-muted); margin-bottom:8px;">المعادلة: ${s.eq}</div>
    <div class="btn-row" style="justify-content:center;">
      <button class="copy-btn" onclick='copyText(${JSON.stringify(txt)}, this)'>📋 نسخ الجرعة</button>
      <button class="print-btn" onclick='printReceipt("جرعة طفل", ${JSON.stringify(txt)})'>🖨️ طباعة</button>
    </div>
  `;
}

/* دالة عرض جدول الشرابات مع البحث */
function renderSyrupsGrid(filter = "") {
  const grid = document.getElementById("syrupGrid");
  if (!grid) return;
  const q = filter.trim().toLowerCase();
  grid.innerHTML = syrupsData
    .filter((s) => s.n.toLowerCase().includes(q))
    .map(
      (s) => `
      <div class="mini-card">
        <strong>${s.n}</strong>
        المعادلة: ${s.eq}<br>
        <small style="color:var(--text-muted)">${s.t}</small>
      </div>`
    )
    .join("");
}

/* التفعيل التلقائي عند تحميل الصفحة */
document.addEventListener("DOMContentLoaded", () => {
  const ds = document.getElementById("drugSelect");
  if (ds) {
    ds.innerHTML = syrupsData.map((s) => `<option value="${s.id}">${s.n}</option>`).join("");
    ds.addEventListener("change", updateSyrupCalc);
  }
  const wInput = document.getElementById("childWeight");
  if (wInput) {
    wInput.addEventListener("input", updateSyrupCalc);
  }
  const syrupSearch = document.getElementById("syrupSearch");
  if (syrupSearch) {
    syrupSearch.addEventListener("input", (e) => renderSyrupsGrid(e.target.value));
  }

  renderIvList();
  updateSyrupCalc();
  renderSyrupsGrid();
});
