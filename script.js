const terms = [
  {
    id:"legal-entity",
    ar:"الكيان القانوني",
    en:"Legal Entity",
    category:"القانون التجاري",
    categoryEn:"Commercial Law",
    short:"شخص أو منظمة يعترف بها القانون كوحدة مستقلة لها حقوق والتزامات قانونية.",
    full:"هو شخص طبيعي أو اعتباري يعترف به القانون باعتباره وحدة مستقلة لها حقوق والتزامات قانونية. وبحسب طبيعته القانونية، يمكنه إبرام العقود، واكتساب الحقوق، وتحمل الالتزامات، وممارسة الأنشطة القانونية والمالية، والمشاركة في المعاملات والإجراءات القانونية.",
    keywords:["طبيعة العمل","Nature of business","نوع النشاط","Type of activity"],
    related:["commerce","company","registration"]
  },

  {
    id:"tax-card",
    ar:"رقم البطاقة الضريبية",
    en:"Tax Card Number",
    category:"القانون التجاري",
    categoryEn:"Commercial Law",
    short:"رقم تعريفي فريد يصدر عن الجهة الضريبية لتحديد هوية الممول ومتابعة التزاماته الضريبية.",
    full:"هو رقم تعريفي فريد يصدر عن الجهة الضريبية للأفراد أو الشركات المسجلين ضريبيًا، ويستخدم لتحديد هويتهم الضريبية ومتابعة التزاماتهم والمعاملات المالية الخاضعة للضريبة، بما في ذلك التعامل مع الجهات الضريبية وتقديم الإقرارات وسداد المستحقات.",
    keywords:["الرقم الضريبي","Tax number","معرف الضرائب","Tax ID"],
    related:["tax-authority","transactions","obligations"]
  },

  {
    id:"contract",
    ar:"العقد",
    en:"Contract",
    category:"القانون المدني",
    categoryEn:"Civil Law",
    short:"اتفاق بين طرفين أو أكثر ينشئ أو يعدل أو ينهي حقوقًا والتزامات قانونية.",
    full:"هو اتفاق معترف به قانونًا بين طرفين أو أكثر ينشئ حقوقًا أو التزامات وفقًا للقانون الواجب التطبيق. ويعتمد أثر العقد على أطرافه وموضوعه والشروط والإجراءات القانونية المنظمة له.",
    keywords:["اتفاق","Agreement","التزام","Obligation"],
    related:["legal-entity","liability","registration"]
  },

  {
    id:"registration",
    ar:"التسجيل",
    en:"Registration",
    category:"القانون التجاري",
    categoryEn:"Commercial Law",
    short:"إجراء رسمي يتم من خلاله قيد شخص أو كيان أو حق أو نشاط لدى جهة مختصة.",
    full:"هو إجراء إداري أو قانوني رسمي يتم من خلاله تسجيل معلومات أو حقوق أو أنشطة أو كيانات معينة لدى جهة مختصة. وقد يترتب على التسجيل إثبات أو إنشاء أو تسهيل الاعتراف بوضع قانوني وفقًا للقواعد المعمول بها.",
    keywords:["قيد","Record","سجل","Register"],
    related:["legal-entity","tax-card","company"]
  },

  {
    id:"liability",
    ar:"المسؤولية القانونية",
    en:"Legal Liability",
    category:"القانون المدني",
    categoryEn:"Civil Law",
    short:"المسؤولية القانونية عن فعل أو امتناع أو ضرر أو إخلال بالتزام وفقًا للقانون.",
    full:"هي مسؤولية قانونية قد تنشأ عندما يكون الشخص أو الكيان ملزمًا قانونًا بالمساءلة عن فعل أو امتناع أو ضرر أو إخلال بالتزام. وتختلف الآثار القانونية بحسب القواعد والظروف المطبقة.",
    keywords:["مسؤولية","Responsibility","تعويض","Compensation"],
    related:["contract","legal-entity","obligations"]
  },

  {
    id:"power-of-attorney",
    ar:"التوكيل",
    en:"Power of Attorney",
    category:"القانون الإجرائي",
    categoryEn:"Procedural Law",
    short:"تفويض قانوني يسمح لشخص بالتصرف نيابة عن شخص آخر في حدود صلاحيات محددة.",
    full:"هو تفويض قانوني يمنح بموجبه شخص شخصًا آخر سلطة القيام بأعمال محددة أو تمثيله في حدود الصلاحيات الممنوحة له. ويتحدد نطاق وآثار هذه السلطة وفقًا لنص التوكيل والقانون الواجب التطبيق.",
    keywords:["وكالة","Agency","تفويض","Authorization"],
    related:["legal-entity","contract","registration"]
  },

  {
    id:"plaintiff",
    ar:"المدعي",
    en:"Plaintiff",
    category:"القانون الإجرائي",
    categoryEn:"Procedural Law",
    short:"الطرف الذي يرفع دعوى أو مطالبة قانونية أمام المحكمة أو الجهة المختصة.",
    full:"هو الطرف الذي يبدأ إجراءً قانونيًا من خلال تقديم مطالبة أو طلب الحصول على حماية أو تعويض أمام محكمة أو جهة مختصة. وقد يختلف المصطلح والدور الإجرائي بحسب نوع الدعوى والإجراء.",
    keywords:["صاحب الدعوى","Claimant","دعوى","Claim"],
    related:["defendant","judgment","evidence"]
  },

  {
    id:"defendant",
    ar:"المدعى عليه",
    en:"Defendant",
    category:"القانون الإجرائي",
    categoryEn:"Procedural Law",
    short:"الطرف الذي توجه إليه دعوى أو مطالبة أو إجراء قانوني.",
    full:"هو الطرف الذي توجه ضده دعوى أو مطالبة أو ادعاء في إجراء قانوني. ويجوز له الرد على الدعوى وممارسة الحقوق والإجراءات المتاحة له وفقًا للقواعد القانونية المعمول بها.",
    keywords:["طرف الدعوى","Party","رد","Response"],
    related:["plaintiff","judgment","evidence"]
  },

  {
    id:"evidence",
    ar:"الدليل",
    en:"Evidence",
    category:"القانون الإجرائي",
    categoryEn:"Procedural Law",
    short:"معلومات أو مواد تقدم لإثبات أو دعم أو تحدي واقعة أو مطالبة قانونية.",
    full:"هو المعلومات أو المستندات أو الشهادات أو غيرها من المواد التي يمكن تقديمها في إجراء قانوني لإثبات أو دعم أو تحدي وقائع مرتبطة بالنزاع. وتختلف قواعد قبول الأدلة وتقدير قيمتها بحسب الإجراءات المطبقة.",
    keywords:["إثبات","Proof","مستند","Document"],
    related:["plaintiff","defendant","judgment"]
  },

  {
    id:"judgment",
    ar:"الحكم القضائي",
    en:"Judgment",
    category:"القانون الإجرائي",
    categoryEn:"Procedural Law",
    short:"قرار رسمي يصدر عن محكمة مختصة للفصل في مسألة معروضة عليها.",
    full:"هو قرار رسمي يصدر عن محكمة مختصة في إطار إجراء قضائي. وقد يحدد الحكم حقوق الأطراف أو التزاماتهم أو يفصل في المطالبات والمسائل المعروضة على المحكمة وفقًا للقواعد الموضوعية والإجرائية المطبقة.",
    keywords:["قرار قضائي","Court decision","قضاء","Court"],
    related:["plaintiff","defendant","evidence"]
  },

  {
    id:"tax-authority",
    ar:"الجهاز الضريبي",
    en:"Tax Authority",
    category:"القانون الضريبي",
    categoryEn:"Tax Law",
    short:"الجهة العامة المختصة بإدارة وتطبيق القواعد والأنظمة الضريبية.",
    full:"هي الجهة العامة المختصة بإدارة التشريعات الضريبية، واستلام الإقرارات المطلوبة، وتحصيل الضرائب، وتنفيذ الإجراءات المرتبطة بالضرائب في حدود اختصاصها القانوني.",
    keywords:["الضرائب","Tax administration","مصلحة الضرائب","Tax office"],
    related:["tax-card","transactions","obligations"]
  },

  {
    id:"obligations",
    ar:"الالتزامات",
    en:"Obligations",
    category:"القانون المدني",
    categoryEn:"Civil Law",
    short:"واجبات قانونية تلزم شخصًا أو كيانًا بالقيام بفعل أو تقديم شيء أو الامتناع عن فعل.",
    full:"هي واجبات قانونية تقع على عاتق شخص أو كيان تجاه طرف آخر أو يفرضها القانون، وقد تتطلب تقديم شيء أو تنفيذ عمل أو الامتناع عن عمل، وتحدد آثارها وفقًا للقانون الواجب التطبيق.",
    keywords:["واجبات","Duties","حق","Right"],
    related:["contract","liability","legal-entity"]
  },

  /* =========================
     NEW DEMO TERMS
     ========================= */

  {
    id:"commercial-agent",
    ar:"وكيل تجاري",
    en:"Commercial Agent",
    category:"القانون التجاري",
    categoryEn:"Commercial Law",
    short:"وكيل يقوم بتمثيل الموكل في الأعمال والمعاملات التجارية مثل البيع والشراء.",
    full:"هو شخص أو جهة تقوم بتمثيل الموكل في بعض الأعمال أو المعاملات التجارية، مثل عمليات البيع والشراء، وفقًا للصلاحيات والالتزامات المحددة في علاقة الوكالة والقواعد القانونية ذات الصلة.",
    keywords:["وكالة تجارية","Commercial Agency","وكيل","Agent"],
    related:["contract","delegation"]
  },

  {
    id:"duty-to-notify",
    ar:"واجب الإخطار",
    en:"Duty to Notify",
    category:"القانون التجاري",
    categoryEn:"Commercial Law",
    short:"التزام بإبلاغ الطرف الآخر بالمعلومات أو الوقائع المهمة المتعلقة بالعلاقة القانونية.",
    full:"هو التزام قانوني أو تعاقدي بإبلاغ الطرف الآخر بالمعلومات أو الوقائع المهمة التي قد تؤثر في العلاقة القانونية أو تنفيذ الالتزامات، وذلك وفقًا للقانون أو الشروط المتفق عليها.",
    keywords:["الإخطار","Notification","الإبلاغ","Notice"],
    related:["commercial-agent","confidentiality","obligations"]
  },

  {
    id:"confidentiality",
    ar:"السرية",
    en:"Confidentiality",
    category:"القانون المدني",
    categoryEn:"Civil Law",
    short:"التزام بعدم إفشاء المعلومات السرية التي يتم الحصول عليها في إطار علاقة قانونية أو تعاقدية.",
    full:"هي التزام بالحفاظ على سرية المعلومات وعدم إفشائها أو استخدامها بصورة غير مصرح بها، خاصة عندما يتم الحصول عليها في إطار علاقة تعاقدية أو مهنية أو قانونية.",
    keywords:["معلومات سرية","Confidential Information","عدم الإفشاء","Non-disclosure"],
    related:["contract","duty-to-notify","obligations"]
  },

  {
    id:"contract-term",
    ar:"مدة العقد",
    en:"Contract Term",
    category:"القانون المدني",
    categoryEn:"Civil Law",
    short:"الفترة الزمنية التي يظل خلالها العقد ساري المفعول.",
    full:"هي الفترة الزمنية التي يظل خلالها العقد نافذًا وفقًا للشروط المتفق عليها بين الأطراف. وقد تتضمن مدة محددة أو شروطًا تتعلق بالتجديد أو انتهاء العقد.",
    keywords:["مدة التعاقد","Contract Duration","تجديد العقد","Contract Renewal"],
    related:["contract","contract-renewal","obligations"]
  },

  {
    id:"competent-jurisdiction",
    ar:"الاختصاص القضائي",
    en:"Competent Jurisdiction",
    category:"القانون الإداري",
    categoryEn:"Administrative Law",
    short:"المحكمة أو الجهة القضائية المختصة قانونًا بنظر نزاع أو مسألة معينة.",
    full:"هو الاختصاص الذي يحدد المحكمة أو الجهة القضائية التي تملك قانونًا سلطة نظر نزاع أو مسألة معينة والفصل فيها، وفقًا لقواعد الاختصاص ونوع النزاع والأطراف والظروف ذات الصلة.",
    keywords:["اختصاص المحكمة","Court Jurisdiction","مكان التقاضي","Litigation Venue"],
    related:["judgment","plaintiff","defendant"]
  },

  {
    id:"delegation",
    ar:"التفويض",
    en:"Delegation",
    category:"القانون الإداري",
    categoryEn:"Administrative Law",
    short:"تكليف طرف آخر بأداء مهام أو مسؤوليات محددة نيابة عن الطرف المفوض.",
    full:"هو تكليف طرف آخر، مثل موظف أو وكيل أو متعهد، بأداء مهام أو واجبات أو مسؤوليات محددة نيابة عن الطرف المفوض، وفقًا للصلاحيات والحدود المقررة قانونًا أو تعاقديًا.",
    keywords:["الإنابة","Authorization","التكليف","Assignment"],
    related:["power-of-attorney","obligations"]
  },

  {
    id:"quality-control",
    ar:"مراقبة الجودة",
    en:"Quality Control",
    category:"القانون التجاري",
    categoryEn:"Commercial Law",
    short:"عملية التحقق من مطابقة الأعمال أو المنتجات للمواصفات والمعايير المحددة.",
    full:"هي عملية التحقق من مطابقة الأعمال أو المنتجات أو الخدمات للمواصفات والمعايير المحددة، من خلال الفحص والاختبارات والإجراءات الرقابية اللازمة لاكتشاف حالات عدم المطابقة ومعالجتها.",
    keywords:["ضبط الجودة","Quality Assurance","التأكد من الجودة","Quality Verification"],
    related:["contract","obligations"]
  },

  {
    id:"termination",
    ar:"فسخ العقد",
    en:"Contract Termination",
    category:"القانون المدني",
    categoryEn:"Civil Law",
    short:"إنهاء العلاقة التعاقدية وفقًا للشروط المتفق عليها والقواعد القانونية المطبقة.",
    full:"هو إنهاء العلاقة التعاقدية وفقًا للشروط والأحكام المنصوص عليها في العقد والقواعد القانونية المطبقة، وقد يرتبط باتفاق الأطراف أو بوجود سبب قانوني أو إخلال بالتزامات تعاقدية بحسب الحالة.",
    keywords:["إنهاء العقد","Contract Termination","إنهاء التعاقد","Termination of Agreement"],
    related:["contract","liability","obligations"]
  },

  {
    id:"transactions",
    ar:"المعاملات",
    en:"Transactions",
    category:"القانون التجاري",
    categoryEn:"Commercial Law",
    short:"الأعمال أو العمليات القانونية أو المالية التي تتم بين الأطراف.",
    full:"هي الأعمال أو العمليات التي تتم بين شخصين أو أكثر، وقد تكون ذات طبيعة قانونية أو مالية أو تجارية، وتخضع للقواعد والشروط المنظمة لنوع المعاملة المعنية.",
    keywords:["معاملة","Deal","عملية","Operation"],
    related:["contract","legal-entity","tax-card"]
  },

  {
    id:"company",
    ar:"الشركة",
    en:"Company",
    category:"القانون التجاري",
    categoryEn:"Commercial Law",
    short:"كيان ينشأ وفقًا للقانون لممارسة نشاط أو تحقيق غرض محدد.",
    full:"هي كيان ينشأ وفقًا للقواعد القانونية المنظمة للشركات لممارسة نشاط أو تحقيق غرض معين، وتحدد طبيعته القانونية حقوق الشركاء أو المساهمين والتزاماتهم ومسؤولية الشركة.",
    keywords:["شركات","Companies","شركة تجارية","Commercial Company"],
    related:["legal-entity","registration","commercial-agent"]
  },

  {
    id:"commerce",
    ar:"التجارة",
    en:"Commerce",
    category:"القانون التجاري",
    categoryEn:"Commercial Law",
    short:"نشاط يتعلق بتبادل السلع أو الخدمات والمعاملات ذات الطابع التجاري.",
    full:"تشير التجارة إلى الأنشطة والمعاملات المتعلقة بتبادل السلع أو الخدمات، وما يرتبط بها من أعمال وعمليات تجارية تخضع للقواعد القانونية المنظمة للنشاط التجاري.",
    keywords:["نشاط تجاري","Commercial Activity","أعمال تجارية","Business"],
    related:["company","commercial-agent","transactions"]
  },

  {
    id:"breach-of-contract",
    ar:"الإخلال بالعقد",
    en:"Breach of Contract",
    category:"القانون المدني",
    categoryEn:"Civil Law",
    short:"عدم تنفيذ أحد الأطراف لالتزام تعاقدي وفقًا لما تم الاتفاق عليه.",
    full:"هو عدم تنفيذ أحد أطراف العقد لالتزام تعاقدي أو تنفيذه بطريقة لا تتفق مع الشروط المتفق عليها، وقد تترتب عليه آثار أو وسائل قانونية بحسب العقد والقانون المطبق.",
    keywords:["إخلال بالتعاقد","Contract Breach","عدم التنفيذ","Non-performance"],
    related:["contract","termination","liability"]
  }
];


