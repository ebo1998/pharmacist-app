    <!-- 1. الجرعات والمغذيات -->
    <div id="tabDosage" class="section-content active">
      <!-- أزرار فرعية للتنقل داخل القسم -->
      <div class="nav-tabs" style="margin:0 0 14px 0;">
        <button class="tab-btn active" id="btnSubSyrup" onclick="switchDosageSub('subSyrupBox', this)">🥄 1. حاسبة جرعات الشرابات</button>
        <button class="tab-btn" id="btnSubIv" onclick="switchDosageSub('subIvBox', this)">💧 2. حاسبة وموسوعة المحاليل الوريدية</button>
      </div>

      <!-- القسم الفرعي الأول: الشرابات -->
      <div id="subSyrupBox">
        <div class="card">
          <div class="card-header">
            <div class="card-title">🥄 حاسبة جرعات الشرابات (بالوزن والعمر)</div>
            <span class="badge">1 مل = 1 سي سي</span>
          </div>
          <div class="grid-2">
            <div>
              <label style="font-size:0.84rem; font-weight:700;">⚖️ وزن الطفل (كغم - kg):</label>
              <input type="number" class="search-box" id="childWeight" value="10" min="1" max="120" step="0.5" />
            </div>
            <div>
              <label style="font-size:0.84rem; font-weight:700;">🎂 العمر (مع اختيار وحدة العمر):</label>
              <div style="display:flex; gap:6px;">
                <input type="number" class="search-box" id="childAge" value="2" min="0" max="120" step="1" style="margin-bottom:0;" />
                <select class="search-box" id="childAgeUnit" style="width:120px; margin-bottom:0;">
                  <option value="years">سنة</option>
                  <option value="months">شهر</option>
                </select>
              </div>
            </div>
          </div>
          <div style="margin-top:10px;">
            <label style="font-size:0.84rem; font-weight:700;">🔍 اختر الشراب / التركيز:</label>
            <select class="search-box" id="drugSelect"></select>
          </div>
          <div class="result-box" id="calcResult"></div>
        </div>

        <div class="card">
          <div class="card-header"><div class="card-title">📋 جدول كل معادلات الشرابات</div></div>
          <input type="text" class="search-box" id="syrupSearch" placeholder="ابحث عن شراب (سيفدينير، أوكمنتين، بروفين، أموكسيسيلين...)..." />
          <div class="grid-2" id="syrupGrid"></div>
        </div>
      </div>

      <!-- القسم الفرعي الثاني: المحاليل الوريدية -->
      <div id="subIvBox" style="display:none;">
        <div class="card">
          <div class="card-header">
            <div class="card-title">💧 حاسبة معدل تقطير المغذيات الوريدية (IV Drip Rate)</div>
            <span class="badge">قطرة/دقيقة + مل/ساعة</span>
          </div>
          <div class="grid-2">
            <div>
              <label style="font-size:0.84rem; font-weight:700;">🧪 اختر المحلول الوريدي:</label>
              <select class="search-box" id="ivSelect"></select>
            </div>
            <div>
              <label style="font-size:0.84rem; font-weight:700;">📦 حجم المحلول الكلي (مل / cc):</label>
              <input type="number" class="search-box" id="ivVolume" value="500" min="10" step="50" />
            </div>
            <div>
              <label style="font-size:0.84rem; font-weight:700;">⏱️ مدة الإعطاء (بالساعات):</label>
              <input type="number" class="search-box" id="ivHours" value="8" min="0.5" step="0.5" />
            </div>
            <div>
              <label style="font-size:0.84rem; font-weight:700;">🔬 معامل التقطير (Drop Factor):</label>
              <select class="search-box" id="ivDropFactor">
                <option value="20">20 قطرة/مل (عادي للبالغين - Macrodrip)</option>
                <option value="60">60 قطرة/مل (دقيق للأطفال - Microdrip)</option>
                <option value="15">15 قطرة/مل (مخصص لبعض الأجهزة)</option>
                <option value="10">10 قطرة/مل (مخصص لنقل الدم غالباً)</option>
              </select>
            </div>
          </div>
          <div class="result-box" id="ivCalcResult"></div>
        </div>

        <div class="card">
          <div class="card-header"><div class="card-title">🏥 موسوعة كل المحاليل والمغذيات الوريدية (14 نوعاً)</div></div>
          <input type="text" class="search-box" id="ivSearch" placeholder="ابحث عن محلول (Normal Saline, Ringer, Dextrose, Mannitol, Albumin...)..." />
          <div class="grid-2" id="ivGrid"></div>
        </div>
      </div>
    </div>
