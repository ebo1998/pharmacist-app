/* =========================================================
   ملف: data-pregnancy.js
   القسم: الأدوية الآمنة خلال فترة الحمل والإرضاع
   صنع من قبل إبراهيم إسماعيل • #made_by_Ibrahim_Ismail
   ========================================================= */

const pregnancyData = [
  { name: "1- باراسيتامول (Paracetamol)", desc: "مسكن ألم وخافض حرارة (آمن عموماً عند الحاجة)." },
  { name: "2- أموكسيسيلين (Amoxicillin)", desc: "مضاد حيوي آمن." },
  { name: "3- أزيثرومايسين (Azithromycin)", desc: "مضاد حيوي لمن تتحسس من البنسلين." },
  { name: "4- الأنسولين (Insulin)", desc: "علاج السكري." },
  { name: "5- ألفا ميثيل دوبا (Methyldopa)", desc: "خافض لضغط الدم." },
  { name: "6- رانيتيدين (Ranitidine)", desc: "مضاد للحموضة والقرحة (البدائل الأحدث والأكثر توفراً: فاموتيدين أو أوميبرازول)." },
  { name: "7- ميترونيدازول (Metronidazole)", desc: "مطهر للأمعاء ومضاد للبكتيريا اللاهوائية (يُفضل تجنبه في الثلث الأول إلا للضرورة القصوى)." },
  { name: "8- ميكليزين (Meclizine)", desc: "مضاد للغثيان والتقيؤ." },
  { name: "9- لوراتادين (Loratadine)", desc: "مضاد حساسية (يُستخدم بعد الأشهر الثلاثة الأولى وعند الضرورة القصوى)." },
  { name: "10- لاكتولوز (Lactulose)", desc: "ملين لعلاج الإمساك." },
  { name: "11- نيتروفورانتوين (Nitrofurantoin)", desc: "لالتهاب المسالك البولية (يُستبعد خلال الأشهر الستة الأولى، ويُستعمل بعد استنفاد العلاجات الأخرى، مع تجنبه في الأسابيع الأخيرة جداً قبل الولادة إلا بتقييم طبي)." },
  { name: "12- باسكوبان (Buscopan / Hyoscine)", desc: "للمغص والتشنجات (عند الحاجة وبإشراف طبي)." },
  { name: "13- فينتولين (Ventolin / Salbutamol)", desc: "لعلاج الربو وضيق التنفس." },
  { name: "14- فوليك أسيد (Folic Acid)", desc: "للوقاية من فقر الدم وتشوهات الأنبوب العصبي." },
  { name: "15- سيميثيكون (Simethicone)", desc: "للنفخة والغازات (بجرعات صغيرة وعند الحاجة)." },
  { name: "16- الفيتامينات والمعادن الأساسية", desc: "حمض الفوليك، الحديد، الكالسيوم، الأوميغا 3 (الجرعات يحددها الطبيب حصراً — ويجب الابتعاد عن فيتامين A نهائياً طوال فترة الحمل)." },
  // إضافات عالمية مهمة
  { name: "17- سيفاليكسين (Cephalexin) [إضافة]", desc: "مضاد حيوي آمن من مجموعة السيفالوسبورينات (خاصة لالتهابات المسالك البولية والجلد)." },
  { name: "18- فاموتيدين / أوميبرازول [إضافة]", desc: "بدائل ممتازة وآمنة للحموضة وحرقة المعدة في الحمل." },
  { name: "19- لابيتالول / نيفيديبين [إضافة]", desc: "خيارات شائعة وآمنة لخفض ضغط الدم في الحمل إلى جانب الميثيل دوبا." },
  { name: "20- فيتامين B6 (Pyridoxine) [إضافة]", desc: "خيار أول وآمن لتخفيف غثيان الحمل." },
  { name: "21- جافيسكون (Gaviscon) [إضافة]", desc: "آمن جداً لحرقة المعدة السريعة (ألجينات الصوديوم)." }
];

/* دالة عرض أدوية الحمل مع البحث */
function renderPregnancy(filter = "") {
  const grid = document.getElementById("pregGrid");
  if (!grid) return;

  const q = filter.trim().toLowerCase();
  const filtered = pregnancyData.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q)
  );

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="mini-card" style="text-align:center;">لا توجد نتيجة مطابقة للبحث.</div>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (p) => `
      <div class="mini-card">
        <strong>${p.name}</strong>
        ${p.desc}
      </div>`
    )
    .join("");
}

/* التفعيل التلقائي عند تحميل الصفحة */
document.addEventListener("DOMContentLoaded", () => {
  renderPregnancy();
  const pregSearch = document.getElementById("pregSearch");
  if (pregSearch) {
    pregSearch.addEventListener("input", (e) => renderPregnancy(e.target.value));
  }
});