/* =========================
   STATE
   ========================= */

const state = {
  query:"",
  category:"الكل",
  letter:"الكل",
  sort:"az",
  current:null
};


/* =========================
   HELPERS
   ========================= */

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

function normalize(v){
  return String(v || "")
    .toLocaleLowerCase("ar-EG")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g,"")
    .replace(/[أإآ]/g,"ا")
    .replace(/ة/g,"ه")
    .replace(/ى/g,"ي")
    .trim();
}


/* =========================
   CATEGORIES
   ========================= */

function getCategories(){
  return [
    {
      ar:"الكل",
      en:"All"
    },
    {
      ar:"القانون التجاري",
      en:"Commercial Law"
    },
    {
      ar:"القانون المدني",
      en:"Civil Law"
    },
    {
      ar:"القانون الإداري",
      en:"Administrative Law"
    },
    {
      ar:"القانون الإجرائي",
      en:"Procedural Law"
    },
    {
      ar:"القانون الضريبي",
      en:"Tax Law"
    }
  ];
}

function getCategory(t){
  return `${t.category} ${t.categoryEn}`;
}


/* =========================
   LOCAL STORAGE
   ========================= */

function saveRecent(id){
  if(!id) return;

  let list = JSON.parse(
    localStorage.getItem("elpRecent") || "[]"
  );

  list = [
    id,
    ...list.filter(x=>x!==id)
  ].slice(0,8);

  localStorage.setItem(
    "elpRecent",
    JSON.stringify(list)
  );
}

