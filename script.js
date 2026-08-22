const terms = [
  {
    id:"legal-entity",
    ar:"الكيان القانوني",
    en:"Legal Entity",
    categoryAr:"القانون التجاري",
    categoryEn:"Commercial Law",
    short:"A person or organization recognized by law as an independent unit with legal rights and obligations.",
    full:"A natural or legal person recognized by law as an independent entity with its own legal rights and obligations. Depending on its legal nature, it may enter into contracts, hold rights, assume obligations, conduct legal and financial activities, and participate in legal transactions and proceedings.",
    keywords:["طبيعة العمل","Nature of business","نوع النشاط","Type of activity"],
    related:["commerce","company","registration"]
  },

  {
    id:"tax-card",
    ar:"رقم البطاقة الضريبية",
    en:"Tax Card Number",
    categoryAr:"القانون التجاري",
    categoryEn:"Commercial Law",
    short:"A unique identification number issued by the tax authority to identify a taxpayer and track tax obligations.",
    full:"A unique identification number issued by the tax authority to individuals or companies registered for tax purposes. It is used to identify the taxpayer and track tax obligations and taxable financial transactions, including dealings with tax authorities, tax returns, payments, and procedures connected with taxable activity or income.",
    keywords:["الرقم الضريبي","Tax number","معرف الضرائب","Tax ID"],
    related:["tax-authority","transactions","obligations"]
  },

  {
    id:"delegation",
    ar:"التفويض",
    en:"Delegation",
    categoryAr:"القانون الإداري",
    categoryEn:"Administrative Law",
    short:"Assigning another party to perform specific tasks or responsibilities on behalf of the delegating party.",
    full:"The act of assigning another party, such as an employee, agent, or subcontractor, to perform specific tasks, duties, or responsibilities on behalf of the delegating party, while the delegating party retains ultimate responsibility and accountability for the delegated work.",
    keywords:["الإنابة","Authorization","التكليف","Assignment"],
    related:["power-of-attorney","contract"]
  },

  {
    id:"quality-control",
    ar:"مراقبة الجودة",
    en:"Quality Control",
    categoryAr:"القانون التجاري",
    categoryEn:"Commercial Law",
    short:"The process of verifying that work complies with specified standards and requirements.",
    full:"The process of verifying that executed work complies with the specifications and standards outlined in an agreement or contract through inspections, testing, and necessary quality control procedures to ensure quality and identify instances of non-compliance.",
    keywords:["ضبط الجودة","Quality assurance","التأكد من الجودة","Quality verification"],
    related:["contract","obligations"]
  },

  {
    id:"termination",
    ar:"فسخ العقد",
    en:"Contract Termination",
    categoryAr:"القانون المدني",
    categoryEn:"Civil Law",
    short:"The legal ending of a contract before its full execution, according to applicable rules.",
    full:"The legal ending of a contract before its full execution, whether by agreement of the parties or as a result of a breach of contractual obligations, in accordance with the terms of the contract and applicable law.",
    keywords:["إنهاء العقد","Contract Termination","إنهاء التعاقد","Termination of Agreement"],
    related:["contract","liability","obligations"]
  },

  {
    id:"commercial-agent",
    ar:"وكيل تجاري",
    en:"Commercial Agent",
    categoryAr:"القانون التجاري",
    categoryEn:"Commercial Law",
    short:"An agent representing a principal in commercial transactions, sales, and purchases.",
    full:"A person who represents a principal in commercial activities or transactions within the scope of the authority granted to them and according to applicable legal rules.",
    keywords:["وكالة تجارية","Commercial Agency","وكيل","Agent"],
    related:["contract","delegation"]
  },

  {
    id:"duty-to-notify",
    ar:"واجب الإخطار",
    en:"Duty to Notify",
    categoryAr:"القانون التجاري",
    categoryEn:"Commercial Law",
    short:"The duty to inform another party of important information relevant to a legal or contractual relationship.",
    full:"An obligation to notify or inform another party of important information, events, or circumstances relevant to a legal or contractual relationship, where such notification is required by law or agreement.",
    keywords:["الإخطار","Notification","الإبلاغ","Notice"],
    related:["commercial-agent","contract","confidentiality"]
  },

  {
    id:"confidentiality",
    ar:"السرية",
    en:"Confidentiality",
    categoryAr:"القانون المدني",
    categoryEn:"Civil Law",
    short:"The obligation to protect confidential information from unauthorized disclosure.",
    full:"An obligation to keep certain information confidential and prevent its disclosure or use by unauthorized persons, particularly where confidentiality arises from a contract, legal relationship, or applicable law.",
    keywords:["سرية المعلومات","Confidential Information","عدم الإفشاء","Non-disclosure"],
    related:["contract","duty-to-notify"]
  },

  {
    id:"contract-term",
    ar:"مدة العقد",
    en:"Contract Term",
    categoryAr:"القانون المدني",
    categoryEn:"Civil Law",
    short:"The period during which a contract remains valid and produces its agreed legal effects.",
    full:"The period during which a contract remains in force and its contractual rights and obligations apply, subject to the terms of the agreement and applicable law.",
    keywords:["مدة التعاقد","Contract Duration","فترة العقد","Contract Period"],
    related:["contract","termination"]
  },

  {
    id:"jurisdiction",
    ar:"الاختصاص القضائي",
    en:"Competent Jurisdiction",
    categoryAr:"القانون الإداري",
    categoryEn:"Administrative Law",
    short:"The authority or court legally competent to hear and decide a particular dispute or matter.",
    full:"The legal authority of a particular court or judicial body to hear and determine a dispute or legal matter according to applicable rules concerning subject matter, parties, territory, or other jurisdictional requirements.",
    keywords:["اختصاص المحكمة","Court Jurisdiction","مكان التقاضي","Litigation Venue"],
    related:["plaintiff","defendant","judgment"]
  },

  {
    id:"contract",
    ar:"العقد",
    en:"Contract",
    categoryAr:"القانون المدني",
    categoryEn:"Civil Law",
    short:"An agreement between parties that creates, changes, or ends legal obligations.",
    full:"A legally recognized agreement between two or more parties that establishes obligations or rights according to applicable law. Its effect depends on the parties, subject matter, required formalities, and the rules governing the agreement.",
    keywords:["اتفاق","Agreement","التزام","Obligation"],
    related:["legal-entity","liability","registration"]
  },

  {
    id:"registration",
    ar:"التسجيل",
    en:"Registration",
    categoryAr:"القانون التجاري",
    categoryEn:"Commercial Law",
    short:"The formal recording of a person, entity, right, or activity with a competent authority.",
    full:"A formal administrative or legal process through which specified information, rights, activities, or entities are recorded with a competent authority. Registration may establish, evidence, or facilitate recognition of a legal status depending on the applicable rules.",
    keywords:["قيد","Record","سجل","Register"],
    related:["legal-entity","tax-card","company"]
  },

  {
    id:"liability",
    ar:"المسؤولية القانونية",
    en:"Legal Liability",
    categoryAr:"القانون المدني",
    categoryEn:"Civil Law",
    short:"The legal responsibility for an act, omission, damage, or obligation under applicable law.",
    full:"A legal responsibility that may arise when a person or entity is required by law to answer for an act, omission, damage, or breach of an obligation. The consequences depend on the applicable legal rules and circumstances.",
    keywords:["مسؤولية","Responsibility","تعويض","Compensation"],
    related:["contract","legal-entity","obligations"]
  }
];


