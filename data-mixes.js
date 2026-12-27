/* =========================================================
   ملف: data-mixes.js
   القسم: خلطاتي الخاصة (7 خلطات جلدية معتمدة)
   صنع من قبل إبراهيم إسماعيل • #made_by_Ibrahim_Ismail
   ========================================================= */

const mixesData = [
  {
    id: "eczema",
    title: "1. علاج الأكزيما (Eczema Treatment)",
    badge: "4 خطوات",
    img: "images/eczema.jpg",
    steps: [
      {
        h: "كريم هايدروكورتيزون 1% (Hydrocortisone 1% Cream)",
        p: "طبقة خفيفة مرة أو مرتين باليوم — لمدة 5 إلى 7 أيام.",
        brands: ["HYDROCORTISONE-MDI-CREAM 1% (15g)"]
      },
      {
        h: "حب سيتريزين 10 ملغ (Cetirizine 10mg)",
        p: "حبة واحدة ليلاً — لمدة 5 إلى 7 أيام لتخفيف الحكة.",
        brands: ["Zetrizin 10 (شركة الفارس)"]
      },
      {
        h: "كريم مرطب (Moisturizing Cream)",
        p: "مرتان باليوم وخاصة بعد الاستحمام — لمدة 4 إلى 5 أيام.",
        brands: [
          "CeraVe Moisturising Cream",
          "Bioderma Atoderm Crème Ultra",
          "NIVEA Creme",
          "COSRX Snail 92"
        ]
      },
      {
        h: "كلامين لوشن (Calamine Lotion)",
        p: "مرتان إلى ثلاث مرات باليوم لتهدئة الحكة.",
        brands: ["Elegant CALARISE (100ml)"]
      }
    ],
    note: "⚠️ ملاحظة مهمة للمريض: ممنوع الحليب ومشتقاته من الألبان كلها، والبهارات، والبيبسي ومشتقاتها حتى اكتمال المعالجة."
  },

  {
    id: "tinea",
    title: "2. علاج سعفة الرأس (Tinea Capitis)",
    badge: "فطريات فروة الرأس",
    img: "images/tinea.jpg",
    steps: [
      {
        h: "حب تيربينافين 250 ملغ (Terbinafine 250mg)",
        p: "حبة واحدة مرة واحدة باليوم — لمدة 4 إلى 6 أسابيع.",
        brands: ["Terbina 250 (السعد)"]
      },
      {
        h: "شامبو كيتوكونازول 2% (Ketoconazole 2% Shampoo)",
        p: "من 3 إلى 4 مرات بالأسبوع — حتى 4 أسابيع.",
        brands: ["KETORAL 2% (bilim)", "Ketonaz 2% (Pharmaline)"]
      },
      {
        h: "حب سيتريزين 10 ملغ (Cetirizine 10mg)",
        p: "حبة واحدة ليلاً عند زيادة الحكة.",
        brands: ["Zetrizin 10"]
      }
    ],
    note: "⚠️ تنويه مهم للمريض: يجب تنظيف المشط وغطاء وسادة النوم بانتظام لتجنب تكرار العدوى."
  },

  {
    id: "pigmentation",
    title: "3. علاج تصبغات بشرة الوجه (Facial Pigmentation)",
    badge: "عناية وتفتيح",
    img: "images/pigmentation.jpg",
    steps: [
      {
        h: "حمض الأزيليك 10% (Azelaic Acid 10%)",
        p: "طبقة خفيفة ليلاً. بالبداية يُستخدم يوماً بعد يوم لتفادي التهيج.",
        brands: ["Anua Azelaic Acid 10 + Hyaluron"]
      },
      {
        h: "سيروم نياسيناميد 5% (Niacinamide 5%)",
        p: "كل صباح.",
        brands: ["The Purest Solutions 5%", "The Ordinary Niacinamide 5%"]
      },
      {
        h: "واقي شمس (Sunscreen SPF 50+)",
        p: "كل يوم صباحاً، وإذا خارج البيت يُجدد كل ساعتين إلى 3 ساعات.",
        brands: ["Avène Fluide SPF 50+", "Eucerin Sensitive Protect SPF 50+"]
      },
      {
        h: "غسول ومرطب وجه",
        p: "غسل الوجه مرتين باليوم مع ترطيب مناسب.",
        brands: ["CeraVe", "Bioderma Atoderm", "NIVEA", "COSRX Snail 92"]
      }
    ],
    note: ""
  },

  {
    id: "fungal",
    title: "4. علاج الفطريات الجلدية (Fungal Infection)",
    badge: "مضاد فطري",
    img: "images/fungal.jpg",
    steps: [
      {
        h: "كريم تيربينافين 1% (Terbinafine 1% Cream)",
        p: "مرة واحدة على المنطقة المصابة، ومرتان على أطراف المنطقة لمدة أسبوعين.",
        brands: ["LAMIFEN 1% (جمجوم فارما)"]
      },
      {
        h: "حب سيتريزين 10 ملغ (Cetirizine 10mg)",
        p: "حبة واحدة مرة واحدة ليلاً لتخفيف الحكة.",
        brands: ["Zetrizin 10"]
      },
      {
        h: "بودرة كلوتريمازول 1% (Clotrimazole 1% Powder)",
        p: "مرة واحدة باليوم لامتصاص الرطوبة ومقاومة الفطريات.",
        brands: ["CLOTRIMAZOLE Powder 1% - 50g (شركة العاصي)"]
      }
    ],
    note: "⚠️ تنويه مهم للمريض: يجب المحافظة على المنطقة المصابة جافة ونظيفة مرتين باليوم وتجنب الرطوبة."
  },

  {
    id: "vitiligo",
    title: "5. علاج البهاق (Vitiligo Treatment)",
    badge: "علاج طويل الأمد",
    img: "images/vitiligo.jpg",
    steps: [
      {
        h: "مرهم تاكروليموس 0.1% (Tacrolimus Ointment 0.1%)",
        p: "مرتان باليوم على المناطق المصابة.",
        brands: ["Protopic 0.1% (60g - LEO)", "Talimus Sterile 0.1% (5g - ajanta)"]
      },
      {
        h: "كريم / مرهم موميتازون فيروات 0.1% (Mometasone Furoate)",
        p: "مرتان باليوم — حتى 4 أسابيع.",
        brands: ["إليكا (Elica) 0.1% مرهم 30 جم (جمجوم فارما)"]
      },
      {
        h: "واقي شمس (Sunscreen SPF 50+)",
        p: "كل يوم صباحاً لحماية البشرة والمناطق المصابة من أشعة الشمس.",
        brands: ["Avène Fluide SPF 50+", "Eucerin Sensitive Protect SPF 50+"]
      },
      {
        h: "العلاج الضوئي (NB-UVB Phototherapy)",
        p: "جلسات من مرتين إلى 3 مرات بالأسبوع. تبدأ النتائج بعد 3 أشهر ومدة العلاج من 6 أشهر إلى سنة.",
        brands: ["NB-UVB جهاز العلاج الضوئي"]
      }
    ],
    note: ""
  },

  {
    id: "scabies",
    title: "6. خلطة علاج الجرب (Scabies Treatment)",
    badge: "3 أيام",
    img: "images/scabies.jpg",
    steps: [
      {
        h: "الخلطة الثلاثية الأساسية",
        p: "تُخلط وتُدهن مرتين باليوم لمدة 3 أيام.",
        brands: [
          "هيوراكس (Huarax Skin Cream - Crotamiton)",
          "بيرمثرين 5% (Permethrin 5% Cream)",
          "هايدروكورتيزون (aquax-H)"
        ]
      },
      {
        h: "كريم أو مرهم الكبريت (Sulfur Cream/Ointment)",
        p: "التركيز: 10% للكبار و5% للأطفال.",
        brands: ["De La Cruz 10% Sulfur (73.7g)"]
      },
      {
        h: "الاستحمام بعد انتهاء الـ 3 أيام",
        p: "يستحم المريض بصابون الكبريت لإزالة آثار الخلطة.",
        brands: ["أوتال صابون كبريت للشعر والجلد (OTACI)"]
      }
    ],
    note: "⚠️ ملاحظة: يمكن استخدام مرطب لطيف مثل COSRX Hyaluronic Acid بعد انتهاء العلاج إذا حدث جفاف."
  },

  {
    id: "diaper",
    title: "7. خلطة احمرار وتسلخ بين الرجلين — المشك (Diaper Rash / Intertrigo)",
    badge: "SDI العراق",
    img: "images/diaper.jpg",
    steps: [
      {
        h: "الخلطة الثلاثية (بكميات متساوية)",
        p: "لتخفيف الاحمرار والالتهاب ومقاومة البكتيريا والفطريات.",
        brands: [
          "Hydrocortone Skin Cream 15g (SDI)",
          "Fugidin Cream 15g (SDI)",
          "Nystacort Cream 15g (SDI)"
        ]
      }
    ],
    note: ""
  }
];

