const terms = [
  {
    id: "legal-entity",
    ar: "الكيان القانوني",
    en: "Legal Entity",
    categoryAr: "القانون التجاري",
    categoryEn: "Commercial Law",

    shortAr:
      "الوضع القانوني لشخص طبيعي أو اعتباري، مثل شركة، والذي يحدد حقوقه والتزاماته وفقًا للقانون.",
    shortEn:
      "The legal status of a natural or legal person, such as a company, that determines their rights and obligations under the law.",

    fullAr:
      "هو شخص طبيعي أو اعتباري يعترف به القانون باعتباره وحدة مستقلة لها حقوق والتزامات قانونية. ويمكنه، وفقًا لطبيعته القانونية، إبرام العقود وامتلاك الحقوق وتحمل الالتزامات والمشاركة في المعاملات والإجراءات القانونية.",
    fullEn:
      "A natural or legal person recognized by law as an independent entity with legal rights and obligations. Depending on its legal nature, it may enter into contracts, hold rights, assume obligations, and participate in legal transactions and proceedings.",

    keywords: [
      "طبيعة العمل",
      "Nature of business",
      "نوع النشاط",
      "Type of activity"
    ],

    related: ["contract", "registration", "liability"]
  },

  {
    id: "tax-card",
    ar: "رقم البطاقة الضريبية",
    en: "Tax Card Number",
    categoryAr: "القانون التجاري",
    categoryEn: "Commercial Law",

    shortAr:
      "رقم تعريفي فريد يصدر عن الجهة الضريبية لتحديد هوية الممول ومتابعة التزاماته الضريبية.",
    shortEn:
      "A unique identification number issued by the tax authority to identify a taxpayer and track tax obligations.",

    fullAr:
      "هو رقم تعريفي فريد يُصدر للمسجلين ضريبيًا من الأفراد أو الشركات، ويُستخدم لتحديد هويتهم الضريبية ومتابعة الالتزامات والمعاملات الخاضعة للضريبة، والتعامل مع الجهات الضريبية وتقديم الإقرارات وسداد المستحقات.",
    fullEn:
      "A unique identification number issued by the tax authority to individuals or companies registered for tax purposes. It is used to identify the taxpayer, track tax obligations and taxable transactions, and support dealings with tax authorities, tax returns, and payments.",

    keywords: [
      "الرقم الضريبي",
      "Tax Number",
      "معرف الضرائب",
      "Tax ID"
    ],

    related: ["legal-entity", "registration"]
  },

  {
    id: "delegation",
    ar: "التفويض",
    en: "Delegation",
    categoryAr: "القانون الإداري",
    categoryEn: "Administrative Law",

    shortAr:
      "تكليف طرف آخر بأداء مهام أو مسؤوليات محددة نيابةً عن الطرف المفوِّض.",
    shortEn:
      "Assigning another party to perform specific tasks or responsibilities on behalf of the delegating party.",

    fullAr:
      "هو تكليف طرف آخر، مثل موظف أو وكيل، بأداء مهام أو واجبات أو مسؤوليات محددة نيابةً عن الطرف المفوِّض، مع احتفاظ المفوِّض بالمسؤولية النهائية عن الأعمال المفوَّضة.",
    fullEn:
      "The act of assigning another party, such as an employee or agent, to perform specific tasks, duties, or responsibilities on behalf of the delegating party, while the delegating party retains ultimate responsibility.",

    keywords: [
      "الإنابة",
      "Authorization",
      "التكليف",
      "Assignment"
    ],

    related: ["contract", "legal-entity"]
  },

  {
    id: "quality-control",
    ar: "مراقبة الجودة",
    en: "Quality Control",
    categoryAr: "القانون التجاري",
    categoryEn: "Commercial Law",

    shortAr:
      "عملية التحقق من مطابقة الأعمال أو المنتجات للمواصفات والمعايير المحددة.",
    shortEn:
      "The process of verifying that work or products comply with specified standards and requirements.",

    fullAr:
      "هي عملية التحقق من مطابقة الأعمال المنفذة للمواصفات والمعايير المحددة، من خلال الفحص والاختبارات والإجراءات الرقابية اللازمة لضمان الجودة واكتشاف حالات عدم المطابقة ومعالجتها.",
    fullEn:
      "The process of verifying that executed work complies with specified standards through inspections, testing, and quality control procedures to ensure quality and identify instances of non-compliance.",

    keywords: [
      "ضبط الجودة",
      "Quality Assurance",
      "التأكد من الجودة",
      "Quality Verification"
    ],

    related: ["contract", "obligations"]
  },

  {
    id: "termination",
    ar: "فسخ العقد",
    en: "Contract Termination",
    categoryAr: "القانون المدني",
    categoryEn: "Civil Law",

    shortAr:
      "الإنهاء القانوني للعقد قبل تنفيذه بالكامل وفقًا للشروط والأحكام القانونية.",
    shortEn:
      "The legal ending of a contract before its full execution according to applicable legal rules.",

    fullAr:
      "هو الإنهاء القانوني للعقد قبل تنفيذه بالكامل، سواء باتفاق الأطراف أو نتيجة إخلال أحد الأطراف بالتزاماته التعاقدية، وفقًا لشروط العقد والقانون الواجب التطبيق.",
    fullEn:
      "The legal ending of a contract before its full execution, whether by agreement of the parties or due to a breach of contractual obligations, according to the terms of the contract and applicable law.",

    keywords: [
      "إنهاء العقد",
      "Contract Termination",
      "إنهاء التعاقد",
      "Termination of Agreement"
    ],

    related: ["contract", "liability", "contract-term"]
  },

  {
    id: "commercial-agent",
    ar: "وكيل تجاري",
    en: "Commercial Agent",
    categoryAr: "القانون التجاري",
    categoryEn: "Commercial Law",

    shortAr:
      "وكيل يمثل الموكل في الأعمال والمعاملات التجارية ضمن حدود السلطة الممنوحة له.",
    shortEn:
      "An agent who represents a principal in commercial activities and transactions within the granted authority.",

    fullAr:
      "هو شخص يقوم بتمثيل الموكل في الأعمال أو المعاملات التجارية، مثل البيع والشراء، في حدود السلطة الممنوحة له ووفقًا للقواعد القانونية المنظمة للعلاقة بين الطرفين.",
    fullEn:
      "A person who represents a principal in commercial activities or transactions, such as sales and purchases, within the authority granted to the agent and according to applicable legal rules.",

    keywords: [
      "وكالة تجارية",
      "Commercial Agency",
      "وكيل",
      "Agent"
    ],

    related: ["contract", "delegation"]
  },

  {
    id: "duty-to-notify",
    ar: "واجب الإخطار",
    en: "Duty to Notify",
    categoryAr: "القانون التجاري",
    categoryEn: "Commercial Law",

    shortAr:
      "التزام بإبلاغ الطرف الآخر بالمعلومات أو الأحداث المهمة المتعلقة بالعلاقة القانونية أو التعاقدية.",
    shortEn:
      "The duty to inform another party of important information or events related to a legal or contractual relationship.",

    fullAr:
      "هو التزام بإبلاغ أو إخطار الطرف الآخر بالمعلومات أو الأحداث أو الظروف المهمة المرتبطة بعلاقة قانونية أو تعاقدية، عندما يكون هذا الإخطار مطلوبًا بموجب القانون أو الاتفاق.",
    fullEn:
      "An obligation to notify or inform another party of important information, events, or circumstances relevant to a legal or contractual relationship when required by law or agreement.",

    keywords: [
      "الإخطار",
      "Notification",
      "الإبلاغ",
      "Notice"
    ],

    related: ["commercial-agent", "contract", "confidentiality"]
  },

  {
    id: "confidentiality",
    ar: "السرية",
    en: "Confidentiality",
    categoryAr: "القانون المدني",
    categoryEn: "Civil Law",

    shortAr:
      "الالتزام بحماية المعلومات السرية ومنع إفشائها أو استخدامها من غير المصرح لهم.",
    shortEn:
      "The obligation to protect confidential information from unauthorized disclosure or use.",

    fullAr:
      "هي التزام بالحفاظ على سرية معلومات معينة ومنع إفشائها أو استخدامها من قبل أشخاص غير مصرح لهم، خاصة عندما تنشأ السرية من عقد أو علاقة قانونية أو نص قانوني.",
    fullEn:
      "An obligation to keep certain information confidential and prevent its disclosure or use by unauthorized persons, particularly where confidentiality arises from a contract, legal relationship, or applicable law.",

    keywords: [
      "سرية المعلومات",
      "Confidential Information",
      "عدم الإفشاء",
      "Non-disclosure"
    ],

    related: ["contract", "duty-to-notify"]
  },

  {
    id: "contract-term",
    ar: "مدة العقد",
    en: "Contract Term",
    categoryAr: "القانون المدني",
    categoryEn: "Civil Law",

    shortAr:
      "الفترة الزمنية التي يظل خلالها العقد ساري المفعول وتطبق خلالها حقوق والتزامات الأطراف.",
    shortEn:
      "The period during which a contract remains valid and its agreed rights and obligations apply.",

    fullAr:
      "هي الفترة الزمنية التي يظل خلالها العقد نافذًا وتطبق خلالها الحقوق والالتزامات المتفق عليها، مع مراعاة شروط العقد والقانون الواجب التطبيق.",
    fullEn:
      "The period during which a contract remains in force and its contractual rights and obligations apply, subject to the terms of the agreement and applicable law.",

    keywords: [
      "مدة التعاقد",
      "Contract Duration",
      "فترة العقد",
      "Contract Period"
    ],

    related: ["contract", "termination"]
  },

  {
    id: "jurisdiction",
    ar: "الاختصاص القضائي",
    en: "Competent Jurisdiction",
    categoryAr: "القانون الإداري",
    categoryEn: "Administrative Law",

    shortAr:
      "المحكمة أو الجهة القضائية المختصة قانونًا بنظر نزاع أو مسألة معينة.",
    shortEn:
      "The court or judicial body legally competent to hear and decide a particular dispute or matter.",

    fullAr:
      "هو الاختصاص القانوني لمحكمة أو جهة قضائية معينة بنظر والفصل في نزاع أو مسألة قانونية، وفقًا للقواعد المتعلقة بالاختصاص الموضوعي أو المكاني أو غيره من متطلبات الاختصاص.",
    fullEn:
      "The legal authority of a particular court or judicial body to hear and determine a dispute or legal matter according to applicable jurisdictional rules.",

    keywords: [
      "اختصاص المحكمة",
      "Court Jurisdiction",
      "مكان التقاضي",
      "Litigation Venue"
    ],

    related: ["plaintiff", "defendant", "judgment"]
  },

  {
    id: "contract",
    ar: "العقد",
    en: "Contract",
    categoryAr: "القانون المدني",
    categoryEn: "Civil Law",

    shortAr:
      "اتفاق بين طرفين أو أكثر ينشئ أو يعدل أو ينهي حقوقًا والتزامات قانونية.",
    shortEn:
      "An agreement between two or more parties that creates, changes, or ends legal rights and obligations.",

    fullAr:
      "هو اتفاق معترف به قانونًا بين طرفين أو أكثر ينشئ حقوقًا أو التزامات أو يعدلها أو ينهيها. ويختلف أثر العقد بحسب أطرافه وموضوعه والشكل المطلوب والقواعد القانونية المنظمة له.",
    fullEn:
      "A legally recognized agreement between two or more parties that establishes, changes, or ends legal rights or obligations. Its effect depends on the parties, subject matter, required formalities, and applicable rules.",

    keywords: [
      "اتفاق",
      "Agreement",
      "التزام",
      "Obligation"
    ],

    related: ["legal-entity", "liability", "registration"]
  },

  {
    id: "registration",
    ar: "التسجيل",
    en: "Registration",
    categoryAr: "القانون التجاري",
    categoryEn: "Commercial Law",

    shortAr:
      "إجراء رسمي يتم من خلاله قيد شخص أو كيان أو حق أو نشاط لدى جهة مختصة.",
    shortEn:
      "The formal recording of a person, entity, right, or activity with a competent authority.",

    fullAr:
      "هو إجراء إداري أو قانوني رسمي يتم من خلاله تسجيل معلومات أو حقوق أو أنشطة أو كيانات محددة لدى جهة مختصة. وقد يساهم التسجيل في إثبات أو إنشاء أو تسهيل الاعتراف بالوضع القانوني وفقًا للقواعد المعمول بها.",
    fullEn:
      "A formal administrative or legal process through which specified information, rights, activities, or entities are recorded with a competent authority. Registration may establish, evidence, or facilitate recognition of a legal status depending on applicable rules.",

    keywords: [
      "قيد",
      "Record",
      "سجل",
      "Register"
    ],

    related: ["legal-entity", "tax-card"]
  },

  {
    id: "liability",
    ar: "المسؤولية القانونية",
    en: "Legal Liability",
    categoryAr: "القانون المدني",
    categoryEn: "Civil Law",

    shortAr:
      "المسؤولية القانونية عن فعل أو امتناع أو ضرر أو إخلال بالتزام وفقًا للقانون.",
    shortEn:
      "The legal responsibility for an act, omission, damage, or breach of an obligation under applicable law.",

    fullAr:
      "هي مسؤولية قانونية قد تنشأ عندما يكون الشخص أو الكيان ملزمًا قانونًا بالمساءلة عن فعل أو امتناع أو ضرر أو إخلال بالتزام. وتختلف الآثار القانونية وفقًا للقواعد والظروف المطبقة.",
    fullEn:
      "A legal responsibility that may arise when a person or entity is required by law to answer for an act, omission, damage, or breach of an obligation. The consequences depend on the applicable legal rules and circumstances.",

    keywords: [
      "مسؤولية",
      "Responsibility",
      "تعويض",
      "Compensation"
    ],

    related: ["contract", "legal-entity"]
  }
];