function getRecent(){
  return JSON.parse(
    localStorage.getItem("elpRecent") || "[]"
  )
  .map(id=>terms.find(t=>t.id===id))
  .filter(Boolean);
}

function getFavorites(){
  const ids = JSON.parse(
    localStorage.getItem("elpFavorites") || "[]"
  );

  return ids
    .map(id=>terms.find(t=>t.id===id))
    .filter(Boolean);
}

function isFavorite(id){
  return getFavorites().some(t=>t.id===id);
}

function toggleFavorite(id){
  let ids = JSON.parse(
    localStorage.getItem("elpFavorites") || "[]"
  );

  ids = ids.includes(id)
    ? ids.filter(x=>x!==id)
    : [id,...ids];

  localStorage.setItem(
    "elpFavorites",
    JSON.stringify(ids)
  );

  renderResults();
  renderFeatured();
  renderRecent();
  renderFavorites();

  if(state.current){
    renderDetail(state.current);
  }
}


/* =========================
   TERM CARD
   ========================= */

function card(t){
  return `
    <article class="term-card">

      <div class="term-top">

        <div>
          <div class="term-ar" dir="rtl">
            ${t.ar}
          </div>

          <div class="term-en">
            ${t.en}
          </div>
        </div>

        <span class="category-pill">
          ${t.category}
        </span>

      </div>

      <p class="term-short">
        ${t.short}
      </p>

      <div class="card-actions">

        <button
          class="open-term"
          data-open="${t.id}">
          View full definition →
        </button>

        <button
          class="star ${isFavorite(t.id) ? "saved":""}"
          data-fav="${t.id}"
          title="Save term">
          ${isFavorite(t.id) ? "★":"☆"}
        </button>

      </div>

    </article>
  `;
}

