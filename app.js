/* =========================================================
   ملف: app.js
   المحرك الرئيسي: الساعة، الإعدادات، اللغات، الثيمات، النسخ والطباعة
   صنع من قبل إبراهيم إسماعيل • #made_by_Ibrahim_Ismail
   ========================================================= */

/* 1. الساعة الحية */
function updateClock() {
  const el = document.getElementById("liveClock");
  if (!el) return;
  const now = new Date();
  el.textContent = now.toLocaleTimeString("ar-IQ", {
    hour: "2-digit",
    minute: "2-digit"
  });
}

/* 2. القائمة الجانبية للإعدادات */
function toggleDrawer() {
  const drawer = document.getElementById("drawer");
  const backdrop = document.getElementById("backdrop");
  if (drawer) drawer.classList.toggle("open");
  if (backdrop) backdrop.classList.toggle("open");
}

/* 3. وضع الإضاءة (نهاري / ليلي / راينبو / تلقائي) */
function setMode(mode) {
  document.body.classList.remove("mode-day", "mode-rainbow");
  if (mode === "day") {
    document.body.classList.add("mode-day");
  } else if (mode === "rainbow") {
    document.body.classList.add("mode-rainbow");
  } else if (mode === "auto") {
    const h = new Date().getHours();
    if (h >= 6 && h < 18) document.body.classList.add("mode-day");
  }
  localStorage.setItem("pharma_mode", mode);

  document.querySelectorAll(".mode-pill").forEach((btn) => {
    btn.classList.remove("active");
    if (btn.dataset.mode === mode) btn.classList.add("active");
  });
}

/* 4. الخط */
function applyFont(fontCss) {
  document.documentElement.style.setProperty("--app-font", fontCss);
  localStorage.setItem("pharma_font", fontCss);
}

/* 5. تصاميم وألوان الصفحة */
const appDesigns = [
  { name: "1. السماوي الداكن (Cyber Teal)", bg: "#0b1120", card: "#131c31", pri: "#06b6d4", sec: "#8b5cf6", rad: "16px" },
  { name: "2. الزمردي الطبي (Medical Emerald)", bg: "#061814", card: "#0d2822", pri: "#10b981", sec: "#0ea5e9", rad: "18px" },
  { name: "3. الملكي البنفسجي (Royal Amethyst)", bg: "#120b24", card: "#1d1338", pri: "#a855f7", sec: "#ec4899", rad: "20px" },
  { name: "4. الذهبي الفاخر (Obsidian Gold)", bg: "#111111", card: "#1c1917", pri: "#f59e0b", sec: "#d97706", rad: "14px" },
  { name: "5. الأزرق المحيطي (Deep Ocean)", bg: "#071326", card: "#0f2342", pri: "#38bdf8", sec: "#2563eb", rad: "16px" }
];

function applyDesign(idx) {
  const d = appDesigns[parseInt(idx, 10)] || appDesigns[0];
  document.documentElement.style.setProperty("--bg-main", d.bg);
  document.documentElement.style.setProperty("--bg-card", d.card);
  document.documentElement.style.setProperty("--primary", d.pri);
  document.documentElement.style.setProperty("--secondary", d.sec);
  document.documentElement.style.setProperty("--card-radius", d.rad);
  localStorage.setItem("pharma_design", idx);
}