/* =========================
   STATE
========================= */

const state = {
  query: "",
  category: "الكل",
  letter: "الكل",
  sort: "az",
  current: null
};


/* =========================
   HELPERS
========================= */

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];


function normalize(value) {
  return String(value)
    .toLocaleLowerCase("ar-EG")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}


/* =========================
   CATEGORIES
========================= */

function getCategories() {
  return [
    {
      ar: "الكل",
      en: "All"
    },
    {
      ar: "القانون التجاري",
      en: "Commercial Law"
    },
    {
      ar: "القانون المدني",
      en: "Civil Law"
    },
    {
      ar: "القانون الإداري",
      en: "Administrative Law"
    }
  ];
}


function categoryMatches(term, selected) {

  if (selected === "الكل") {
    return true;
  }

  return (
    term.categoryAr === selected ||
    term.categoryEn === selected
  );
}


/* =========================
   RECENT
========================= */

function saveRecent(id) {

  if (!id) return;

  let list = JSON.parse(
    localStorage.getItem("elpRecent") || "[]"
  );

  list = [
    id,
    ...list.filter(x => x !== id)
  ].slice(0, 8);

  localStorage.setItem(
    "elpRecent",
    JSON.stringify(list)
  );
}


function getRecent() {

  return JSON.parse(
    localStorage.getItem("elpRecent") || "[]"
  )
    .map(id => terms.find(t => t.id === id))
    .filter(Boolean);
}