function bindCards(){

  $$("[data-open]").forEach(btn=>{
    btn.onclick=()=>{
      openTerm(btn.dataset.open);
    };
  });

  $$("[data-fav]").forEach(btn=>{
    btn.onclick=()=>{
      toggleFavorite(btn.dataset.fav);
    };
  });

}


/* =========================
   HOME CATEGORY CARDS
   ========================= */

function renderCategoryCards(){

  const labels = [
    ["القانون التجاري","01","Commercial Law","Companies, registration & business"],
    ["القانون المدني","02","Civil Law","Contracts, duties & liability"],
    ["القانون الإجرائي","03","Procedural Law","Claims, courts & evidence"],
    ["القانون الضريبي","04","Tax Law","Tax administration & obligations"]
  ];

  $("#categoryCards").innerHTML = labels.map(
    ([name,note,en,desc])=>`

      <div
        class="category-card"
        data-category-card="${name}">

        <div class="category-icon">
          ${note}
        </div>

        <h3>${name}</h3>

        <p>
          ${en} · ${desc}
        </p>

      </div>

    `
  ).join("");

  $$("[data-category-card]").forEach(c=>{

    c.onclick=()=>{

      state.category=c.dataset.categoryCard;
      state.letter="الكل";
      state.query="";

      $("#searchInput").value="";

      location.hash="dictionary";

      renderFilters();
      renderResults();

    };

  });

}


