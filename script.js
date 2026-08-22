const terms = [
  {
    id:"legal-entity",
    ar:"الكيان القانوني",
    en:"Legal Entity",
    category:"القانون التجاري",
    categoryEn:"Commercial Law",
    short:"A person or organization recognized by law as an independent unit with legal rights and obligations.",
    full:"A natural or legal person recognized by law as an independent entity with its own legal rights and obligations. Depending on its legal nature, it may enter into contracts, hold rights, assume obligations, conduct legal and financial activities, and participate in legal transactions and proceedings.",
    keywords:["طبيعة العمل","Nature of business","نوع النشاط","Type of activity"],
    related:["contract","registration"]
  },
  {
    id:"tax-card",
    ar:"رقم البطاقة الضريبية",
    en:"Tax Card Number",
    category:"القانون التجاري",
    categoryEn:"Commercial Law",
    short:"A unique identification number issued by the tax authority to identify a taxpayer and track tax obligations.",
    full:"A unique identification number issued by the tax authority to individuals or companies registered for tax purposes. It is used to identify the taxpayer and track tax obligations and taxable financial transactions.",
    keywords:["الرقم الضريبي","Tax number","معرف الضرائب","Tax ID"],
    related:["tax-authority","obligations"]
  },
  {
    id:"delegation",
    ar:"التفويض",
    en:"Delegation",
    category:"القانون الإداري",
    categoryEn:"Administrative Law",
    short:"Assigning another party to perform specific tasks or responsibilities on behalf of the delegating party.",
    full:"The act of assigning another party, such as an employee, agent, or subcontractor, to perform specified tasks or responsibilities on behalf of the delegating party while responsibility remains with the delegating party.",
    keywords:["الإنابة","Authorization","التكليف","Assignment"],
    related:["power-of-attorney","obligations"]
  },
  {
    id:"quality-control",
    ar:"مراقبة الجودة",
    en:"Quality Control",
    category:"القانون التجاري",
    categoryEn:"Commercial Law",
    short:"The process of checking whether work complies with specified standards and requirements.",
    full:"A process of inspection, testing, and monitoring used to verify that work or products comply with specified standards, requirements, or contractual specifications.",
    keywords:["ضبط الجودة","Quality assurance","التأكد من الجودة","Quality verification"],
    related:["contract"]
  },
  {
    id:"termination",
    ar:"فسخ العقد",
    en:"Contract Termination",
    category:"القانون المدني",
    categoryEn:"Civil Law",
    short:"The legal ending of a contract before its full execution, according to applicable rules.",
    full:"The legal ending of a contract before its full execution, whether by agreement of the parties or because of a breach, subject to the terms of the contract and applicable law.",
    keywords:["إنهاء العقد","Contract Termination","إنهاء التعاقد","Termination of Agreement"],
    related:["contract","liability","obligations"]
  },
  {
    id:"commercial-agent",
    ar:"وكيل تجاري",
    en:"Commercial Agent",
    category:"القانون التجاري",
    categoryEn:"Commercial Law",
    short:"An agent who represents a principal in commercial transactions and related business activities.",
    full:"A person or entity acting on behalf of a principal in commercial transactions, sales, purchases, or other business activities within the scope of the agency relationship.",
    keywords:["وكالة تجارية","Commercial Agency","سمسار","Broker"],
    related:["contract","delegation"]
  },
  {
    id:"duty-to-notify",
    ar:"واجب الإخطار",
    en:"Duty to Notify",
    category:"القانون التجاري",
    categoryEn:"Commercial Law",
    short:"The duty to inform another party of important information relevant to a legal or contractual relationship.",
    full:"An obligation to provide another party with relevant or important information within the circumstances and time required by the applicable legal or contractual rules.",
    keywords:["الإخطار","Notification","الإبلاغ","Notice"],
    related:["commercial-agent","contract","obligations"]
  },
  {
    id:"confidentiality",
    ar:"السرية",
    en:"Confidentiality",
    category:"القانون المدني",
    categoryEn:"Civil Law",
    short:"The obligation to protect confidential information from unauthorized disclosure.",
    full:"An obligation to keep confidential information protected and not disclose it to unauthorized persons, subject to the applicable legal or contractual requirements.",
    keywords:["واجب الولاء","Duty of loyalty","علاقة محل الثقة","Fiduciary Relationship"],
    related:["contract","obligations"]
  },
  {
    id:"contract-term",
    ar:"مدة العقد",
    en:"Contract Term",
    category:"القانون المدني",
    categoryEn:"Civil Law",
    short:"The period during which a contract remains valid and produces its intended legal effects.",
    full:"The period specified by the parties or determined by applicable law during which the contract remains in force and its obligations and rights apply.",
    keywords:["تجديد العقد","Contract Renewal","انتهاء العقد","Contract Expiration","مدة الالتزام","Obligation Period"],
    related:["contract","termination"]
  },
  {
    id:"competent-jurisdiction",
    ar:"الاختصاص القضائي",
    en:"Competent Jurisdiction",
    category:"القانون الإداري",
    categoryEn:"Administrative Law",
    short:"The court or judicial authority legally competent to hear a particular dispute.",
    full:"The legal authority of a particular court or judicial body to hear and determine a dispute according to the applicable rules concerning subject matter, parties, territory, or procedure.",
    keywords:["النزاع القضائي","Legal Dispute","مكان التقاضي","Litigation Venue","التحكيم الدولي","International Arbitration"],
    related:["plaintiff","defendant","judgment"]
  },

  /* Additional demo terms */
  {
    id:"contract",
    ar:"العقد",
    en:"Contract",
    category:"القانون المدني",
    categoryEn:"Civil Law",
    short:"An agreement between parties that creates, changes, or ends legal obligations.",
    full:"A legally recognized agreement between two or more parties that establishes rights and obligations according to applicable law.",
    keywords:["اتفاق","Agreement","التزام","Obligation"],
    related:["termination","contract-term","obligations"]
  },
  {
    id:"registration",
    ar:"التسجيل",
    en:"Registration",
    category:"القانون التجاري",
    categoryEn:"Commercial Law",
    short:"The formal recording of a person, entity, right, or activity with a competent authority.",
    full:"A formal administrative or legal process through which specified information, rights, activities, or entities are recorded with a competent authority.",
    keywords:["قيد","Record","سجل","Register"],
    related:["legal-entity","tax-card"]
  },
  {
    id:"liability",
    ar:"المسؤولية القانونية",
    en:"Legal Liability",
    category:"القانون المدني",
    categoryEn:"Civil Law",
    short:"The legal responsibility for an act, omission, damage, or obligation.",
    full:"A legal responsibility that may arise when a person or entity is required by law to answer for an act, omission, damage, or breach of an obligation.",
    keywords:["مسؤولية","Responsibility","تعويض","Compensation"],
    related:["contract","obligations"]
  },
  {
    id:"power-of-attorney",
    ar:"التوكيل",
    en:"Power of Attorney",
    category:"القانون الإجرائي",
    categoryEn:"Procedural Law",
    short:"A legal authorization allowing one person to act on behalf of another within specified powers.",
    full:"A legal authorization by which one person grants another person authority to perform specified acts or represent them within the scope of the authorization.",
    keywords:["وكالة","Agency","تفويض","Authorization"],
    related:["delegation","contract"]
  },
  {
    id:"plaintiff",
    ar:"المدعي",
    en:"Plaintiff",
    category:"القانون الإجرائي",
    categoryEn:"Procedural Law",
    short:"The party who brings a legal claim before a competent court.",
    full:"The party who initiates a legal proceeding by presenting a claim or seeking a remedy before a competent court or authority.",
    keywords:["صاحب الدعوى","Claimant","دعوى","Claim"],
    related:["defendant","judgment","evidence"]
  },
  {
    id:"defendant",
    ar:"المدعى عليه",
    en:"Defendant",
    category:"القانون الإجرائي",
    categoryEn:"Procedural Law",
    short:"The party against whom a legal claim or proceeding is brought.",
    full:"The party named in a legal proceeding against whom a claim, request, or allegation is made.",
    keywords:["طرف الدعوى","Party","رد","Response"],
    related:["plaintiff","judgment","evidence"]
  },
  {
    id:"evidence",
    ar:"الدليل",
    en:"Evidence",
    category:"القانون الإجرائي",
    categoryEn:"Procedural Law",
    short:"Information or material presented to support or challenge a fact or legal claim.",
    full:"Information, documents, testimony, or other admissible material used in a legal proceeding to establish, support, or challenge relevant facts.",
    keywords:["إثبات","Proof","مستند","Document"],
    related:["plaintiff","defendant","judgment"]
  },
  {
    id:"judgment",
    ar:"الحكم القضائي",
    en:"Judgment",
    category:"القانون الإجرائي",
    categoryEn:"Procedural Law",
    short:"A formal decision issued by a competent court resolving a matter before it.",
    full:"A formal decision issued by a competent court in a proceeding that may determine rights, obligations, claims, or other matters placed before the court.",
    keywords:["قرار قضائي","Court Decision","قضاء","Court"],
    related:["plaintiff","defendant","evidence"]
  },
  {
    id:"tax-authority",
    ar:"الجهاز الضريبي",
    en:"Tax Authority",
    category:"القانون الضريبي",
    categoryEn:"Tax Law",
    short:"The competent public authority responsible for administering and enforcing tax rules.",
    full:"The competent public authority responsible for administering tax legislation, receiving required filings, collecting taxes, and carrying out tax-related procedures.",
    keywords:["الضرائب","Tax Administration","مصلحة الضرائب","Tax Office"],
    related:["tax-card","obligations"]
  },
  {
    id:"obligations",
    ar:"الالتزامات",
    en:"Obligations",
    category:"القانون المدني",
    categoryEn:"Civil Law",
    short:"Legal duties that require a person or entity to perform, give, or refrain from an act.",
    full:"Legal duties owed by one party to another or imposed by law. An obligation may require a person or entity to give something, perform an act, or refrain from an act.",
    keywords:["واجبات","Duties","حق","Right"],
    related:["contract","liability"]
  }
];