/* =========================
   FAVORITES
========================= */

function getFavorites() {

  const ids = JSON.parse(
    localStorage.getItem("elpFavorites") || "[]"
  );

  return ids
    .map(id => terms.find(t => t.id === id))
    .filter(Boolean);
}


function isFavorite(id) {

  return getFavorites()
    .some(t => t.id === id);
}


function toggleFavorite(id) {

  let ids = JSON.parse(
    localStorage.getItem("elpFavorites") || "[]"
  );

  if (ids.includes(id)) {

    ids = ids.filter(
      x => x !== id
    );

  } else {

    ids = [id, ...ids];

  }

  localStorage.setItem(
    "elpFavorites",
    JSON.stringify(ids)
  );

  renderResults();
  renderFeatured();
  renderRecent();
  renderFavorites();

  if (state.current) {
    renderDetail(state.current);
  }
}


/* =========================
   CARD
========================= */

function card(t) {

  return `
    <article class="term-card">

      <div class="term-top">

        <div>

          <div
            class="term-ar"
            dir="rtl">

            ${t.ar}

          </div>

          <div class="term-en">

            ${t.en}

          </div>

        </div>

        <span class="category-pill">

          ${t.categoryAr}

        </span>

      </div>

      <p class="term-short">

        ${t.shortAr}

        <br><br>

        ${t.shortEn}

      </p>

      <div class="card-actions">

        <button
          class="open-term"
          data-open="${t.id}">

          View full definition →

        </button>

        <button
          class="star ${isFavorite(t.id) ? "saved" : ""}"
          data-fav="${t.id}"
          title="Save term">

          ${isFavorite(t.id) ? "★" : "☆"}

        </button>

      </div>

    </article>
  `;
}