/* =========================
   FEATURED
   ========================= */

function renderFeatured(){

  $("#featuredTerms").innerHTML =
    terms.slice(0,3).map(card).join("");

  bindCards();

}


/* =========================
   FILTERS
   ========================= */

function renderFilters(){

  const categories = getCategories();

  $("#categoryFilters").innerHTML =
    categories.map(c=>`

      <button
        class="cat-btn ${
          state.category===c.ar ? "active":""
        }"
        data-cat="${c.ar}">

        ${c.ar}

      </button>

    `).join("");

  $$("[data-cat]").forEach(b=>{

    b.onclick=()=>{

      state.category=b.dataset.cat;

      state.letter="الكل";

      renderFilters();
      renderResults();

    };

  });


  /*
   * Arabic alphabet
   */

  const letters = [
    "الكل",
    "أ","ب","ت","ث","ج","ح","خ",
    "د","ذ","ر","ز","س","ش","ص","ض",
    "ط","ظ","ع","غ","ف","ق","ك","ل",
    "م","ن","ه","و","ي"
  ];

  $("#alphabet").innerHTML =
    letters.map(l=>`

      <button
        class="letter-btn ${
          state.letter===l ? "active":""
        }"
        data-letter="${l}">

        ${l}

      </button>

    `).join("");

  $$("[data-letter]").forEach(b=>{

    b.onclick=()=>{

      state.letter=b.dataset.letter;

      renderAlphabet();
      renderResults();

    };

  });

}