const state = {
  query:"",
  category:"All",
  letter:"All",
  sort:"az",
  current:null
};

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

function normalize(v){
  return String(v)
    .toLocaleLowerCase("ar-EG")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g,"")
    .trim();
}

/* =========================
   CATEGORIES
========================= */

function getCategories(){
  return [
    "All",
    ...new Set(terms.map(t => t.category))
  ];
}

/* =========================
   RECENT / FAVORITES
========================= */

function saveRecent(id){
  if(!id) return;

  let list = JSON.parse(
    localStorage.getItem("elpRecent") || "[]"
  );

  list = [
    id,
    ...list.filter(x => x !== id)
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
  .map(id => terms.find(t => t.id === id))
  .filter(Boolean);
}

function getFavorites(){
  const ids = JSON.parse(
    localStorage.getItem("elpFavorites") || "[]"
  );

  return ids
    .map(id => terms.find(t => t.id === id))
    .filter(Boolean);
}

function isFavorite(id){
  return getFavorites().some(t => t.id === id);
}

function toggleFavorite(id){

  let ids = JSON.parse(
    localStorage.getItem("elpFavorites") || "[]"
  );

  ids = ids.includes(id)
    ? ids.filter(x => x !== id)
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
   CARD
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
          class="star ${isFavorite(t.id) ? "saved" : ""}"
          data-fav="${t.id}"
          title="Save term">

          ${isFavorite(t.id) ? "★" : "☆"}

        </button>

      </div>

    </article>
  `;
}

function bindCards(){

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
   CATEGORY CARDS
========================= */

function renderCategoryCards(){

  const labels = [

    ["القانون التجاري","01","الشركات والتسجيل والأعمال"],

    ["القانون المدني","02","العقود والالتزامات والمسؤولية"],

    ["القانون الإجرائي","03","الدعاوى والمحاكم والأدلة"],

    ["القانون الضريبي","04","الإدارة والالتزامات الضريبية"]

  ];

  $("#categoryCards").innerHTML =
    labels.map(([name,note,desc]) => `

      <div
        class="category-card"
        data-category-card="${name}">

        <div class="category-icon">
          ${note}
        </div>

        <h3>${name}</h3>

        <p>${desc}</p>

      </div>

    `).join("");

  $$("[data-category-card]").forEach(c => {

    c.onclick = () => {

      state.category =
        c.dataset.categoryCard;

      state.letter = "All";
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

function renderFeatured(){

  $("#featuredTerms").innerHTML =
    terms.slice(0,3)
      .map(card)
      .join("");

  bindCards();
}

/* =========================
   FILTERS
========================= */

function renderFilters(){

  $("#categoryFilters").innerHTML =
    getCategories()
      .map(c => `

        <button
          class="cat-btn ${state.category === c ? "active" : ""}"
          data-cat="${c}">

          ${c === "All" ? "الكل" : c}

        </button>

      `)
      .join("");

  $$("[data-cat]").forEach(btn => {

    btn.onclick = () => {

      state.category =
        btn.dataset.cat;

      state.letter = "All";

      renderFilters();
      renderResults();

    };

  });

  renderAlphabet();
}

/* =========================
   ARABIC ALPHABET
========================= */

function renderAlphabet(){

  const letters = [
    "All",
    "ا","ب","ت","ث","ج","ح","خ",
    "د","ذ","ر","ز","س","ش","ص","ض",
    "ط","ظ","ع","غ","ف","ق","ك","ل",
    "م","ن","ه","و","ي"
  ];

  $("#alphabet").innerHTML =
    letters.map(l => `

      <button
        class="letter-btn ${state.letter === l ? "active" : ""}"
        data-letter="${l}">

        ${l === "All" ? "الكل" : l}

      </button>

    `)
    .join("");

  $$("[data-letter]").forEach(btn => {

    btn.onclick = () => {

      state.letter =
        btn.dataset.letter;

      renderAlphabet();
      renderResults();

    };

  });
}

/* =========================
   LETTER MATCH
========================= */

function matchesLetter(t){

  if(state.letter === "All"){
    return true;
  }

  return t.ar.trim().startsWith(
    state.letter
  );
}

/* =========================
   SEARCH
========================= */

function filteredTerms(){

  const q = normalize(state.query);

  let list = terms.filter(t => {

    const searchable = [

      t.ar,
      t.en,

      t.category,
      t.categoryEn,

      t.short,
      t.full,

      ...t.keywords

    ]
    .map(normalize)
    .join(" ");

    const searchMatch =
      !q || searchable.includes(q);

    const categoryMatch =
      state.category === "All" ||
      t.category === state.category;

    const letterMatch =
      matchesLetter(t);

    return (
      searchMatch &&
      categoryMatch &&
      letterMatch
    );

  });

  list.sort((a,b) => {

    const x = normalize(a.ar);
    const y = normalize(b.ar);

    return state.sort === "az"
      ? x.localeCompare(y,"ar")
      : y.localeCompare(x,"ar");

  });

  return list;
}

/* =========================
   SIMILAR SEARCH
========================= */

function similarTerms(q){

  const nq = normalize(q);

  if(!nq) return [];

  const tokens =
    nq.split(/\s+/).filter(Boolean);

  return terms
    .map(t => {

      const hay = normalize([

        t.ar,
        t.en,
        t.category,
        t.categoryEn,
        ...t.keywords

      ].join(" "));

      let score = 0;

      tokens.forEach(tok => {

        if(hay.includes(tok)){
          score += 2;
        }

      });

      if(
        normalize(t.ar).startsWith(nq) ||
        normalize(t.en).startsWith(nq)
      ){
        score += 3;
      }

      return {
        t,
        score
      };

    })
    .filter(x => x.score > 0)
    .sort((a,b) => b.score - a.score)
    .slice(0,4)
    .map(x => x.t);
}

/* =========================
   RESULTS
========================= */

function renderResults(){

  const list = filteredTerms();

  $("#resultCount").textContent =
    `${list.length} term${list.length === 1 ? "" : "s"}`;

  $("#activeFilterText").textContent = [

    state.category !== "All"
      ? state.category
      : "",

    state.letter !== "All"
      ? `حرف ${state.letter}`
      : "",

    state.query
      ? `بحث: "${state.query}"`
      : ""

  ]
  .filter(Boolean)
  .join(" • ");

  $("#resultsGrid").innerHTML =
    list.map(card).join("");

  bindCards();

  const exact =
    terms.some(t =>
      normalize(t.en) === normalize(state.query) ||
      normalize(t.ar) === normalize(state.query) ||
      normalize(t.category) === normalize(state.query) ||
      normalize(t.categoryEn) === normalize(state.query)
    );

  const box = $("#noExactMatch");

  if(state.query && !exact){

    const similar =
      similarTerms(state.query);

    if(similar.length){

      box.classList.remove("hidden");

      box.innerHTML = `
        <strong>No exact match found.</strong>

        <span>
          Here are some terms that may be related to
          “${escapeHtml(state.query)}”:

          ${similar.map(t => `

            <button
              class="related-link"
              data-open="${t.id}">

              ${escapeHtml(t.en)}

            </button>

          `).join(" ")}

        </span>
      `;

      $$("[data-open]",box).forEach(btn => {

        btn.onclick = () =>
          openTerm(btn.dataset.open);

      });

    }
    else if(!list.length){

      box.classList.remove("hidden");

      box.innerHTML = `
        <strong>No exact match found.</strong>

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
    c => ({
      "&":"&amp;",
      "<":"&lt;",
      ">":"&gt;",
      "\"":"&quot;",
      "'":"&#039;"
    }[c])
  );

}

