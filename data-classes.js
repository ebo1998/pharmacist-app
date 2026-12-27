/* =========================================================
   ملف: data-classes.js
   القسم: موسوعة التصنيف الدوائي الشاملة (24 Class)
   صنع من قبل إبراهيم إسماعيل • #made_by_Ibrahim_Ismail
   ========================================================= */

const classesData = [
  {
    id: 1,
    name: "1. المسكنات وخافضات الحرارة (Analgesics & Antipyretics)",
    drugs: "Paracetamol (Panadol), Ibuprofen (Brufen), Diclofenac (Voltaren), Mefenamic Acid (Ponstan), Meloxicam, Celecoxib, Ketorolac."
  },
  {
    id: 2,
    name: "2. المضادات الحيوية (Antibiotics)",
    drugs: "Amoxicillin, Augmentin (Co-amoxiclav), Azithromycin, Clarithromycin, Cefixime, Cefdinir, Cephalexin, Cefadroxil, Cefuroxime, Cefpodoxime, Ceftriaxone, Ciprofloxacin, Levofloxacin."
  },
  {
    id: 3,
    name: "3. مضادات الفطريات (Antifungals)",
    drugs: "Terbinafine (Lamifen/Terbina), Ketoconazole (Ketoral), Clotrimazole, Fluconazole, Itraconazole, Miconazole, Nystatin."
  },
  {
    id: 4,
    name: "4. مضادات الفيروسات والطفيليات (Antivirals & Antiparasitics)",
    drugs: "Acyclovir, Valacyclovir, Metronidazole (Flagyl), Albendazole, Mebendazole, Permethrin, Ivermectin."
  },
  {
    id: 5,
    name: "5. مضادات الهيستامين والحساسية (Antihistamines)",
    drugs: "Cetirizine (Zetrizin), Levocetirizine, Loratadine, Desloratadine, Fexofenadine, Chlorpheniramine (Allermine), Diphenhydramine."
  },
  {
    id: 6,
    name: "6. أدوية الجهاز التنفسي والسعال (Respiratory)",
    drugs: "Salbutamol (Ventolin), Ambroxol, Bromhexine, Carbocisteine, Ivy Leaf Extract (Prospan), Montelukast (Singulair), Budesonide."
  },
  {
    id: 7,
    name: "7. أدوية المعدة والحموضة والقرحة (PPIs & Antacids)",
    drugs: "Omeprazole (Losec), Esomeprazole (Nexium), Pantoprazole (Controloc), Lansoprazole, Famotidine, Gaviscon (Sodium Alginate)."
  },
  {
    id: 8,
    name: "8. أدوية القيء والإسهال والقولون (GI Drugs)",
    drugs: "Domperidone (No-Vomit/Motilium), Ondansetron (Zofran), Metoclopramide (Plasil), Loperamide, Hyoscine (Buscopan), Mebeverine, Simethicone, Lactulose."
  },
  {
    id: 9,
    name: "9. أدوية الضغط والقلب (Antihypertensives)",
    drugs: "Amlodipine, Bisoprolol (Concor), Valsartan (Diovan), Losartan, Candesartan, Captopril, Enalapril, Methyldopa, Labetalol, Nifedipine."
  },
  {
    id: 10,
    name: "10. مدرات البول (Diuretics)",
    drugs: "Furosemide (Lasix), Spironolactone, Hydrochlorothiazide (HCT), Indapamide, Torsemide."
  },
  {
    id: 11,
    name: "11. أدوية الكوليسترول والدهون (Statins & Lipid-Lowering)",
    drugs: "Atorvastatin (Lipitor), Rosuvastatin (Crestor), Simvastatin (Zocor), Ezetimibe, Fenofibrate."
  },
  {
    id: 12,
    name: "12. أدوية السكري (Antidiabetics)",
    drugs: "Metformin (Glucophage), Glimepiride (Amaryl), Gliclazide (Diamicron), Sitagliptin, Empagliflozin (Jardiance), Dapagliflozin, Insulin."
  },
  {
    id: 13,
    name: "13. مميعات الدم (Anticoagulants & Antiplatelets)",
    drugs: "Aspirin (Low dose), Clopidogrel (Plavix), Ticagrelor (Brilinta), Rivaroxaban (Xarelto), Apixaban, Warfarin, Enoxaparin."
  },
  {
    id: 14,
    name: "14. الغدة الدرقية والهرمونات (Endocrine & Thyroid)",
    drugs: "Levothyroxine (Euthyrox/Eltroxin), Carbimazole, Propylthiouracil (PTU), Progesterone."
  },
  {
    id: 15,
    name: "15. الكورتيكوستيرويدات (Corticosteroids)",
    drugs: "Hydrocortisone, Mometasone (Elica), Betamethasone, Prednisolone, Dexamethasone, Methylprednisolone."
  },
  {
    id: 16,
    name: "16. أدوية المفاصل والنقرس والعظام (Musculoskeletal)",
    drugs: "Allopurinol, Febuxostat, Colchicine, Glucosamine, Chondroitin, Alendronate (Fosamax), Orphenadrine, Baclofen."
  },
  {
    id: 17,
    name: "17. أدوية الجلدية والموضعية (Dermatology)",
    drugs: "Tacrolimus (Protopic), Azelaic Acid, Sulfur Cream, Calamine Lotion, Fusidic Acid (Fucidin/Fugidin), Nystacort, Crotamiton (Huarax)."
  },
  {
    id: 18,
    name: "18. أدوية العيون والأذن والأنف (ENT & Ophthalmic)",
    drugs: "Tobramycin, Ofloxacin, Moxifloxacin Drops, Xylometazoline (Otrivin), Fluticasone Nasal Spray, Mometasone Nasal Spray, Artificial Tears."
  },
  {
    id: 19,
    name: "19. أدوية الأعصاب والصرع (CNS & Neurology)",
    drugs: "Levetiracetam (Keppra), Carbamazepine (Tegretol), Pregabalin (Lyrica), Gabapentin, Valproate (Depakine), Betahistine (Betaserc)."
  },
  {
    id: 20,
    name: "20. مضادات الاكتئاب والقلق (Psychiatry)",
    drugs: "Escitalopram (Cipralex), Sertraline, Fluoxetine (Prozac), Paroxetine, Amitriptyline, Duloxetine."
  },
  {
    id: 21,
    name: "21. أدوية المسالك البولية والبروستات (Urology)",
    drugs: "Tamsulosin (Omnic), Finasteride, Nitrofurantoin, Solifenacin, Mirabegron, Sildenafil, Tadalafil."
  },
  {
    id: 22,
    name: "22. الأدوية النسائية (Gynecology)",
    drugs: "Tranexamic Acid, Folic Acid, Dydrogesterone (Duphaston), Clomiphene, Combined Oral Contraceptives, Miconazole Vaginal."
  },
  {
    id: 23,
    name: "23. الفيتامينات والمعادن والمكملات (Vitamins & Minerals)",
    drugs: "Vitamin D3, B12, B-Complex, Vitamin C, Folic Acid, Iron, Calcium, Magnesium, Zinc, Omega-3, Collagen, Biotin."
  },
  {
    id: 24,
    name: "24. المحاليل الوريدية والطوارئ (IV Fluids & Emergency)",
    drugs: "Normal Saline 0.9%, Ringer Lactate, Dextrose 5% & 10%, Paracetamol IV, Metronidazole IV, Adrenaline, Atropine, Hydrocortisone Vial."
  }
];

/* دالة عرض الـ 24 Class مع البحث الفوري */
function renderClasses(filter = "") {
  const grid = document.getElementById("classesGrid");
  if (!grid) return;

  const q = filter.trim().toLowerCase();
  const filtered = classesData.filter(
    (c) =>
      c.name.toLowerCase().includes(q) ||
      c.drugs.toLowerCase().includes(q)
  );

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="mini-card" style="text-align:center;">لا توجد نتيجة مطابقة للبحث.</div>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (c) => `
      <div class="mini-card">
        <strong>${c.name}</strong>
        <span style="color:var(--text-muted); font-size:0.83rem;">${c.drugs}</span>
      </div>`
    )
    .join("");
}

/* التفعيل التلقائي عند تحميل الصفحة */
document.addEventListener("DOMContentLoaded", () => {
  renderClasses();
  const classSearch = document.getElementById("classSearch");
  if (classSearch) {
    classSearch.addEventListener("input", (e) => renderClasses(e.target.value));
  }
});