function renderAlphabet(){

  $$(".letter-btn").forEach(b=>{

    b.classList.toggle(
      "active",
      b.dataset.letter===state.letter
    );

  });

}


/* =========================
   ARABIC LETTER MATCH
   ========================= */

function getArabicFirstLetter(text){

  const value = String(text || "").trim();

  if(!value) return "";

  const first = value.charAt(0);

  const map = {
    "أ":"أ",
    "إ":"أ",
    "آ":"أ",
    "ا":"أ",
    "ب":"ب",
    "ت":"ت",
    "ث":"ث",
    "ج":"ج",
    "ح":"ح",
    "خ":"خ",
    "د":"د",
    "ذ":"ذ",
    "ر":"ر",
    "ز":"ز",
    "س":"س",
    "ش":"ش",
    "ص":"ص",
    "ض":"ض",
    "ط":"ط",
    "ظ":"ظ",
    "ع":"ع",
    "غ":"غ",
    "ف":"ف",
    "ق":"ق",
    "ك":"ك",
    "ل":"ل",
    "م":"م",
    "ن":"ن",
    "ه":"ه",
    "ة":"ه",
    "و":"و",
    "ي":"ي",
    "ى":"ي"
  };

  return map[first] || first;
}

function matchesLetter(t){

  if(state.letter==="الكل"){
    return true;
  }

  return getArabicFirstLetter(t.ar) === state.letter;
}


/* =========================
   SEARCH
   ========================= */

function categoryMatches(t){

  if(state.category==="الكل"){
    return true;
  }

  return normalize(t.category) ===
           normalize(state.category)
      ||
         normalize(t.categoryEn) ===
           normalize(state.category);

}

function filteredTerms(){

  const q=normalize(state.query);

  let list=terms.filter(t=>{

    /*
     * Search through:
     * Arabic term
     * English term
     * definitions
     * keywords
     * related category Arabic
     * related category English
     */

    const hay=[
      t.ar,
      t.en,
      t.short,
      t.full,
      t.category,
      t.categoryEn,
      ...t.keywords
    ]
    .map(normalize)
    .join(" ");

    return (
      !q ||
      hay.includes(q)
    )

    &&

    categoryMatches(t)

    &&

    matchesLetter(t);

  });


  list.sort((a,b)=>{

    const x=normalize(a.ar);
    const y=normalize(b.ar);

    return state.sort==="az"
      ? x.localeCompare(y,"ar")
      : y.localeCompare(x,"ar");

  });

  return list;

}


/* =========================
   SIMILAR SEARCH
   ========================= */

function similarTerms(q){

  const nq=normalize(q);

  if(!nq) return [];

  const tokens=nq
    .split(/\s+/)
    .filter(Boolean);

  return terms.map(t=>{

    const hay=normalize([
      t.ar,
      t.en,
      t.category,
      t.categoryEn,
      ...t.keywords
    ].join(" "));

    let score=0;

    tokens.forEach(tok=>{
      if(hay.includes(tok)){
        score+=2;
      }
    });

    if(normalize(t.ar).startsWith(nq)){
      score+=3;
    }

    if(normalize(t.en).startsWith(nq)){
      score+=3;
    }

    if(normalize(t.category).includes(nq)){
      score+=4;
    }

    if(normalize(t.categoryEn).includes(nq)){
      score+=4;
    }

    return {
      t,
      score
    };

  })
  .filter(x=>x.score>0)
  .sort((a,b)=>b.score-a.score)
  .slice(0,4)
  .map(x=>x.t);

}


/* =========================
   RESULTS
   ========================= */