/* 6. الترجمة الشاملة للغات الخمس */
const i18nApp = {
  ar: {
    dir: "rtl",
    title: "أكاديمية الصيدلة والجرعات الذكية",
    sub: "حساب الجرعات والمغذيات • خلطاتي الخاصة بالصور • أدوية الحمل • 24 Class • المراحل الدراسية • المواعيد والفيتامينات",
    tDosage: "🧮 الجرعات والمغذيات",
    tMixes: "🧪 خلطاتي الخاصة (7)",
    tPreg: "🤰 أدوية الحمل",
    tClasses: "🧬 24 Class",
    tStudy: "🎓 الدراسة (5 مراحل)",
    tSched: "🕒 المواعيد والفيتامينات"
  },
  ckb: {
    dir: "rtl",
    title: "ئەکادیمیای دەرمانسازی و ژەمی زیرەک",
    sub: "ژەم و موغەزی • تێکەڵەکانم بە وێنە • دەرمانی دووگیانی • 24 کڵاس • قۆناغەکانی خوێندن • کات و ڤیتامین",
    tDosage: "🧮 ژەم و موغەزی",
    tMixes: "🧪 تێکەڵەکانم (7)",
    tPreg: "🤰 دەرمانی دووگیانی",
    tClasses: "🧬 24 کڵاس",
    tStudy: "🎓 خوێندن (٥ قۆناغ)",
    tSched: "🕒 کات و ڤیتامین"
  },
  kmr: {
    dir: "rtl",
    title: "ئەکادیمیا دەرمانسازیێ و ژەمێن زیرەک",
    sub: "ژەم و موغەزی • تێکەڵێن من ب وێنە • دەرمانێن دووگیانیێ • 24 کڵاس • خواندن • دەم و ڤیتامین",
    tDosage: "🧮 ژەم و موغەزی",
    tMixes: "🧪 تێکەڵێن من (7)",
    tPreg: "🤰 دەرمانێن دووگیانیێ",
    tClasses: "🧬 24 کڵاس",
    tStudy: "🎓 خواندن (٥ قۆناغ)",
    tSched: "🕒 دەم و ڤیتامین"
  },
  tr: {
    dir: "ltr",
    title: "Akıllı Eczacılık ve Dozaj Akademisi",
    sub: "Dozaj & IV • Özel Karışımlar • Gebelik İlaçları • 24 Sınıf • Eğitim • Saatler & Vitamin",
    tDosage: "🧮 Dozaj & IV",
    tMixes: "🧪 Özel Karışımlar (7)",
    tPreg: "🤰 Gebelik İlaçları",
    tClasses: "🧬 24 Sınıf",
    tStudy: "🎓 Eğitim (5 Yıl)",
    tSched: "🕒 Saatler & Vitamin"
  },
  en: {
    dir: "ltr",
    title: "Smart Pharmacy & Dosage Academy",
    sub: "Dosage & IV • My Mixes • Pregnancy Safe • 24 Classes • Study Guide • Timing & Vitamins",
    tDosage: "🧮 Dosage & IV",
    tMixes: "🧪 My Mixes (7)",
    tPreg: "🤰 Pregnancy Safe",
    tClasses: "🧬 24 Classes",
    tStudy: "🎓 Study (5 Years)",
    tSched: "🕒 Timing & Vitamins"
  }
};

function applyLang(lang) {
  const t = i18nApp[lang] || i18nApp.ar;
  document.documentElement.dir = t.dir;
  document.documentElement.lang = lang;
  const setTxt = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  setTxt("hdrTitle", t.title);
  setTxt("hdrSub", t.sub);
  setTxt("tDosage", t.tDosage);
  setTxt("tMixes", t.tMixes);
  setTxt("tPreg", t.tPreg);
  setTxt("tClasses", t.tClasses);
  setTxt("tStudy", t.tStudy);
  setTxt("tSched", t.tSched);
  localStorage.setItem("pharma_lang", lang);
}

/* 7. التنقل بين التبويبات */
function openTab(id, btn) {
  document.querySelectorAll(".section-content").forEach((s) => s.classList.remove("active"));
  document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
  const target = document.getElementById(id);
  if (target) target.classList.add("active");
  if (btn) btn.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* 8. النسخ السريع */
function copyText(txt, btn) {
  if (!navigator.clipboard) {
    alert("النسخ التلقائي غير مدعوم بهذا المتصفح.");
    return;
  }
  navigator.clipboard.writeText(txt).then(() => {
    if (!btn) return;
    const old = btn.textContent;
    btn.textContent = "✅ تم النسخ";
    setTimeout(() => { btn.textContent = old; }, 1400);
  });
}

/* 9. الطباعة الحرارية (Thermal Receipt) */
function printReceipt(title, body) {
  const area = document.getElementById("printArea");
  if (!area) return;
  area.style.display = "block";
  area.innerHTML = `
    <h3 style="text-align:center; border-bottom:1px dashed #000; padding-bottom:6px;">${title}</h3>
    <pre style="white-space:pre-wrap; font-family:inherit; margin-top:8px;">${body}</pre>
    <p style="text-align:center; margin-top:10px; border-top:1px dashed #000; padding-top:6px; font-size:11px;">
      صنع من قبل إبراهيم إسماعيل • #made_by_Ibrahim_Ismail
    </p>
  `;
  window.print();
  area.style.display = "none";
}

/* 10. تهيئة التطبيق عند التحميل */
document.addEventListener("DOMContentLoaded", () => {
  updateClock();
  setInterval(updateClock, 1000);

  const dSel = document.getElementById("designSelect");
  if (dSel) {
    dSel.innerHTML = appDesigns.map((d, i) => `<option value="${i}">${d.name}</option>`).join("");
    const savedDesign = localStorage.getItem("pharma_design") || "0";
    dSel.value = savedDesign;
    applyDesign(savedDesign);
  }

  const savedMode = localStorage.getItem("pharma_mode") || "night";
  setMode(savedMode);

  const savedFont = localStorage.getItem("pharma_font") || "'Cairo', sans-serif";
  const fSel = document.getElementById("fontSelect");
  if (fSel) fSel.value = savedFont;
  applyFont(savedFont);

  const savedLang = localStorage.getItem("pharma_lang") || "ar";
  const lSel = document.getElementById("langSelect");
  if (lSel) lSel.value = savedLang;
  applyLang(savedLang);
});