/* =========================
   DETAIL
========================= */

function openTerm(id){

  const t =
    terms.find(x => x.id === id);

  if(!t) return;

  state.current = t;

  saveRecent(id);

  renderDetail(t);

  location.hash = "details";

  renderRecent();
}

function renderDetail(t){

  const related =
    t.related
      .map(id => terms.find(x => x.id === id))
      .filter(Boolean);

  $("#detailContent").innerHTML = `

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

                ${t.keywords.map(k => `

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

                ${related.map(r => `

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
    .forEach(btn => {

      btn.onclick = () =>
        toggleFavorite(btn.dataset.fav);

    });

  $("#printBtn").onclick =
    () => window.print();

  $$("[data-tab]").forEach(tab => {

    tab.onclick = () => {

      $$("[data-tab]")
        .forEach(x =>
          x.classList.remove("active")
        );

      tab.classList.add("active");

      const el =
        $("#definitionText");

      el.textContent =
        tab.dataset.tab === "simple"
          ? t.short
          : t.full;

    };

  });

  $$("[data-open]",$("#detailContent"))
    .forEach(btn => {

      btn.onclick = () =>
        openTerm(btn.dataset.open);

    });
}

/* =========================
   RECENT
========================= */

function renderRecent(){

  const list = getRecent();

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
   FAVORITES
========================= */

function renderFavorites(){

  const list = getFavorites();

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

function navigate(){

  const hash =
    location.hash.replace("#","") || "home";

  $$(".page-section")
    .forEach(section => {

      section.classList.toggle(
        "active",
        section.id === hash
      );

    });

  $$(".main-nav a")
    .forEach(a => {

      a.classList.toggle(
        "active",
        a.dataset.nav === hash
      );

    });

  if(hash === "dictionary"){

    renderFilters();
    renderResults();

  }

  if(hash === "recent"){
    renderRecent();
  }

  if(hash === "favorites"){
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

$("#heroSearchForm").onsubmit = e => {

  e.preventDefault();

  state.query =
    $("#heroSearch").value.trim();

  state.category = "All";
  state.letter = "All";

  $("#searchInput").value =
    state.query;

  const exactTerm =
    terms.find(t =>
      normalize(t.en) === normalize(state.query) ||
      normalize(t.ar) === normalize(state.query)
    );

  if(exactTerm){
    saveRecent(exactTerm.id);
  }

  location.hash = "dictionary";

  renderFilters();
  renderResults();
};

/* =========================
   SEARCH INPUT
========================= */

$("#searchInput").oninput = e => {

  state.query =
    e.target.value;

  renderResults();

};

/* =========================
   SORT
========================= */

$("#sortSelect").onchange = e => {

  state.sort =
    e.target.value;

  renderResults();

};

/* =========================
   CLEAR FILTERS
========================= */

$("#clearFilters").onclick = () => {

  state.query = "";
  state.category = "All";
  state.letter = "All";

  $("#searchInput").value = "";

  renderFilters();
  renderResults();

};

/* =========================
   HERO HINTS
========================= */

$$(".hint").forEach(h => {

  h.onclick = () => {

    $("#heroSearch").value =
      h.dataset.search;

    state.query =
      h.dataset.search;

    state.category = "All";
    state.letter = "All";

    $("#searchInput").value =
      state.query;

    location.hash = "dictionary";

    renderFilters();
    renderResults();

  };

});

/* =========================
   BACK
========================= */

$("#backToResults").onclick =
  () => location.hash = "dictionary";

/* =========================
   THEME
========================= */

$("#themeBtn").onclick = () => {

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
   DISABLED / HIDDEN
========================= */

const languageBtn =
  $("#languageBtn");

if(languageBtn){
  languageBtn.style.display = "none";
}

/* =========================
   INITIAL LOAD
========================= */

if(
  localStorage.getItem("elpTheme") === "dark"
){
  document.body.classList.add("dark");
}

window.addEventListener(
  "hashchange",
  navigate
);

/* Render everything */

renderCategoryCards();
renderFeatured();
renderFilters();
renderResults();
renderRecent();
renderFavorites();
navigate();