function renderResults(){

  const list=filteredTerms();

  $("#resultCount").textContent=
    `${list.length} term${list.length===1?"":"s"}`;

  $("#activeFilterText").textContent=[

    state.category!=="الكل"
      ? state.category
      : "",

    state.letter!=="الكل"
      ? `حرف ${state.letter}`
      : "",

    state.query
      ? `Search: "${state.query}"`
      : ""

  ]
  .filter(Boolean)
  .join(" • ");


  $("#resultsGrid").innerHTML =
    list.map(card).join("");

  bindCards();


  /*
   * Exact match
   */

  const exact = terms.some(t=>

    normalize(t.en) === normalize(state.query)

    ||

    normalize(t.ar) === normalize(state.query)

    ||

    normalize(t.category) === normalize(state.query)

    ||

    normalize(t.categoryEn) === normalize(state.query)

  );


  const box=$("#noExactMatch");


  if(state.query && !exact){

    const similar=similarTerms(state.query);

    if(similar.length){

      box.classList.remove("hidden");

      box.innerHTML=`

        <strong>
          No exact match found.
        </strong>

        <span>
          Here are some terms that may be related to
          “${escapeHtml(state.query)}”:

          ${similar.map(t=>`

            <button
              class="related-link"
              data-open="${t.id}">

              ${escapeHtml(t.en)}

            </button>

          `).join(" ")}

        </span>

      `;

      $$("[data-open]",box).forEach(b=>{
        b.onclick=()=>{
          openTerm(b.dataset.open);
        };
      });

    }

    else if(!list.length){

      box.classList.remove("hidden");

      box.innerHTML=`

        <strong>
          No exact match found.
        </strong>

        <span>
          We could not find a close demo term for
          “${escapeHtml(state.query)}”.
          Try another keyword or browse by category.
        </span>

      `;

    }

    else{

      box.classList.add("hidden");

    }

  }

  else{

    box.classList.add("hidden");

  }

}


/* =========================
   ESCAPE HTML
   ========================= */