function bindCards() {

  $$("[data-open]").forEach(btn => {

    btn.onclick = () =>
      openTerm(btn.dataset.open);

  });


  $$("[data-fav]").forEach(btn => {

    btn.onclick = () =>
      toggleFavorite(btn.dataset.fav);

  });

}


/* =========================
   HOME CATEGORIES
========================= */

function renderCategoryCards() {

  const labels = [

    [
      "القانون التجاري",
      "01",
      "Commercial Law",
      "الشركات والتسجيل والأعمال"
    ],

    [
      "القانون المدني",
      "02",
      "Civil Law",
      "العقود والالتزامات والمسؤولية"
    ],

    [
      "القانون الإداري",
      "03",
      "Administrative Law",
      "الإدارة والتفويض والاختصاص"
    ]

  ];


  $("#categoryCards").innerHTML =
    labels.map(([ar, number, en, desc]) => `

      <div
        class="category-card"
        data-category-card="${ar}">

        <div class="category-icon">
          ${number}
        </div>

        <h3>
          ${ar}
        </h3>

        <p>
          ${en} · ${desc}
        </p>

      </div>

    `).join("");


  $$("[data-category-card]").forEach(card => {

    card.onclick = () => {

      state.category =
        card.dataset.categoryCard;

      state.letter = "الكل";
      state.query = "";

      $("#searchInput").value = "";

      location.hash = "dictionary";

      renderFilters();
      renderResults();

    };

  });

}