const state = {
  query:"",
  category:"الكل",
  letter:"الكل",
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
   CATEGORY HELPERS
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
    }
  ];
}


function categoryMatches(term, selected){
  if(selected === "الكل") return true;

  return (
    term.categoryAr === selected ||
    term.categoryEn === selected
  );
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
          ${t.categoryAr}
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
   HOME CATEGORY CARDS
========================= */

function renderCategoryCards(){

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
    labels.map(([ar,n,en,desc]) => `

      <div
        class="category-card"
        data-category-card="${ar}">

        <div class="category-icon">
          ${n}
        </div>

        <h3>
          ${ar}
        </h3>

        <p>
          ${en} · ${desc}
        </p>

      </div>

    `).join("");


  $$("[data-category-card]").forEach(c => {

    c.onclick = () => {

      state.category =
        c.dataset.categoryCard;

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

  const categories = getCategories();


  $("#categoryFilters").innerHTML =
    categories.map(c => `

      <button
        class="cat-btn ${state.category === c.ar ? "active":""}"
        data-cat="${c.ar}">

        ${c.ar}

        <small style="opacity:.6; margin-left:4px;">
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
        class="letter-btn ${state.letter === letter ? "active":""}"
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


function renderAlphabet(){

  $$(".letter-btn").forEach(btn => {

    btn.classList.toggle(
      "active",
      btn.dataset.letter === state.letter
    );

  });

}


/* =========================
   LETTER SEARCH
========================= */

function matchesLetter(t){

  if(state.letter === "الكل")
    return true;

  return normalize(t.ar)
    .startsWith(normalize(state.letter));

}


/* =========================
   FILTER TERMS
========================= */

function filteredTerms(){

  const q = normalize(state.query);


  let list = terms.filter(t => {

    const searchable = [

      t.ar,
      t.en,

      t.categoryAr,
      t.categoryEn,

      t.short,
      t.full,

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
   SIMILAR TERMS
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
        t.categoryAr,
        t.categoryEn,
        ...t.keywords

      ].join(" "));


      let score = 0;


      tokens.forEach(tok => {

        if(hay.includes(tok))
          score += 2;

      });


      if(
        normalize(t.ar)
          .startsWith(nq)
      )
        score += 3;


      if(
        normalize(t.en)
          .startsWith(nq)
      )
        score += 3;


      if(
        normalize(t.categoryAr)
          .includes(nq)
      )
        score += 2;


      if(
        normalize(t.categoryEn)
          .includes(nq)
      )
        score += 2;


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
    list.map(card).join("");


  bindCards();


  const exact =
    terms.some(t =>
      normalize(t.en) === normalize(state.query) ||
      normalize(t.ar) === normalize(state.query)
    );


  const box =
    $("#noExactMatch");


  if(state.query && !exact){

    const similar =
      similarTerms(state.query);


    if(similar.length){

      box.classList.remove("hidden");


      box.innerHTML = `

        <strong>
          No exact match found.
        </strong>

        <span>
          Here are some terms that may be related to
          “${escapeHtml(state.query)}”:

          ${similar.map(t => `

            <button
              class="related-link"
              data-open="${t.id}">

              ${escapeHtml(t.ar)}

            </button>

          `).join(" ")}

        </span>

      `;


      $$("[data-open]",box).forEach(b => {

        b.onclick = () =>
          openTerm(b.dataset.open);

      });

    }

    else if(!list.length){

      box.classList.remove("hidden");


      box.innerHTML = `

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

    else {

      box.classList.add("hidden");

    }

  }

  else {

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
   OPEN TERM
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


/* =========================
   DETAIL
========================= */

function renderDetail(t){

  const related =
    t.related
      .map(id => terms.find(x => x.id === id))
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

          Prototype content only.
          Definitions are demo material for training
          and should not be presented as authoritative
          legal advice.

        </div>

      </div>

    </article>

  `;


  $$("[data-fav]",$("#detailContent"))
    .forEach(b =>
      b.onclick = () =>
        toggleFavorite(b.dataset.fav)
    );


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


      el.classList.remove("arabic");


      el.textContent =
        tab.dataset.tab === "simple"
          ? t.short
          : t.full;

    };

  });


  $$("[data-open]",$("#detailContent"))
    .forEach(b =>
      b.onclick = () =>
        openTerm(b.dataset.open)
    );

}


/* =========================
   RECENT
========================= */

function renderRecent(){

  const list =
    getRecent();


  $("#recentGrid").innerHTML =
    list.map(card).join("");


  $("#emptyRecent")
    .classList
    .toggle(
      "hidden",
      list.length > 0
    );


  bindCards();

}


/* =========================
   FAVORITES
========================= */

function renderFavorites(){

  const list =
    getFavorites();


  $("#favoritesGrid").innerHTML =
    list.map(card).join("");


  $("#emptyFavorites")
    .classList
    .toggle(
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
    location.hash.replace("#","") ||
    "home";


  $$(".page-section")
    .forEach(s =>
      s.classList.toggle(
        "active",
        s.id === hash
      )
    );


  $$(".main-nav a")
    .forEach(a =>
      a.classList.toggle(
        "active",
        a.dataset.nav === hash
      )
    );


  if(hash === "dictionary"){

    renderFilters();
    renderResults();

  }


  if(hash === "recent")
    renderRecent();


  if(hash === "favorites")
    renderFavorites();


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


  state.category = "الكل";
  state.letter = "الكل";


  $("#searchInput").value =
    state.query;


  location.hash = "dictionary";


  renderFilters();
  renderResults();

};


/* =========================
   SEARCH FILTER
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
   CLEAR
========================= */

$("#clearFilters").onclick = () => {

  state.query = "";
  state.category = "الكل";
  state.letter = "الكل";


  $("#searchInput").value = "";


  renderFilters();
  renderResults();

};


/* =========================
   HOME HINTS
========================= */

$$(".hint").forEach(h => {

  h.onclick = () => {

    $("#heroSearch").value =
      h.dataset.search;


    state.query =
      h.dataset.search;


    state.category = "الكل";
    state.letter = "الكل";


    $("#searchInput").value =
      state.query;


    location.hash = "dictionary";


    renderFilters();
    renderResults();

  };

});


/* =========================
   BACK BUTTON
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


if(
  localStorage.getItem("elpTheme") === "dark"
){

  document.body.classList.add("dark");

}


/* =========================
   DISABLE LANGUAGE SWITCH
========================= */

const languageBtn =
  $("#languageBtn");


if(languageBtn){

  languageBtn.style.display = "none";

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