function escapeHtml(s){

  return String(s).replace(
    /[&<>"']/g,
    c=>({
      "&":"&amp;",
      "<":"&lt;",
      ">":"&gt;",
      "\"":"&quot;",
      "'":"&#039;"
    }[c])
  );

}


/* =========================
   OPEN TERM
   ========================= */

function openTerm(id){

  const t=terms.find(x=>x.id===id);

  if(!t) return;

  state.current=t;

  saveRecent(id);

  renderDetail(t);

  location.hash="details";

  renderRecent();

}


/* =========================
   DETAIL
   ========================= */

function renderDetail(t){

  const related=t.related
    .map(id=>terms.find(x=>x.id===id))
    .filter(Boolean);


  $("#detailContent").innerHTML=`

    <article class="detail-shell">

      <div class="detail-hero">

        <div class="detail-category">
          ${t.category.toUpperCase()}
        </div>

        <h1
          class="detail-title"
          dir="rtl">

          ${t.ar}

        </h1>

        <div class="detail-english">
          ${t.en}
        </div>

        <div class="detail-actions">

          <button data-fav="${t.id}">
            ${isFavorite(t.id)
              ? "★ Saved"
              : "☆ Save term"}
          </button>

          <button id="printBtn">
            Print
          </button>

        </div>

      </div>


      <div class="detail-body">

        <div class="definition-tabs">

          <button
            class="tab active"
            data-tab="simple">

            Simple Definition

          </button>

          <button
            class="tab"
            data-tab="expanded">

            Expanded Definition

          </button>

        </div>


        <div
          id="definitionText"
          class="definition">

          ${t.short}

        </div>


        <div class="detail-columns">

          <div>

            <div class="info-section">

              <h3>
                Keywords & synonyms
              </h3>

              <div class="keyword-list">

                ${t.keywords.map(k=>`

                  <span class="keyword">
                    ${k}
                  </span>

                `).join("")}

              </div>

            </div>


            <div
              class="info-section"
              style="margin-top:25px">

              <h3>
                Related legal terms
              </h3>

              <div class="related-list">

                ${related.map(r=>`

                  <button
                    class="related-link"
                    data-open="${r.id}">

                    ${r.ar} · ${r.en}

                  </button>

                `).join("")}

              </div>

            </div>

          </div>


          <div class="info-section">

            <h3>
              ELP connection
            </h3>

            <p class="term-short">
              Related ELP content can be connected here
              in a future integrated version.
            </p>

          </div>

        </div>


        <div class="disclaimer">

          Prototype content only. Definitions are demo
          material for training and should not be presented
          as authoritative legal advice.

        </div>

      </div>

    </article>

  `;


  $$("[data-fav]",$("#detailContent"))
    .forEach(b=>{
      b.onclick=()=>{
        toggleFavorite(b.dataset.fav);
      };
    });


  $("#printBtn").onclick=()=>{
    window.print();
  };


  $$("[data-tab]").forEach(tab=>{

    tab.onclick=()=>{

      $$("[data-tab]")
        .forEach(x=>x.classList.remove("active"));

      tab.classList.add("active");

      const el=$("#definitionText");

      el.classList.remove("arabic");

      el.textContent =
        tab.dataset.tab==="simple"
          ? t.short
          : t.full;

    };

  });


  $$("[data-open]",$("#detailContent"))
    .forEach(b=>{

      b.onclick=()=>{
        openTerm(b.dataset.open);
      };

    });

}


/* =========================
   RECENT
   ========================= */

function renderRecent(){

  const list=getRecent();

  $("#recentGrid").innerHTML =
    list.map(card).join("");

  $("#emptyRecent")
    .classList.toggle(
      "hidden",
      list.length>0
    );

  bindCards();

}


/* =========================
   FAVORITES
   ========================= */

function renderFavorites(){

  const list=getFavorites();

  $("#favoritesGrid").innerHTML =
    list.map(card).join("");

  $("#emptyFavorites")
    .classList.toggle(
      "hidden",
      list.length>0
    );

  bindCards();

}


/* =========================
   NAVIGATION
   ========================= */

function navigate(){

  const hash=
    location.hash.replace("#","") || "home";

  $$(".page-section").forEach(s=>{

    s.classList.toggle(
      "active",
      s.id===hash
    );

  });


  $$(".main-nav a").forEach(a=>{

    a.classList.toggle(
      "active",
      a.dataset.nav===hash
    );

  });


  if(hash==="dictionary"){

    renderFilters();
    renderResults();

  }


  if(hash==="recent"){

    renderRecent();

  }


  if(hash==="favorites"){

    renderFavorites();

  }


  window.scrollTo({
    top:0,
    behavior:"smooth"
  });

}


/* =========================
   HERO SEARCH
   ========================= */

$("#heroSearchForm").onsubmit=e=>{

  e.preventDefault();

  state.query=
    $("#heroSearch").value.trim();

  state.category="الكل";
  state.letter="الكل";

  $("#searchInput").value=
    state.query;

  /*
   * Save exact term only
   */

  const found=terms.find(t=>

    normalize(t.en) === normalize(state.query)

    ||

    normalize(t.ar) === normalize(state.query)

  );

  if(found){

    saveRecent(found.id);

  }

  location.hash="dictionary";

  renderFilters();
  renderResults();

};


/* =========================
   DICTIONARY SEARCH
   ========================= */

$("#searchInput").oninput=e=>{

  state.query=e.target.value;

  /*
   * Search now includes:
   * term
   * category Arabic
   * category English
   * definitions
   * keywords
   */

  renderResults();

};


/* =========================
   SORT
   ========================= */

$("#sortSelect").onchange=e=>{

  state.sort=e.target.value;

  renderResults();

};


/* =========================
   CLEAR FILTERS
   ========================= */

$("#clearFilters").onclick=()=>{

  state.query="";
  state.category="الكل";
  state.letter="الكل";

  $("#searchInput").value="";

  renderFilters();
  renderResults();

};


/* =========================
   HERO HINTS
   ========================= */

$$(".hint").forEach(h=>{

  h.onclick=()=>{

    $("#heroSearch").value=
      h.dataset.search;

    state.query=
      h.dataset.search;

    state.category="الكل";
    state.letter="الكل";

    $("#searchInput").value=
      state.query;

    location.hash="dictionary";

    renderFilters();
    renderResults();

  };

});


/* =========================
   BACK
   ========================= */

$("#backToResults").onclick=()=>{
  location.hash="dictionary";
};


/* =========================
   DARK MODE
   ========================= */

$("#themeBtn").onclick=()=>{

  document.body.classList.toggle("dark");

  localStorage.setItem(
    "elpTheme",
    document.body.classList.contains("dark")
      ? "dark"
      : "light"
  );

};


/* =========================
   LANGUAGE BUTTON
   ========================= */

/*
 * IMPORTANT:
 * The AR button is intentionally disabled.
 * The website remains in its original English UI
 * while Arabic is the primary language for terms/categories.
 */

$("#languageBtn").onclick=()=>{

  /*
   * No language switching.
   * UI remains unchanged.
   */

};


/* =========================
   INITIAL LOAD
   ========================= */

if(
  localStorage.getItem("elpTheme")==="dark"
){

  document.body.classList.add("dark");

}


window.addEventListener(
  "hashchange",
  navigate
);


/* =========================
   START APP
   ========================= */

renderCategoryCards();
renderFeatured();
renderFilters();
renderResults();
renderRecent();
renderFavorites();
navigate();