/* =========================
   FEATURED
========================= */

function renderFeatured() {

  $("#featuredTerms").innerHTML =
    terms
      .slice(0, 3)
      .map(card)
      .join("");

  bindCards();
}


/* =========================
   FILTERS
========================= */

function renderFilters() {

  const categories =
    getCategories();


  $("#categoryFilters").innerHTML =
    categories.map(c => `

      <button
        class="cat-btn ${
          state.category === c.ar
            ? "active"
            : ""
        }"
        data-cat="${c.ar}">

        ${c.ar}

        <small
          style="opacity:.6;margin-left:4px">

          ${c.en}

        </small>

      </button>

    `).join("");


  $$("[data-cat]").forEach(btn => {

    btn.onclick = () => {

      state.category =
        btn.dataset.cat;

      state.letter = "الكل";

      renderFilters();
      renderResults();

    };

  });


  const letters = [
    "الكل",
    ..."ابتثجحخدذرزسشصضطظعغفقكلمنهوي"
  ];


  $("#alphabet").innerHTML =
    letters.map(letter => `

      <button
        class="letter-btn ${
          state.letter === letter
            ? "active"
            : ""
        }"
        data-letter="${letter}">

        ${letter}

      </button>

    `).join("");


  $$("[data-letter]").forEach(btn => {

    btn.onclick = () => {

      state.letter =
        btn.dataset.letter;

      renderAlphabet();
      renderResults();

    };

  });

}


