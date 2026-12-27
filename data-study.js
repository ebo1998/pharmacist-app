/* =========================================================
   ملف: data-study.js
   القسم: دليل طالب الصيدلة (المراحل الخمس + أهم المراجع)
   صنع من قبل إبراهيم إسماعيل • #made_by_Ibrahim_Ismail
   ========================================================= */

const studyData = [
  {
    year: "المرحلة الأولى (Year 1)",
    focus: "التأسيس العلمي ومبادئ الصيدلة",
    subjects: [
      "التشريح البشري (Human Anatomy)",
      "علم الأحياء (Biology)",
      "الكيمياء العامة والتحليلية (General & Analytical Chemistry)",
      "الرياضيات الطبية والحسابات الصيدلانية (Pharmaceutical Calculations)",
      "مبادئ الصيدلة والمصطلحات الطبية (Medical Terminology)"
    ],
    tip: "ركّز على الحسابات الصيدلانية والمصطلحات الطبية لأنها أساس كل المراحل الجاية."
  },
  {
    year: "المرحلة الثانية (Year 2)",
    focus: "وظائف الأعضاء والصيدلانيات",
    subjects: [
      "علم وظائف الأعضاء (Physiology)",
      "الكيمياء العضوية (Organic Chemistry)",
      "الصيدلانيات (Pharmaceutics)",
      "علم العقاقير (Pharmacognosy)",
      "الأحياء المجهرية الأساسية (Microbiology)"
    ],
    tip: "فهمك لوظائف الأعضاء (Physiology) راح يسهّل عليك علم الأدوية (Pharmacology) بشكل كبير."
  },
  {
    year: "المرحلة الثالثة (Year 3)",
    focus: "بداية علم الأدوية والتصنيع",
    subjects: [
      "علم الأدوية 1 (Pharmacology I)",
      "الكيمياء الحياتية (Biochemistry)",
      "تكنولوجيا الصيدلة (Pharmaceutical Technology)",
      "الكيمياء اللاعضوية الصيدلانية (Inorganic Chemistry)",
      "الفطريات والطفيليات والفيروسات"
    ],
    tip: "ابدأ تربط بين آلية عمل الدواء (Mechanism of Action) وبين الأمثلة التجارية الموجودة بالصيدلية."
  },
  {
    year: "المرحلة الرابعة (Year 4)",
    focus: "الربط السريري والكيمياء الصيدلانية",
    subjects: [
      "علم الأدوية 2 (Pharmacology II)",
      "الكيمياء الصيدلانية (Medicinal Chemistry)",
      "الصيدلة السريرية (Clinical Pharmacy)",
      "علم السموم (Toxicology)",
      "الصيدلة الصناعية (Industrial Pharmacy)"
    ],
    tip: "التدريب الصيفي بالصيدلية في هذه المرحلة يثبت معلوماتك العملية ويزيد ثقتك بصرف الوصفات."
  },
  {
    year: "المرحلة الخامسة (Year 5)",
    focus: "الصيدلة العلاجية والتدريب السريري",
    subjects: [
      "الصيدلة العلاجية (Therapeutics)",
      "التدريب السريري في المستشفيات (Hospital Training)",
      "حركية الدواء السريرية (Clinical Pharmacokinetics)",
      "الأدوية اللاوصفية (OTC & Community Pharmacy)",
      "مشروع التخرج (Graduation Project)"
    ],
    tip: "أهم مراجعك للتطبيق العملي: BNF وBNFC للأطفال، ودليل UpToDate وDrugs.com للتداخلات."
  }
];

/* دالة عرض المراحل الخمس */
function renderStudy() {
  const grid = document.getElementById("studyGrid");
  if (!grid) return;

  grid.innerHTML = studyData
    .map(
      (s) => `
      <div class="mini-card">
        <strong>${s.year}</strong>
        <div style="font-size:0.8rem; color:var(--warning); font-weight:700; margin-bottom:6px;">${s.focus}</div>
        <ul style="padding-inline-start:18px; margin-bottom:8px; color:var(--text-muted); font-size:0.83rem;">
          ${s.subjects.map((sub) => `<li>${sub}</li>`).join("")}
        </ul>
        <div style="font-size:0.8rem; background:var(--bg-card); padding:6px 8px; border-radius:7px; border-inline-start:3px solid var(--accent);">
          💡 ${s.tip}
        </div>
      </div>`
    )
    .join("");
}

/* التفعيل التلقائي عند تحميل الصفحة */
document.addEventListener("DOMContentLoaded", renderStudy);
