/* =========================================================
   ملف: data-companies.js
   قسم الشركات الدوائية العالمية والعربية والعراقية
   صنع من قبل إبراهيم إسماعيل • #made_by_Ibrahim_Ismail
   ========================================================= */

const DEFAULT_COMPANIES_DATA = [
  // 1. شركات عالمية (Multinational)
  { id: "co_az", name: "AstraZeneca (أسترازينيكا)", origin: "عالمية (بريطانيا/السويد)", category: "عالمية", products: [
    { id: "p_az1", name: "Nexium 40mg", form: "أقراص / فيال", note: "Esomeprazole - قرحة وحموضة المعدة", images: [] },
    { id: "p_az2", name: "Crestor 10mg / 20mg", form: "أقراص", note: "Rosuvastatin - الكوليسترول والدهون", images: [] },
    { id: "p_az3", name: "Symbicort Turbuhaler", form: "بخاخ", note: "Budesonide/Formoterol - الربو", images: [] }
  ]},
  { id: "co_pfz", name: "Pfizer (فايزر)", origin: "عالمية (أمريكا)", category: "عالمية", products: [
    { id: "p_pf1", name: "Lipitor 20mg / 40mg", form: "أقراص", note: "Atorvastatin - خافض للكوليسترول", images: [] },
    { id: "p_pf2", name: "Zithromax", form: "شراب / كبسول", note: "Azithromycin - مضاد حيوي", images: [] }
  ]},
  { id: "co_gsk", name: "GSK (جي إس كيه)", origin: "عالمية (بريطانيا)", category: "عالمية", products: [
    { id: "p_gsk1", name: "Augmentin 1g / 625mg / شراب", form: "أقراص / شراب", note: "Amoxicillin + Clavulanic Acid", images: [] },
    { id: "p_gsk2", name: "Ventolin Inhaler", form: "بخاخ", note: "Salbutamol - موسع قصبات", images: [] }
  ]},
  { id: "co_san", name: "Sanofi (سانوفي)", origin: "عالمية (فرنسا)", category: "عالمية", products: [
    { id: "p_san1", name: "Plavix 75mg", form: "أقراص", note: "Clopidogrel - مميع دم", images: [] },
    { id: "p_san2", name: "Lantus SoloStar", form: "قلم أنسولين", note: "Insulin Glargine", images: [] }
  ]},
  { id: "co_nov", name: "Novartis (نوفارتس)", origin: "عالمية (سويسرا)", category: "عالمية", products: [
    { id: "p_nov1", name: "Exforge 5/160", form: "أقراص", note: "Amlodipine/Valsartan - الضغط", images: [] },
    { id: "p_nov2", name: "Voltaren", form: "إبر / جل / تحاميل", note: "Diclofenac Sodium", images: [] }
  ]},
  { id: "co_bayer", name: "Bayer (باير)", origin: "عالمية (ألمانيا)", category: "عالمية", products: [
    { id: "p_bay1", name: "Xarelto 15mg / 20mg", form: "أقراص", note: "Rivaroxaban - مميع دم", images: [] },
    { id: "p_bay2", name: "Aspirin Protect 100mg", form: "أقراص", note: "Acetylsalicylic Acid", images: [] }
  ]},
  { id: "co_abb", name: "Abbott (أبوت)", origin: "عالمية (أمريكا)", category: "عالمية", products: [
    { id: "p_abb1", name: "Duphaston 10mg", form: "أقراص", note: "Dydrogesterone - نسائية", images: [] },
    { id: "p_abb2", name: "Klacid 500mg / شراب", form: "أقراص / شراب", note: "Clarithromycin", images: [] }
  ]},
  { id: "co_msd", name: "MSD (إم إس دي)", origin: "عالمية (أمريكا)", category: "عالمية", products: [] },
  { id: "co_roche", name: "Roche (روش)", origin: "عالمية (سويسرا)", category: "عالمية", products: [] },
  { id: "co_serv", name: "Servier (سيرفييه)", origin: "عالمية (فرنسا)", category: "عالمية", products: [
    { id: "p_srv1", name: "Daflon 500mg", form: "أقراص", note: "للبواسير والدوالي", images: [] },
    { id: "p_srv2", name: "Coversyl 5mg", form: "أقراص", note: "Perindopril - الضغط", images: [] }
  ]},
  { id: "co_lilly", name: "Eli Lilly (إيلي ليلي)", origin: "عالمية (أمريكا)", category: "عالمية", products: [] },
  { id: "co_novo", name: "Novo Nordisk (نوفو نورديسك)", origin: "عالمية (الدنمارك)", category: "عالمية", products: [] },
  { id: "co_boeh", name: "Boehringer Ingelheim", origin: "عالمية (ألمانيا)", category: "عالمية", products: [] },
  { id: "co_takeda", name: "Takeda (تاكيدا)", origin: "عالمية (اليابان)", category: "عالمية", products: [] },
  { id: "co_merck", name: "Merck (ميرك)", origin: "عالمية (ألمانيا)", category: "عالمية", products: [] },

  // 2. شركات عربية وإقليمية شائعة في العراق
  { id: "co_hikma", name: "Hikma (الحكمة)", origin: "عربية (الأردن)", category: "عربية", products: [
    { id: "p_hk1", name: "Omnicef (Cefdinir)", form: "شراب / كبسول", note: "مضاد حيوي", images: [] }
  ]},
  { id: "co_dar", name: "Dar Al Dawa (دار الدواء)", origin: "عربية (الأردن)", category: "عربية", products: [] },
  { id: "co_jpm", name: "JPM (الأردنية لإنتاج الأدوية)", origin: "عربية (الأردن)", category: "عربية", products: [] },
  { id: "co_tabuk", name: "Tabuk (تبوك الدوائية)", origin: "عربية (السعودية)", category: "عربية", products: [] },
  { id: "co_spim", name: "SPIMACO (الدوائية سبيماكو)", origin: "عربية (السعودية)", category: "عربية", products: [] },
  { id: "co_jul", name: "Julphar (جلفار)", origin: "عربية (الإمارات)", category: "عربية", products: [] },
  { id: "co_neoph", name: "Neopharma (نيوفارما)", origin: "عربية (الإمارات)", category: "عربية", products: [] },
  { id: "co_acino", name: "Acino (أسينو)", origin: "أوروبية (سويسرا)", category: "عالمية", products: [] },
  { id: "co_deva", name: "Deva (ديفا)", origin: "تركية", category: "إقليمية", products: [] },
  { id: "co_abdi", name: "Abdi Ibrahim (عبدي إبراهيم)", origin: "تركية", category: "إقليمية", products: [] },
  { id: "co_nobel", name: "Nobel (نوبل)", origin: "تركية", category: "إقليمية", products: [] },

  // 3. شركات ومصانع عراقية
  { id: "co_sdi", name: "SDI (سامراء للأدوية)", origin: "عراقية (سامراء)", category: "عراقية", products: [
    { id: "p_sdi1", name: "Samacyclin / Samapenem", form: "أشكال متعددة", note: "إنتاج الشركة العامة لصناعة الأدوية في سامراء", images: [] }
  ]},
  { id: "co_pioneer", name: "Pioneer (بايونير)", origin: "عراقية (السليمانية)", category: "عراقية", products: [] },
  { id: "co_awa", name: "Awa Medica (أوا ميديكا)", origin: "عراقية (أربيل)", category: "عراقية", products: [] },
  { id: "co_safa", name: "Al-Safa (الصفا)", origin: "عراقية", category: "عراقية", products: [] },
  { id: "co_kindi", name: "Al-Kindi (الكندي)", origin: "عراقية", category: "عراقية", products: [] },
  { id: "co_nin", name: "Nineveh Pharma (نينوى)", origin: "عراقية", category: "عراقية", products: [] },
  { id: "co_med", name: "Al-Mansour / Baghdad Pharma", origin: "عراقية", category: "عراقية", products: [] }
];