function renderAlphabet() {

  $$(".letter-btn").forEach(btn => {

    btn.classList.toggle(
      "active",
      btn.dataset.letter === state.letter
    );

  });

}


/* =========================
   LETTER FILTER
========================= */

function matchesLetter(t) {

  if (state.letter === "الكل") {
    return true;
  }

  return normalize(t.ar)
    .startsWith(
      normalize(state.letter)
    );
}


/* =========================
   SEARCH
========================= */

function filteredTerms() {

  const q =
    normalize(state.query);


  let list = terms.filter(t => {

    const searchable = [

      t.ar,
      t.en,

      t.categoryAr,
      t.categoryEn,

      t.shortAr,
      t.shortEn,

      t.fullAr,
      t.fullEn,

      ...t.keywords

    ]
      .map(normalize)
      .join(" ");


    return (

      (!q || searchable.includes(q))

      &&

      categoryMatches(
        t,
        state.category
      )

      &&

      matchesLetter(t)

    );

  });


  list.sort((a, b) => {

    const x =
      normalize(a.ar);

    const y =
      normalize(b.ar);


    return state.sort === "az"
      ? x.localeCompare(y, "ar")
      : y.localeCompare(x, "ar");

  });


  return list;
}


/* =========================
   SIMILAR SEARCH
========================= */

function similarTerms(q) {

  const nq =
    normalize(q);

  if (!nq) return [];


  const tokens =
    nq.split(/\s+/)
      .filter(Boolean);


  return terms
    .map(t => {

      const hay =
        normalize([

          t.ar,
          t.en,
          t.categoryAr,
          t.categoryEn,
          ...t.keywords

        ].join(" "));


      let score = 0;


      tokens.forEach(token => {

        if (hay.includes(token)) {
          score += 2;
        }

      });


      if (
        normalize(t.ar)
          .startsWith(nq)
      ) {
        score += 3;
      }


      if (
        normalize(t.en)
          .startsWith(nq)
      ) {
        score += 3;
      }


      if (
        normalize(t.categoryAr)
          .includes(nq)
      ) {
        score += 2;
      }


      if (
        normalize(t.categoryEn)
          .includes(nq)
      ) {
        score += 2;
      }


      return {
        t,
        score
      };

    })
    .filter(x => x.score > 0)
    .sort(
      (a, b) =>
        b.score - a.score
    )
    .slice(0, 4)
    .map(x => x.t);

}


/* =========================
   RESULTS
========================= */

function renderResults() {

  const list =
    filteredTerms();


  $("#resultCount").textContent =
    `${list.length} term${
      list.length === 1
        ? ""
        : "s"
    }`;


  $("#activeFilterText")
    .textContent = [

      state.category !== "الكل"
        ? state.category
        : "",

      state.letter !== "الكل"
        ? `حرف ${state.letter}`
        : "",

      state.query
        ? `بحث: "${state.query}"`
        : ""

    ]
      .filter(Boolean)
      .join(" • ");


  $("#resultsGrid").innerHTML =
    list
      .map(card)
      .join("");


  bindCards();


  const exact =
    terms.some(t =>

      normalize(t.en) ===
      normalize(state.query)

      ||

      normalize(t.ar) ===
      normalize(state.query)

      ||

      normalize(t.categoryAr) ===
      normalize(state.query)

      ||

      normalize(t.categoryEn) ===
      normalize(state.query)

    );


  const box =
    $("#noExactMatch");


  if (
    state.query &&
    !exact
  ) {

    const similar =
      similarTerms(
        state.query
      );


    if (similar.length) {

      box.classList.remove(
        "hidden"
      );


      box.innerHTML = `

        <strong>
          No exact match found.
        </strong>

        <span>

          Here are some terms that
          may be related to
          “${escapeHtml(
            state.query
          )}”:

          ${similar.map(t => `

            <button
              class="related-link"
              data-open="${t.id}">

              ${escapeHtml(t.ar)}

            </button>

          `).join(" ")}

        </span>

      `;


      $$("[data-open]", box)
        .forEach(btn => {

          btn.onclick = () =>
            openTerm(
              btn.dataset.open
            );

        });

    } else if (!list.length) {

      box.classList.remove(
        "hidden"
      );


      box.innerHTML = `

        <strong>
          No exact match found.
        </strong>

        <span>

          We could not find a close
          demo term for
          “${escapeHtml(
            state.query
          )}”.

          Try another keyword or
          browse by category.

        </span>

      `;

    } else {

      box.classList.add(
        "hidden"
      );

    }

  } else {

    box.classList.add(
      "hidden"
    );

  }

}