/* دالة عرض الخلطات مع البحث وأزرار النسخ والطباعة */
function renderMixes(filter = "") {
  const container = document.getElementById("mixesContainer");
  if (!container) return;

  const q = filter.trim().toLowerCase();
  const filtered = mixesData.filter(
    (m) =>
      m.title.toLowerCase().includes(q) ||
      JSON.stringify(m.steps).toLowerCase().includes(q)
  );

  if (filtered.length === 0) {
    container.innerHTML = `<div class="mini-card" style="text-align:center;">لا توجد خلطة مطابقة للبحث.</div>`;
    return;
  }

  container.innerHTML = filtered
    .map((m) => {
      const plainText = [
        m.title,
        ...m.steps.map((s) => `- ${s.h}: ${s.p}`),
        m.note || ""
      ]
        .filter(Boolean)
        .join("\n");

      const stepsHtml = m.steps
        .map(
          (s) => `
          <div class="step">
            <h4>${s.h}</h4>
            <p>${s.p}</p>
            <div class="brands">
              ${s.brands.map((b) => `<span class="brand-tag">${b}</span>`).join("")}
            </div>
          </div>`
        )
        .join("");

      return `
        <div class="card">
          <div class="card-header">
            <div class="card-title">${m.title}</div>
            <div class="btn-row">
              <span class="badge">${m.badge}</span>
              <button class="copy-btn" onclick='copyText(${JSON.stringify(plainText)}, this)'>📋 نسخ</button>
              <button class="print-btn" onclick='printReceipt(${JSON.stringify(m.title)}, ${JSON.stringify(plainText)})'>🖨️ طباعة</button>
            </div>
          </div>
          <img class="case-img" src="${m.img}" alt="${m.title}" onerror="this.style.display='none'">
          ${stepsHtml}
          ${m.note ? `<div class="note-box">${m.note}</div>` : ""}
        </div>`;
    })
    .join("");
}

/* تفعيل البحث والعرض التلقائي عند تحميل الصفحة */
document.addEventListener("DOMContentLoaded", () => {
  renderMixes();
  const mixSearch = document.getElementById("mixSearch");
  if (mixSearch) {
    mixSearch.addEventListener("input", (e) => renderMixes(e.target.value));
  }
});