/* =========================
   ESCAPE HTML
========================= */

function escapeHtml(s) {

  return String(s).replace(
    /[&<>"']/g,

    c => ({

      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"

    }[c])

  );

}


/* =========================
   OPEN TERM
========================= */

function openTerm(id) {

  const t =
    terms.find(
      x => x.id === id
    );


  if (!t) return;


  state.current = t;

  saveRecent(id);

  renderDetail(t);

  location.hash = "details";

  renderRecent();

}


/* =========================
   DETAIL
========================= */

function renderDetail(t) {

  const related =
    t.related
      .map(
        id =>
          terms.find(
            x => x.id === id
          )
      )
      .filter(Boolean);


  $("#detailContent").innerHTML = `

    <article class="detail-shell">

      <div class="detail-hero">

        <div class="detail-category">

          ${t.categoryAr.toUpperCase()}

          · ${t.categoryEn}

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

          <button
            data-fav="${t.id}">

            ${
              isFavorite(t.id)
                ? "★ Saved"
                : "☆ Save term"
            }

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

          <div
            class="definition-ar"
            dir="rtl">

            ${t.shortAr}

          </div>


          <div
            class="definition-en"
            style="margin-top:12px">

            ${t.shortEn}

          </div>

        </div>


        <div class="detail-columns">

          <div>

            <div class="info-section">

              <h3>
                Keywords & synonyms
              </h3>


              <div class="keyword-list">

                ${t.keywords.map(
                  keyword => `

                    <span class="keyword">
                      ${keyword}
                    </span>

                  `
                ).join("")}

              </div>

            </div>


            <div
              class="info-section"
              style="margin-top:25px">

              <h3>
                Related legal terms
              </h3>


              <div class="related-list">

                ${related.map(
                  r => `

                    <button
                      class="related-link"
                      data-open="${r.id}">

                      ${r.ar} · ${r.en}

                    </button>

                  `
                ).join("")}

              </div>

            </div>

          </div>


          <div class="info-section">

            <h3>
              ELP connection
            </h3>

            <p class="term-short">

              Related ELP content can be
              connected here in a future
              integrated version.

            </p>

          </div>

        </div>


        <div class="disclaimer">

          Prototype content only.
          Definitions are demo material
          for training and should not be
          presented as authoritative legal advice.

        </div>

      </div>

    </article>

  `;


  /* FAVORITE */

  $$(
    "[data-fav]",
    $("#detailContent")
  ).forEach(btn => {

    btn.onclick = () =>
      toggleFavorite(
        btn.dataset.fav
      );

  });


  /* PRINT */

  $("#printBtn").onclick =
    () => window.print();


  /* DEFINITION TABS */

  $$("[data-tab]").forEach(tab => {

    tab.onclick = () => {

      $$("[data-tab]")
        .forEach(x =>
          x.classList.remove(
            "active"
          )
        );


      tab.classList.add(
        "active"
      );


      const el =
        $("#definitionText");


      if (
        tab.dataset.tab ===
        "simple"
      ) {

        el.innerHTML = `

          <div
            class="definition-ar"
            dir="rtl">

            ${t.shortAr}

          </div>

          <div
            class="definition-en"
            style="margin-top:12px">

            ${t.shortEn}

          </div>

        `;

      } else {

        el.innerHTML = `

          <div
            class="definition-ar"
            dir="rtl">

            ${t.fullAr}

          </div>

          <div
            class="definition-en"
            style="margin-top:12px">

            ${t.fullEn}

          </div>

        `;

      }

    };

  });


  /* RELATED TERMS */

  $$(
    "[data-open]",
    $("#detailContent")
  ).forEach(btn => {

    btn.onclick = () =>
      openTerm(
        btn.dataset.open
      );

  });

}


/* =========================
   RECENT PAGE
========================= */

function renderRecent() {

  const list =
    getRecent();


  $("#recentGrid").innerHTML =
    list.map(card).join("");


  $("#emptyRecent")
    .classList.toggle(
      "hidden",
      list.length > 0
    );


  bindCards();

}


/* =========================
   FAVORITES PAGE
========================= */

function renderFavorites() {

  const list =
    getFavorites();


  $("#favoritesGrid").innerHTML =
    list.map(card).join("");


  $("#emptyFavorites")
    .classList.toggle(
      "hidden",
      list.length > 0
    );


  bindCards();

}


/* =========================
   NAVIGATION
========================= */

function navigate() {

  const hash =
    location.hash.replace(
      "#",
      ""
    ) || "home";


  $$(".page-section")
    .forEach(section => {

      section.classList.toggle(
        "active",
        section.id === hash
      );

    });


  $$(".main-nav a")
    .forEach(link => {

      link.classList.toggle(
        "active",
        link.dataset.nav === hash
      );

    });


  if (
    hash === "dictionary"
  ) {

    renderFilters();
    renderResults();

  }


  if (
    hash === "recent"
  ) {

    renderRecent();

  }


  if (
    hash === "favorites"
  ) {

    renderFavorites();

  }


  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}


/* =========================
   HERO SEARCH
========================= */

$("#heroSearchForm").onsubmit =
  e => {

    e.preventDefault();


    state.query =
      $("#heroSearch")
        .value
        .trim();


    state.category = "الكل";
    state.letter = "الكل";


    $("#searchInput").value =
      state.query;


    location.hash =
      "dictionary";


    renderFilters();
    renderResults();

  };


/* =========================
   DICTIONARY SEARCH
========================= */

$("#searchInput").oninput =
  e => {

    state.query =
      e.target.value;

    renderResults();

  };


/* =========================
   SORT
========================= */

$("#sortSelect").onchange =
  e => {

    state.sort =
      e.target.value;

    renderResults();

  };


/* =========================
   CLEAR FILTERS
========================= */

$("#clearFilters").onclick =
  () => {

    state.query = "";
    state.category = "الكل";
    state.letter = "الكل";


    $("#searchInput").value =
      "";


    renderFilters();
    renderResults();

  };


/* =========================
   SEARCH HINTS
========================= */

$$(".hint").forEach(hint => {

  hint.onclick = () => {

    $("#heroSearch").value =
      hint.dataset.search;


    state.query =
      hint.dataset.search;


    state.category = "الكل";
    state.letter = "الكل";


    $("#searchInput").value =
      state.query;


    location.hash =
      "dictionary";


    renderFilters();
    renderResults();

  };

});


/* =========================
   BACK BUTTON
========================= */

$("#backToResults").onclick =
  () => {

    location.hash =
      "dictionary";

  };


/* =========================
   DARK MODE
========================= */

$("#themeBtn").onclick =
  () => {

    document.body.classList.toggle(
      "dark"
    );


    localStorage.setItem(
      "elpTheme",

      document.body.classList.contains(
        "dark"
      )
        ? "dark"
        : "light"
    );

  };


if (
  localStorage.getItem(
    "elpTheme"
  ) === "dark"
) {

  document.body.classList.add(
    "dark"
  );

}


/* =========================
   REMOVE LANGUAGE BUTTON
========================= */

const languageBtn =
  $("#languageBtn");


if (languageBtn) {

  languageBtn.style.display =
    "none";

}


/* =========================
   INITIALIZE
========================= */

window.addEventListener(
  "hashchange",
  navigate
);


renderCategoryCards();
renderFeatured();
renderFilters();
renderResults();
renderRecent();
renderFavorites();
navigate();
